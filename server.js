import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { promisify } from 'util';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const scryptAsync = promisify(crypto.scrypt);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set('trust proxy', 1);
const PORT = 3000;
const HOST = '0.0.0.0';

app.use(express.json({ limit: '12mb' }));

const geminiApiKey = process.env.GEMINI_API_KEY || '';

const ai = new GoogleGenAI({
  apiKey: geminiApiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dedicated v1beta client for Gemini 3.8 TTS (speechMetadata / speechConfig)
const ttsAi = new GoogleGenAI({
  apiKey: geminiApiKey,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const ttsCache = new Map();
const TTS_CACHE_MAX = 120;

function ensureGeminiConfigured(res) {
  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: 'GEMINI_API_KEY yapilandirilmamis. Settings > Secrets panelinden API anahtarini kontrol edin.',
    });
    return false;
  }
  return true;
}

function formatGeminiError(err) {
  const msg = err?.message || 'Bilinmeyen AI hatasi';
  if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || err?.status === 403) {
    return { status: 403, error: 'API anahtari gecersiz veya yetkisiz. Settings > Secrets panelini kontrol edin.' };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || err?.status === 429) {
    return { status: 429, error: 'AI istek limiti asildi. Lutfen biraz bekleyip tekrar deneyin.' };
  }
  if (msg.includes('UNAVAILABLE') || msg.includes('TIMEOUT') || err?.status === 503) {
    return { status: 503, error: 'AI servisi su an cok yogun. Lutfen birkaç saniye sonra tekrar deneyin.' };
  }
  return { status: 500, error: `AI servisi hatasi: ${msg}` };
}

function isRetryableGeminiError(err) {
  const status = err?.status || err?.code;
  const msg = String(err?.message || '').toUpperCase();
  return (
    status === 503 ||
    status === 429 ||
    status === 500 ||
    status === 502 ||
    status === 504 ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVERLOADED') ||
    msg.includes('TIMEOUT') ||
    msg.includes('ECONNRESET') ||
    msg.includes('FETCH')
  );
}

function parseJsonOutputText(rawText) {
  const cleaned = String(rawText || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(cleaned || '{}');
}

async function callInteractionWithTimeout(params, timeoutMs) {
  let timer;
  try {
    return await Promise.race([
      ai.interactions.create(params),
      new Promise((_, reject) => {
        timer = setTimeout(() => {
          const e = new Error('GEMINI_TIMEOUT');
          e.status = 503;
          reject(e);
        }, timeoutMs);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function runJsonInteraction({
  input,
  systemInstruction,
  schema,
  thinkingLevel = 'low',
  timeoutMs = 20000,
  preferFast = false,
}) {
  const models = preferFast
    ? [
        { model: 'gemini-3.5-flash-lite', thinking: 'minimal' },
        { model: 'gemini-4-hydrogen', thinking: thinkingLevel },
      ]
    : [
        { model: 'gemini-4-hydrogen', thinking: thinkingLevel },
        { model: 'gemini-3.5-flash-lite', thinking: 'minimal' },
      ];
  let lastErr;
  for (let i = 0; i < models.length; i++) {
    const attempt = models[i];
    const started = Date.now();
    try {
      const reqPayload = {
        model: attempt.model,
        input,
        generation_config: { thinking_level: attempt.thinking },
        response_format: schema
          ? {
              type: 'text',
              mime_type: 'application/json',
              schema,
            }
          : {
              type: 'text',
              mime_type: 'application/json',
            },
        store: false,
      };
      if (systemInstruction) {
        reqPayload.system_instruction = systemInstruction;
      }
      const interaction = await callInteractionWithTimeout(reqPayload, timeoutMs);
      const raw = interaction?.output_text;
      if (!raw || !raw.trim()) {
        throw new Error('EMPTY_MODEL_OUTPUT');
      }
      console.log(`[Gemini OK] ${attempt.model} in ${Date.now() - started}ms`);
      return parseJsonOutputText(raw);
    } catch (err) {
      console.warn(`[Gemini Attempt Failed] ${attempt.model} after ${Date.now() - started}ms:`, err?.status || '', err?.message || err);
      lastErr = err;
      if (i === models.length - 1 || (!isRetryableGeminiError(err) && !String(err?.message || '').includes('EMPTY_MODEL_OUTPUT'))) {
        throw err;
      }
    }
  }
  throw lastErr;
}

const sozlukCache = new Map();
const SOZLUK_CACHE_MAX = 300;

// ---- Persistent Server Auth (scrypt + HMAC tokens + single-admin recovery key) & Invites ----
const DATA_DIR = path.join(__dirname, '.data');
const AUTH_STORE_PATH = path.join(DATA_DIR, 'auth-store.json');
const ADMIN_TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const ADMIN_REMEMBER_TTL_MS = 365 * 24 * 60 * 60 * 1000; // 1 year sliding remember-me session

function loadAuthStore() {
  try {
    if (fs.existsSync(AUTH_STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(AUTH_STORE_PATH, 'utf8'));
      return {
        sessionSecret: typeof parsed.sessionSecret === 'string' && parsed.sessionSecret.length >= 32
          ? parsed.sessionSecret
          : crypto.randomBytes(32).toString('hex'),
        adminHash: typeof parsed.adminHash === 'string' ? parsed.adminHash : '',
        recoveryHash: typeof parsed.recoveryHash === 'string' ? parsed.recoveryHash : '',
        invites: Array.isArray(parsed.invites) ? parsed.invites : [],
      };
    }
  } catch (err) {
    console.error('[AuthStore Load Error]', err.message);
  }
  return {
    sessionSecret: crypto.randomBytes(32).toString('hex'),
    adminHash: '',
    recoveryHash: '',
    invites: [],
  };
}

const authStore = loadAuthStore();

function saveAuthStore() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
    fs.writeFileSync(AUTH_STORE_PATH, JSON.stringify(authStore, null, 2), { mode: 0o600 });
  } catch (err) {
    console.error('[AuthStore Save Error]', err.message);
  }
}

saveAuthStore();

const PROGRESS_STORE_PATH = path.join(DATA_DIR, 'progress-store.json');
const ALLOWED_PROGRESS_KEYS = new Set([
  'mrt_puan',
  'mrt_seri',
  'mrt_son_giris',
  'mrt_seviye',
  'mrt_mod',
  'mrt_ses',
  'mrt_mikrofon',
  'mrt_bilemediklerim',
  'mrt_sertifikalar',
  'mrt_sertifika_isim',
  'mrt_hikaye_tamam',
  'mrt_emma_hafiza',
  'mrt_emma_gecmis',
  'mrt_test_durum',
  'mrt_yds_durum',
  'mrt_kaldigim_yer',
  'mrt_tema',
  'mrt_gunluk_gorev',
  'mrt_hiz_rekor',
  'mrt_deyim_ogrenilen',
]);

function loadProgressStore() {
  try {
    if (fs.existsSync(PROGRESS_STORE_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(PROGRESS_STORE_PATH, 'utf8'));
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('[ProgressStore Load Error]', err.message);
  }
  return {};
}

const progressStore = loadProgressStore();

function saveProgressStore() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
    fs.writeFileSync(PROGRESS_STORE_PATH, JSON.stringify(progressStore, null, 2), { mode: 0o600 });
  } catch (err) {
    console.error('[ProgressStore Save Error]', err.message);
  }
}

function normalizeInviteCode(raw) {
  return String(raw || '').replace(/\s/g, '').replace(/[^a-zA-Z0-9-]/g, '').toUpperCase();
}

function resolveDeviceId(req, rawDeviceId) {
  const clean = typeof rawDeviceId === 'string' ? rawDeviceId.trim() : '';
  return /^[a-zA-Z0-9_-]{6,64}$/.test(clean)
    ? clean
    : 'fp_' + crypto.createHash('sha256').update(getClientIp(req) + '|' + String(req.headers['user-agent'] || '')).digest('hex').slice(0, 12);
}

function sanitizeProgressKeys(rawKeys) {
  if (!rawKeys || typeof rawKeys !== 'object' || Array.isArray(rawKeys)) return null;
  const clean = {};
  let totalLen = 0;
  for (const [k, v] of Object.entries(rawKeys)) {
    if (!ALLOWED_PROGRESS_KEYS.has(k) || typeof v !== 'string') continue;
    totalLen += v.length;
    if (totalLen > 250000) return null;
    clean[k] = v;
  }
  return clean;
}

const SESSION_SECRET = process.env.SESSION_SECRET || authStore.sessionSecret;
const authRateMap = new Map(); // key -> { count, resetAt }

function checkRateLimit(bucketKey, maxAttempts, windowMs) {
  const now = Date.now();
  const entry = authRateMap.get(bucketKey);
  if (!entry || entry.resetAt <= now) {
    authRateMap.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }
  if (entry.count >= maxAttempts) {
    const waitMin = Math.max(1, Math.ceil((entry.resetAt - now) / 60000));
    return { allowed: false, waitMin };
  }
  entry.count += 1;
  return { allowed: true };
}

function clearRateLimit(bucketKey) {
  authRateMap.delete(bucketKey);
}

function getClientIp(req) {
  return String(req.ip || req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
}

function generateRecoveryCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let body = '';
  for (let i = 0; i < 12; i++) {
    body += alphabet[crypto.randomInt(0, alphabet.length)];
  }
  return `KRT-${body.slice(0, 4)}-${body.slice(4, 8)}-${body.slice(8, 12)}`;
}

function normalizeRecoveryCode(code) {
  return String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function timingSafeStrEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) return false;
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

async function hashPasswordScrypt(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = await scryptAsync(password, salt, 64);
  return `${salt}:${derived.toString('hex')}`;
}

async function verifyPasswordScrypt(password, storedHash) {
  if (typeof password !== 'string' || typeof storedHash !== 'string' || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const expectedBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = await scryptAsync(password, salt, 64);
  if (expectedBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, derivedBuf);
}

function createAdminToken(remember = false) {
  const rem = Boolean(remember);
  const ttl = rem ? ADMIN_REMEMBER_TTL_MS : ADMIN_TOKEN_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ role: 'admin', rem, exp: Date.now() + ttl })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function parseAdminToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (parsed && parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now()) {
      return parsed;
    }
  } catch {}
  return null;
}

function verifyAdminToken(token) {
  return Boolean(parseAdminToken(token));
}

function getCookieValue(req, name) {
  const raw = req.headers.cookie || '';
  if (!raw) return '';
  const parts = raw.split(';');
  for (const part of parts) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const k = part.slice(0, eq).trim();
    if (k === name) {
      return decodeURIComponent(part.slice(eq + 1).trim());
    }
  }
  return '';
}

function setAdminSessionCookie(req, res, token, remember = false) {
  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
  res.cookie('mrt_admin_session', token, {
    httpOnly: true,
    sameSite: isHttps ? 'none' : 'lax',
    secure: Boolean(isHttps),
    maxAge: remember ? ADMIN_REMEMBER_TTL_MS : ADMIN_TOKEN_TTL_MS,
    path: '/',
  });
}

function clearAdminSessionCookie(req, res) {
  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
  res.clearCookie('mrt_admin_session', {
    httpOnly: true,
    sameSite: isHttps ? 'none' : 'lax',
    secure: Boolean(isHttps),
    path: '/',
  });
}

function extractAdminToken(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) {
    return auth.slice(7).trim();
  }
  return getCookieValue(req, 'mrt_admin_session');
}

function requireAdmin(req, res, next) {
  const token = extractAdminToken(req);
  if (!verifyAdminToken(token)) {
    return res.status(401).json({ ok: false, error: 'Yonetici oturumu gecersiz veya suresi dolmus.' });
  }
  next();
}

async function verifyConfiguredAdminPassword(sifre) {
  if (typeof sifre !== 'string' || !sifre) return false;
  if (authStore.adminHash) {
    return verifyPasswordScrypt(sifre, authStore.adminHash);
  }
  const envPass = process.env.ADMIN_SIFRE || '';
  if (envPass) {
    return timingSafeStrEqual(sifre, envPass);
  }
  return false;
}

app.get('/api/yonetici-durum', (req, res) => {
  const envConfigured = Boolean(process.env.ADMIN_SIFRE);
  const needsSetup = !authStore.adminHash && !envConfigured;
  const hasRecoveryKey = Boolean(authStore.recoveryHash);
  res.json({ envConfigured, needsSetup, hasRecoveryKey });
});

app.get('/api/yonetici-oturum', (req, res) => {
  const token = extractAdminToken(req);
  const parsed = parseAdminToken(token);
  if (parsed && parsed.rem) {
    const refreshed = createAdminToken(true);
    setAdminSessionCookie(req, res, refreshed, true);
  }
  res.json({
    isAdmin: Boolean(parsed),
    remember: Boolean(parsed && parsed.rem),
    hasRecoveryKey: Boolean(authStore.recoveryHash),
  });
});

app.post('/api/yonetici-cikis', (req, res) => {
  clearAdminSessionCookie(req, res);
  res.json({ ok: true });
});

app.post('/api/yonetici-kurulum', async (req, res) => {
  if (authStore.adminHash || process.env.ADMIN_SIFRE) {
    return res.status(409).json({ ok: false, error: 'Yonetici sifresi zaten tanimlanmis.' });
  }
  const { sifre } = req.body || {};
  if (typeof sifre !== 'string' || sifre.trim().length < 6 || sifre.length > 100) {
    return res.status(400).json({ ok: false, error: 'Yonetici sifresi en az 6 karakter olmalidir.' });
  }
  try {
    const recoveryCode = generateRecoveryCode();
    authStore.adminHash = await hashPasswordScrypt(sifre);
    authStore.recoveryHash = await hashPasswordScrypt(normalizeRecoveryCode(recoveryCode));
    saveAuthStore();
    const remember = req.body?.hatirla !== false;
    const token = createAdminToken(remember);
    setAdminSessionCookie(req, res, token, remember);
    return res.status(201).json({ ok: true, token, remember, recoveryCode });
  } catch {
    return res.status(500).json({ ok: false, error: 'Sifre olusturulurken hata olustu.' });
  }
});

async function handleAdminLogin(req, res) {
  const rateKey = 'login:' + getClientIp(req);
  const { sifre } = req.body || {};
  if (!authStore.adminHash && !process.env.ADMIN_SIFRE) {
    return res.status(403).json({
      ok: false,
      needsSetup: true,
      error: 'Henuz yonetici sifresi belirlenmemis. Once ilk kurulum sifreni olustur.',
    });
  }
  const rate = checkRateLimit(rateKey, 12, 15 * 60 * 1000);
  if (!rate.allowed) {
    return res.status(429).json({
      ok: false,
      error: `Cok fazla hatali deneme. ${rate.waitMin} dakika sonra tekrar dene veya Kurtarma Kodu ile sifirla.`,
    });
  }
  const valid = await verifyConfiguredAdminPassword(sifre);
  if (valid) {
    clearRateLimit(rateKey);
    let initialRecoveryCode = '';
    if (!authStore.recoveryHash) {
      initialRecoveryCode = generateRecoveryCode();
      authStore.recoveryHash = await hashPasswordScrypt(normalizeRecoveryCode(initialRecoveryCode));
      saveAuthStore();
    }
    const remember = Boolean(req.body?.hatirla);
    const token = createAdminToken(remember);
    setAdminSessionCookie(req, res, token, remember);
    return res.status(200).json({ ok: true, token, remember, recoveryCode: initialRecoveryCode });
  }
  return res.status(401).json({ ok: false, error: 'Yonetici sifresi yanlis.' });
}

app.post('/api/yonetici-giris', handleAdminLogin);
app.post('/.netlify/functions/yonetici-giris', handleAdminLogin);

app.post('/api/yonetici-sifre', requireAdmin, async (req, res) => {
  const { eskiSifre, yeniSifre } = req.body || {};
  if (typeof yeniSifre !== 'string' || yeniSifre.trim().length < 6 || yeniSifre.length > 100) {
    return res.status(400).json({ ok: false, error: 'Yeni sifre en az 6 karakter olmalidir.' });
  }
  const validOld = await verifyConfiguredAdminPassword(eskiSifre);
  if (!validOld) {
    return res.status(401).json({ ok: false, error: 'Eski sifre yanlis.' });
  }
  authStore.adminHash = await hashPasswordScrypt(yeniSifre);
  saveAuthStore();
  return res.json({ ok: true });
});

app.post('/api/yonetici-kurtarma-kodu', requireAdmin, async (req, res) => {
  try {
    const recoveryCode = generateRecoveryCode();
    authStore.recoveryHash = await hashPasswordScrypt(normalizeRecoveryCode(recoveryCode));
    saveAuthStore();
    return res.json({ ok: true, recoveryCode });
  } catch {
    return res.status(500).json({ ok: false, error: 'Kurtarma kodu olusturulamadi.' });
  }
});

app.post('/api/yonetici-kurtar', async (req, res) => {
  const rateKey = 'recover:' + getClientIp(req);
  const rate = checkRateLimit(rateKey, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return res.status(429).json({
      ok: false,
      error: `Guvenlik nedeniyle gecici bekleme aktif. ${rate.waitMin} dakika sonra tekrar deneyin.`,
    });
  }
  if (!authStore.recoveryHash) {
    return res.status(404).json({
      ok: false,
      error: 'Bu hesap icin henuz kurtarma kodu olusturulmamis. Yonetici panelinden kurtarma kodu uretebilirsiniz.',
    });
  }
  const { kurtarmaKodu, yeniSifre } = req.body || {};
  const normCode = normalizeRecoveryCode(kurtarmaKodu);
  if (!normCode || normCode.length < 10) {
    return res.status(400).json({ ok: false, error: 'Gecerli bir kurtarma kodu girin (Orn: KRT-XXXX-XXXX-XXXX).' });
  }
  if (typeof yeniSifre !== 'string' || yeniSifre.trim().length < 6 || yeniSifre.length > 100) {
    return res.status(400).json({ ok: false, error: 'Yeni sifre en az 6 karakter olmalidir.' });
  }
  const validCode = await verifyPasswordScrypt(normCode, authStore.recoveryHash);
  if (!validCode) {
    return res.status(401).json({ ok: false, error: 'Kurtarma kodu hatali.' });
  }
  try {
    clearRateLimit(rateKey);
    const nextRecoveryCode = generateRecoveryCode();
    authStore.adminHash = await hashPasswordScrypt(yeniSifre);
    authStore.recoveryHash = await hashPasswordScrypt(normalizeRecoveryCode(nextRecoveryCode));
    saveAuthStore();
    const remember = req.body?.hatirla !== false;
    const token = createAdminToken(remember);
    setAdminSessionCookie(req, res, token, remember);
    return res.json({ ok: true, token, remember, recoveryCode: nextRecoveryCode });
  } catch {
    return res.status(500).json({ ok: false, error: 'Sifre sifirlanirken hata olustu.' });
  }
});

const MAX_DEVICES_PER_INVITE = 3;

function parseDeviceInfo(req, hint) {
  const ua = String(req.headers['user-agent'] || '');
  const h = hint && typeof hint === 'object' ? hint : {};
  const touchPoints = Number(h.touchPoints) || 0;
  const minDim = Number(h.minDim) || 0;
  const platform = String(h.platform || '');
  const isIpadDesktopUA = /Macintosh/i.test(ua) && touchPoints > 1 && (/MacIntel/i.test(platform) || !platform);

  let tur = 'Cihaz';
  if (isIpadDesktopUA || /iPad|Tablet|PlayBook|Silk/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) || (touchPoints > 1 && minDim >= 600 && minDim < 1100)) {
    tur = 'Tablet';
  } else if (/iPhone|iPod|Mobile|Windows Phone|BlackBerry/i.test(ua) || (/Android/i.test(ua) && /Mobile/i.test(ua)) || (touchPoints > 0 && minDim > 0 && minDim < 600)) {
    tur = 'Telefon';
  } else if (/Windows|Macintosh|Mac OS X|Linux|CrOS/i.test(ua)) {
    tur = 'Bilgisayar';
  }

  let os = 'Bilinmeyen';
  if (isIpadDesktopUA || /iPad/i.test(ua)) os = 'iPad';
  else if (/iPhone/i.test(ua)) os = 'iPhone';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Macintosh|Mac OS X/i.test(ua)) os = 'Mac';
  else if (/CrOS/i.test(ua)) os = 'Chromebook';
  else if (/Linux/i.test(ua)) os = 'Linux';

  let browser = 'Tarayici';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/OPR\/|Opera/i.test(ua)) browser = 'Opera';
  else if (/Chrome\//i.test(ua)) browser = 'Chrome';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua)) browser = 'Safari';

  return { tur, etiket: `${tur} • ${os} (${browser})` };
}

// ---- Invite Online Presence & Status Helpers ----
const ONLINE_WINDOW_MS = 2 * 60 * 1000; // Active if seen in last 2 minutes
const activeInviteSessions = new Map(); // kod -> Map<cihazId, lastSeenMs>
const lastHeartbeatPersist = new Map(); // kod -> lastSavedMs

function sanitizeTelefon(raw) {
  const s = String(raw || '').trim().slice(0, 24);
  if (!s) return '';
  return s.replace(/[^0-9+\s()-]/g, '').trim().slice(0, 20);
}

function sanitizeMail(raw) {
  const s = String(raw || '').trim().slice(0, 120);
  if (!s) return '';
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s.toLowerCase() : '';
}

function sanitizeKanal(raw) {
  const allowed = ['whatsapp', 'sms', 'mail', 'kopya', 'manuel', ''];
  const k = String(raw || '').trim().toLowerCase();
  return allowed.includes(k) ? k : '';
}

function touchInviteHeartbeat(kod, cihazId, invite) {
  const now = Date.now();
  let devMap = activeInviteSessions.get(kod);
  if (!devMap) {
    devMap = new Map();
    activeInviteSessions.set(kod, devMap);
  }
  if (cihazId) devMap.set(cihazId, now);
  if (invite) {
    const nowIso = new Date(now).toISOString();
    invite.sonAktivite = nowIso;
    const dev = Array.isArray(invite.cihazlar) ? invite.cihazlar.find((c) => c.id === cihazId) : null;
    if (dev) dev.sonGorulme = nowIso;
    const lastSaved = lastHeartbeatPersist.get(kod) || 0;
    if (now - lastSaved >= 60 * 1000) {
      lastHeartbeatPersist.set(kod, now);
      saveAuthStore();
    }
  }
}

function clearInviteHeartbeat(kod, cihazId) {
  if (!cihazId) {
    activeInviteSessions.delete(kod);
    lastHeartbeatPersist.delete(kod);
    return;
  }
  const devMap = activeInviteSessions.get(kod);
  if (devMap) {
    devMap.delete(cihazId);
    if (devMap.size === 0) activeInviteSessions.delete(kod);
  }
}

function enrichInvite(invite) {
  const now = Date.now();
  const devMap = activeInviteSessions.get(invite.kod);
  const rawCihazlar = Array.isArray(invite.cihazlar) ? invite.cihazlar : [];
  let cevrimiciCihazSayisi = 0;

  const cihazlar = rawCihazlar.map((c) => {
    const liveMs = devMap ? (devMap.get(c.id) || 0) : 0;
    const cevrimici = invite.aktif !== false && liveMs > 0 && now - liveMs < ONLINE_WINDOW_MS;
    if (cevrimici) cevrimiciCihazSayisi += 1;
    return {
      ...c,
      cevrimici,
      sonGorulme: liveMs ? new Date(liveMs).toISOString() : (c.sonGorulme || c.sonGiris || null),
    };
  });

  const aktif = invite.aktif !== false;
  const gonderildi = Boolean(invite.gonderildi);
  const cevrimici = aktif && cevrimiciCihazSayisi > 0;

  return {
    ...invite,
    aktif,
    telefon: invite.telefon || '',
    mail: invite.mail || '',
    gonderildi,
    gonderimKanali: invite.gonderimKanali || '',
    gonderimTarihi: invite.gonderimTarihi || null,
    sonAktivite: invite.sonAktivite || invite.sonGiris || null,
    cevrimici,
    cevrimiciCihazSayisi,
    cihazlar,
  };
}

function buildInvitesPayload() {
  const davetler = authStore.invites.map(enrichInvite);
  const ozet = {
    toplam: davetler.length,
    cevrimici: davetler.filter((d) => d.cevrimici).length,
    gonderildi: davetler.filter((d) => d.gonderildi).length,
    girisYapan: davetler.filter((d) => (Number(d.kullanimSayisi) || 0) > 0).length,
    pasif: davetler.filter((d) => !d.aktif).length,
  };
  return { davetler, ozet, maxCihaz: MAX_DEVICES_PER_INVITE };
}

app.get('/api/davetler', requireAdmin, (req, res) => {
  res.json(buildInvitesPayload());
});

app.post('/api/davetler', requireAdmin, (req, res) => {
  const rawName = typeof req.body?.isim === 'string' ? req.body.isim : '';
  const isim = rawName.toUpperCase().replace(/[^A-Z0-9 -]/g, '').trim().replace(/\s+/g, '-').slice(0, 24) || 'MISAFIR';
  const telefon = sanitizeTelefon(req.body?.telefon);
  const mail = sanitizeMail(req.body?.mail);
  const kod = 'MRT-' + isim + '-' + crypto.randomInt(1000, 10000);
  if (authStore.invites.length >= 200) authStore.invites.shift();
  const item = {
    isim,
    kod,
    telefon,
    mail,
    olusturma: new Date().toISOString(),
    kullanimSayisi: 0,
    sonGiris: null,
    sonAktivite: null,
    gonderildi: false,
    gonderimKanali: '',
    gonderimTarihi: null,
    aktif: true,
    cihazlar: [],
  };
  authStore.invites.push(item);
  saveAuthStore();
  res.status(201).json({ ok: true, davet: enrichInvite(item), ...buildInvitesPayload() });
});

app.put('/api/davetler/:kod', requireAdmin, (req, res) => {
  const kod = String(req.params.kod || '').trim().toUpperCase();
  const invite = authStore.invites.find((d) => d.kod === kod);
  if (!invite) {
    return res.status(404).json({ ok: false, error: 'Davetiye bulunamadi.' });
  }
  const body = req.body || {};
  if (typeof body.telefon === 'string') {
    invite.telefon = sanitizeTelefon(body.telefon);
  }
  if (typeof body.mail === 'string') {
    if (body.mail.trim() && !sanitizeMail(body.mail)) {
      return res.status(400).json({ ok: false, error: 'Gecerli bir e-posta adresi girin.' });
    }
    invite.mail = sanitizeMail(body.mail);
  }
  if (typeof body.gonderildi === 'boolean') {
    invite.gonderildi = body.gonderildi;
    if (body.gonderildi) {
      invite.gonderimTarihi = new Date().toISOString();
      if (typeof body.gonderimKanali === 'string') {
        invite.gonderimKanali = sanitizeKanal(body.gonderimKanali) || 'manuel';
      } else if (!invite.gonderimKanali) {
        invite.gonderimKanali = 'manuel';
      }
    } else {
      invite.gonderimTarihi = null;
      invite.gonderimKanali = '';
    }
  } else if (typeof body.gonderimKanali === 'string' && body.gonderimKanali.trim()) {
    invite.gonderimKanali = sanitizeKanal(body.gonderimKanali);
  }
  if (typeof body.aktif === 'boolean') {
    invite.aktif = body.aktif;
    if (!body.aktif) {
      clearInviteHeartbeat(kod);
    }
  }
  saveAuthStore();
  return res.json({ ok: true, davet: enrichInvite(invite), ...buildInvitesPayload() });
});

app.delete('/api/davetler/:kod', requireAdmin, (req, res) => {
  const kod = String(req.params.kod || '').trim().toUpperCase();
  const idx = authStore.invites.findIndex((d) => d.kod === kod);
  if (idx !== -1) {
    authStore.invites.splice(idx, 1);
    clearInviteHeartbeat(kod);
    saveAuthStore();
    if (Object.prototype.hasOwnProperty.call(progressStore, kod)) {
      delete progressStore[kod];
      saveProgressStore();
    }
  }
  res.json({ ok: true, ...buildInvitesPayload() });
});

app.delete('/api/davetler/:kod/cihaz/:cihazId', requireAdmin, (req, res) => {
  const kod = String(req.params.kod || '').trim().toUpperCase();
  const cihazId = String(req.params.cihazId || '').trim();
  const invite = authStore.invites.find((d) => d.kod === kod);
  if (!invite) {
    return res.status(404).json({ ok: false, error: 'Davetiye bulunamadi.' });
  }
  if (!Array.isArray(invite.cihazlar)) invite.cihazlar = [];
  const cIdx = invite.cihazlar.findIndex((c) => c.id === cihazId);
  if (cIdx === -1) {
    return res.status(404).json({ ok: false, error: 'Cihaz kaydi bulunamadi.' });
  }
  invite.cihazlar.splice(cIdx, 1);
  clearInviteHeartbeat(kod, cihazId);
  saveAuthStore();
  return res.json({ ok: true, davet: enrichInvite(invite), ...buildInvitesPayload() });
});

app.post('/api/davet-aktif', (req, res) => {
  const kod = normalizeInviteCode(req.body?.kod);
  if (!kod) {
    return res.status(401).json({ ok: false, error: 'Oturum kodu eksik.' });
  }
  const invite = authStore.invites.find((d) => d.kod === kod);
  if (!invite) {
    return res.status(403).json({ ok: false, error: 'Bu davetiye kodu gecersiz veya silinmis.' });
  }
  if (invite.aktif === false) {
    return res.status(403).json({ ok: false, error: 'Bu davetiye kodu yonetici tarafindan gecici olarak durduruldu.' });
  }
  if (!Array.isArray(invite.cihazlar)) invite.cihazlar = [];
  const deviceId = resolveDeviceId(req, req.body?.cihazId);
  const existingDevice = invite.cihazlar.find((c) => c.id === deviceId);
  if (!existingDevice) {
    return res.status(403).json({ ok: false, error: 'Bu cihazdaki erisim yonetici tarafindan kaldirilmis. Lutfen tekrar giris yapin.' });
  }
  if (req.body?.cihazHint && typeof req.body.cihazHint === 'object') {
    const { tur, etiket } = parseDeviceInfo(req, req.body.cihazHint);
    if (existingDevice.tur !== tur || existingDevice.etiket !== etiket) {
      existingDevice.tur = tur;
      existingDevice.etiket = etiket;
      saveAuthStore();
    }
  }
  touchInviteHeartbeat(kod, deviceId, invite);
  return res.json({ ok: true });
});

function verifyProgressAccess(req, kodRaw, deviceIdRaw) {
  const kod = normalizeInviteCode(kodRaw);
  if (!kod) return { ok: false, status: 401, error: 'Oturum kodu eksik.' };
  const invite = authStore.invites.find((d) => d.kod === kod);
  if (!invite) return { ok: false, status: 403, error: 'Davetiye kodu gecersiz veya silinmis.' };
  if (invite.aktif === false) return { ok: false, status: 403, error: 'Davetiye kodu gecici olarak durduruldu.' };
  if (!Array.isArray(invite.cihazlar)) invite.cihazlar = [];
  const deviceId = resolveDeviceId(req, deviceIdRaw);
  const existingDevice = invite.cihazlar.find((c) => c.id === deviceId);
  if (!existingDevice) return { ok: false, status: 403, error: 'Cihaz kaydi bulunamadi.' };
  return { ok: true, kod, deviceId, invite };
}

app.get('/api/ilerleme', (req, res) => {
  const check = verifyProgressAccess(req, req.query?.kod, req.query?.cihazId);
  if (!check.ok) return res.status(check.status).json({ ok: false, error: check.error });
  const entry = progressStore[check.kod];
  if (!entry || typeof entry !== 'object') {
    return res.json({ ok: true, updatedAt: 0, keys: {} });
  }
  return res.json({
    ok: true,
    updatedAt: Number(entry.updatedAt) || 0,
    keys: entry.keys && typeof entry.keys === 'object' ? entry.keys : {},
  });
});

function handleSaveProgress(req, res) {
  let payload = req.body;
  if (typeof payload === 'string') {
    try { payload = JSON.parse(payload); } catch { payload = {}; }
  }
  const check = verifyProgressAccess(req, payload?.kod, payload?.cihazId);
  if (!check.ok) return res.status(check.status).json({ ok: false, error: check.error });
  const cleanKeys = sanitizeProgressKeys(payload?.keys);
  if (!cleanKeys) return res.status(400).json({ ok: false, error: 'Gecersiz ilerleme verisi.' });
  const updatedAt = Date.now();
  progressStore[check.kod] = {
    updatedAt,
    keys: cleanKeys,
  };
  saveProgressStore();
  touchInviteHeartbeat(check.kod, check.deviceId, check.invite);
  return res.json({ ok: true, updatedAt });
}

app.put('/api/ilerleme', handleSaveProgress);
app.post('/api/ilerleme', handleSaveProgress);

app.post('/api/davet-dogrula', (req, res) => {
  const rateKey = 'invite:' + getClientIp(req);
  const rate = checkRateLimit(rateKey, 40, 15 * 60 * 1000);
  if (!rate.allowed) {
    return res.status(429).json({
      ok: false,
      error: `Cok fazla deneme yapildi. ${rate.waitMin} dakika sonra tekrar deneyin.`,
    });
  }

  const kod = normalizeInviteCode(req.body?.kod);
  const silentCheck = Boolean(req.body?.silentCheck);

  if (!kod) {
    return res.status(401).json({
      ok: false,
      error: 'Misafir girisi kapatildi. Lutfen gecerli bir davetiye kodu girin.',
    });
  }
  if (!kod.startsWith('MRT-') || kod.length < 6) {
    return res.status(400).json({ ok: false, error: 'Davetiye kodu MRT- ile baslamali.' });
  }

  const invite = authStore.invites.find((d) => d.kod === kod);
  if (!invite) {
    return res.status(403).json({
      ok: false,
      error: 'Bu davetiye kodu gecersiz, kayitli degil veya silinmis.',
    });
  }
  if (invite.aktif === false) {
    return res.status(403).json({
      ok: false,
      error: 'Bu davetiye kodu yonetici tarafindan gecici olarak durduruldu.',
    });
  }

  clearRateLimit(rateKey);
  if (!Array.isArray(invite.cihazlar)) invite.cihazlar = [];

  const deviceId = resolveDeviceId(req, req.body?.cihazId);
  const existingDevice = invite.cihazlar.find((c) => c.id === deviceId);
  const { tur, etiket } = parseDeviceInfo(req, req.body?.cihazHint);

  if (silentCheck) {
    if (!existingDevice) {
      return res.status(403).json({
        ok: false,
        error: 'Bu cihazdaki erisim yonetici tarafindan kaldirilmis. Lutfen tekrar giris yapin.',
      });
    }
    if (existingDevice.tur !== tur || existingDevice.etiket !== etiket) {
      existingDevice.tur = tur;
      existingDevice.etiket = etiket;
      saveAuthStore();
    }
    touchInviteHeartbeat(kod, deviceId, invite);
    return res.json({ ok: true, mode: 'invite', kod, cihazSayisi: invite.cihazlar.length, maxCihaz: MAX_DEVICES_PER_INVITE });
  }

  let targetDevice = existingDevice;
  if (!targetDevice && invite.cihazlar.length >= MAX_DEVICES_PER_INVITE) {
    const devMap = activeInviteSessions.get(kod);
    const nowMs = Date.now();
    const reusable = invite.cihazlar.find((c) => {
      if (c.etiket !== etiket) return false;
      const liveMs = devMap ? (devMap.get(c.id) || 0) : 0;
      return !(liveMs > 0 && nowMs - liveMs < ONLINE_WINDOW_MS);
    });
    if (reusable) {
      clearInviteHeartbeat(kod, reusable.id);
      reusable.id = deviceId;
      targetDevice = reusable;
    } else {
      return res.status(403).json({
        ok: false,
        error: `Bu davetiye kodu en fazla ${MAX_DEVICES_PER_INVITE} farkli cihazda kullanilabilir (${invite.cihazlar.length}/${MAX_DEVICES_PER_INVITE} dolu). Eski bir cihazi kaldirmak icin yoneticiye basvurun.`,
      });
    }
  }

  const nowIso = new Date().toISOString();
  invite.kullanimSayisi = (Number(invite.kullanimSayisi) || 0) + 1;
  invite.sonGiris = nowIso;
  invite.sonAktivite = nowIso;

  if (targetDevice) {
    targetDevice.tur = tur;
    targetDevice.etiket = etiket;
    targetDevice.sonGiris = nowIso;
    targetDevice.sonGorulme = nowIso;
    targetDevice.girisSayisi = (Number(targetDevice.girisSayisi) || 0) + 1;
  } else {
    invite.cihazlar.push({
      id: deviceId,
      tur,
      etiket,
      ilkGiris: nowIso,
      sonGiris: nowIso,
      sonGorulme: nowIso,
      girisSayisi: 1,
    });
  }
  touchInviteHeartbeat(kod, deviceId, invite);
  saveAuthStore();

  return res.json({
    ok: true,
    mode: 'invite',
    kod,
    cihazSayisi: invite.cihazlar.length,
    maxCihaz: MAX_DEVICES_PER_INVITE,
  });
});

// AI Tutor Emma Endpoint
app.post('/api/emma', async (req, res) => {
  if (!ensureGeminiConfigured(res)) return;

  try {
    const { message, history = [], level = 'A1', mode = 'tr-eng', userName = '' } = req.body || {};
    if (typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Mesaj bos olamaz.' });
    }

    const cleanMessage = message.trim().slice(0, 1200);
    const safeLevel = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(level) ? level : 'A1';
    const safeHistoryLines = Array.isArray(history)
      ? history
          .slice(-14)
          .filter((m) => m && typeof m.text === 'string' && (m.role === 'user' || m.role === 'model'))
          .map((m) => `${m.role === 'user' ? 'Student' : 'Emma'}: ${m.text.slice(0, 800)}`)
      : [];

    const systemInstruction = [
      'You are Emma, a warm, encouraging, intelligent English teacher helping a Turkish learner.',
      `Current student CEFR level: ${safeLevel}. Learning mode: ${mode}.`,
      userName ? `Student name: ${userName}.` : 'Student name is not known yet; naturally ask or acknowledge if shared.',
      'Guidelines:',
      '1. Never repeat generic canned lines like "Tell me more." Vary your responses naturally and engage deeply with what the student said.',
      '2. Adapt your English vocabulary and sentence complexity to the student level (' + safeLevel + '). For A1-A2 keep English clear and natural; for B1-C2 use richer expressions and idioms.',
      '3. Always include a natural follow-up question or mini-challenge inside replyEn to keep the English conversation going.',
      '4. If the student makes a grammar, spelling, or vocabulary mistake in English (or writes in Turkish asking how to say something), gently show the corrected/natural English version in "correction" and explain why briefly in Turkish in "tipTr". If their sentence is completely natural, leave "correction" empty and optionally put a helpful vocabulary/grammar tip in "tipTr".',
      '5. Always provide a natural Turkish translation of your English reply in "replyTr".',
      '6. If the student states their name (e.g. "My name is Mert" or "Ben Ali"), put the extracted first name in "detectedName", otherwise empty string.',
    ].join('\n');

    const conversationInput = safeHistoryLines.length
      ? `Conversation history:\n${safeHistoryLines.join('\n')}\n\nStudent's latest message: ${cleanMessage}`
      : cleanMessage;

    const parsed = await runJsonInteraction({
      input: conversationInput,
      systemInstruction,
      thinkingLevel: 'low',
      timeoutMs: 22000,
      preferFast: true,
      schema: {
        type: 'object',
        properties: {
          replyEn: {
            type: 'string',
            description: 'Emma natural English reply including an engaging follow-up question.',
          },
          replyTr: {
            type: 'string',
            description: 'Accurate, friendly Turkish translation of replyEn.',
          },
          correction: {
            type: 'string',
            description: 'Corrected natural English sentence if the student made a mistake, or empty string if no correction needed.',
          },
          tipTr: {
            type: 'string',
            description: 'Brief, helpful Turkish grammar/vocabulary feedback or praise.',
          },
          detectedName: {
            type: 'string',
            description: 'Student name if mentioned in this message, otherwise empty string.',
          },
        },
        required: ['replyEn', 'replyTr', 'correction', 'tipTr', 'detectedName'],
      },
    });

    return res.json({
      replyEn: parsed.replyEn || "That's interesting! Could you tell me a bit more about it?",
      replyTr: parsed.replyTr || 'Bu çok ilginç! Bana bundan biraz daha bahseder misin?',
      correction: parsed.correction || '',
      tipTr: parsed.tipTr || '',
      detectedName: parsed.detectedName || '',
    });
  } catch (err) {
    console.error('[Emma API Error]', err);
    const { status, error } = formatGeminiError(err);
    return res.status(status).json({ error });
  }
});

// Speech-to-Text Transcription Endpoint (for Microphone fallback / reliable voice chat)
app.post('/api/transcribe', async (req, res) => {
  if (!ensureGeminiConfigured(res)) return;

  try {
    const { audioBase64, mimeType } = req.body || {};
    if (typeof audioBase64 !== 'string' || !audioBase64) {
      return res.status(400).json({ error: 'Ses verisi eksik.' });
    }
    const cleanMime = typeof mimeType === 'string' && mimeType.startsWith('audio/')
      ? mimeType.split(';')[0].trim()
      : 'audio/webm';

    // gemini-3.5-transcribe requires v1beta (@google/genai 3.x defaults to v1)
    const response = await ttsAi.models.generateContent({
      model: 'gemini-3.5-transcribe',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: cleanMime,
              data: audioBase64,
            },
          },
          {
            text: 'Transcribe the speech accurately in its spoken language (primarily English, or Turkish if the speaker spoke Turkish). Return ONLY the transcribed text, with no quotes or extra commentary. If silent or unintelligible, return an empty string.',
          },
        ],
      },
    });

    return res.json({ text: (response.text || '').trim() });
  } catch (err) {
    console.error('[Transcribe API Error]', err);
    const { status, error } = formatGeminiError(err);
    return res.status(status).json({ error });
  }
});

// Text-to-Speech Endpoint (reliable voice for Dictation, Emma, Pronunciation, Stories)
app.post('/api/tts', async (req, res) => {
  if (!ensureGeminiConfigured(res)) return;

  try {
    const { text, slow = false } = req.body || {};
    if (typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({ error: 'Okunacak metin bos.' });
    }

    const cleanText = text.trim().slice(0, 1200);
    const cacheKey = `${slow ? 'slow' : 'norm'}:${cleanText}`;
    if (ttsCache.has(cacheKey)) {
      return res.json({ audioBase64: ttsCache.get(cacheKey), mimeType: 'audio/wav' });
    }

    const response = await ttsAi.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: cleanText,
              speechMetadata: {
                style: slow
                  ? 'Slow, super clear, articulate English teacher pronouncing every word carefully for dictation'
                  : 'Warm, friendly, clear female English teacher speaking naturally',
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(502).json({ error: 'Ses uretilemedi.' });
    }

    if (ttsCache.size >= TTS_CACHE_MAX) {
      const oldestKey = ttsCache.keys().next().value;
      ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, base64Audio);

    return res.json({ audioBase64: base64Audio, mimeType: 'audio/wav' });
  } catch (err) {
    console.error('[TTS API Error]', err);
    const { status, error } = formatGeminiError(err);
    return res.status(status).json({ error });
  }
});

// AI YDS Exam Generator (Passage + Refer to + Cloze Test + Paragraph Completion + Irrelevant Sentence + Vocab/Grammar)
app.post('/api/yds-generate', async (req, res) => {
  if (!ensureGeminiConfigured(res)) return;

  try {
    const { level = 'B2', count = 25 } = req.body || {};
    const safeLevel = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(level) ? level : 'B2';
    const qCount = count === 25 ? 25 : 10;

    const prompt = `Create an authentic Turkish YDS (Yabancı Dil Sınavı) exam tailored for CEFR level ${safeLevel} with ${qCount} challenging, exam-grade questions:
1. Reading Passage ("passageTitle" + "passage", 160-260 words): include 4 questions with "usesPassage": true and "usesCloze": false. At least 2 must be "Referans (Refer to)" questions asking what a pronoun or phrase in the passage refers to, plus inference/detail/attitude questions.
2. Cloze Test ("clozeTitle" + "clozePassage", 70-120 words containing exactly three numbered blanks marked as (1) ____, (2) ____, and (3) ____): include 3 questions with "usesCloze": true, "usesPassage": false, and type "Cloze Test", asking what fits (1), (2), and (3).
3. Include 2 "Paragraf Tamamlama" questions (short paragraph with a blank ____ to complete logically) and 2 "Anlam Bozan Cümle" questions (5 numbered sentences (I)...(V) where options are ["I", "II", "III", "IV"] or ["II", "III", "IV", "V"] and one disrupts coherence).
4. Fill the remaining questions with academic vocabulary, phrasal verbs, prepositions, complex grammar/tenses/inversion/conditionals, conjunctions, sentence completion, dialogue, EN-TR / TR-EN translation, and closest meaning (restatement) — 4 options each.
CRITICAL: Vary correctIndex across 0, 1, 2, and 3!
Provide clear Turkish explanations ("explanationTr") for every question.`;

    const parsed = await runJsonInteraction({
      input: prompt,
      thinkingLevel: 'low',
      timeoutMs: 28000,
      schema: {
        type: 'object',
        properties: {
          passageTitle: { type: 'string' },
          passage: { type: 'string' },
          clozeTitle: { type: 'string' },
          clozePassage: { type: 'string' },
          questions: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                type: { type: 'string', description: 'e.g. Paragraf / Referans (Refer to) / Cloze Test / Paragraf Tamamlama / Anlam Bozan Cumle / Dil Bilgisi / Kelime / Ceviri / Yakin Anlam' },
                usesPassage: { type: 'boolean' },
                usesCloze: { type: 'boolean' },
                question: { type: 'string' },
                options: {
                  type: 'array',
                  items: { type: 'string' },
                },
                correctIndex: { type: 'integer' },
                explanationTr: { type: 'string' },
                reviewWord: { type: 'string', description: 'Key word or grammar point in English' },
                reviewMeaning: { type: 'string', description: 'Turkish meaning for spaced repetition' },
              },
              required: ['type', 'usesPassage', 'usesCloze', 'question', 'options', 'correctIndex', 'explanationTr', 'reviewWord', 'reviewMeaning'],
            },
          },
        },
        required: ['passageTitle', 'passage', 'clozeTitle', 'clozePassage', 'questions'],
      },
    });

    return res.json(parsed);
  } catch (err) {
    console.error('[YDS Generate API Error]', err);
    const { status, error } = formatGeminiError(err);
    return res.status(status).json({ error });
  }
});

// AI 3-Way Dictionary Lookup (TR/ENG, ENG/TR, ENG/ENG)
app.post('/api/sozluk', async (req, res) => {
  if (!ensureGeminiConfigured(res)) return;

  try {
    const { query, mode = 'eng-tr' } = req.body || {};
    if (typeof query !== 'string' || !query.trim()) {
      return res.status(400).json({ error: 'Aranacak kelime bos olamaz.' });
    }
    const cleanQuery = query.trim().slice(0, 120);
    const safeMode = ['tr-eng', 'eng-tr', 'eng-eng'].includes(mode) ? mode : 'eng-tr';

    const cacheKey = `${safeMode}:${cleanQuery.toLowerCase()}`;
    if (sozlukCache.has(cacheKey)) {
      return res.json(sozlukCache.get(cacheKey));
    }

    const prompt = `Provide a precise bilingual/monolingual dictionary entry for "${cleanQuery}" in mode "${safeMode}".
- In "tr-eng" mode: treat the input as Turkish (unless clearly English), translate it to the most accurate natural English headword(s) in "en", keep the Turkish meanings in "tr", and fill "enDef", "synonyms", "antonyms", "exampleEn", "exampleTr" cleanly for that English headword.
- In "eng-tr" or "eng-eng" mode: treat the input as English (if a Turkish word was entered by mistake, still translate it cleanly), provide the English headword in "en", part of speech, clear Turkish translation in "tr", clear English-to-English definition in "enDef", true synonyms, true antonyms, and one natural example sentence in English with its Turkish translation.
- Strict lexicography rules for synonyms and antonyms:
  * "synonyms" MUST be genuine same-part-of-speech equivalents or close near-synonyms that can substitute in context (for example, NEVER list "drink" or "liquid" as a synonym for the noun "water", and if a concrete noun has no true synonym, return "-").
  * "antonyms" MUST be genuine direct opposites (for example, NEVER invent poetic or thematic contrasts like "fire" for "water" or "screen" for "book"). If no true antonym exists, return "-".`;

    const parsed = await runJsonInteraction({
      input: prompt,
      thinkingLevel: 'low',
      timeoutMs: 22000,
      preferFast: true,
      schema: {
        type: 'object',
        properties: {
          en: { type: 'string', description: 'English headword or phrase' },
          partOfSpeech: { type: 'string', description: 'e.g. noun, verb, adjective, phrasal verb' },
          tr: { type: 'string', description: 'Turkish meanings separated by commas' },
          enDef: { type: 'string', description: 'Clear English-to-English definition' },
          synonyms: { type: 'string', description: 'True same-part-of-speech English synonyms separated by commas, or - if none exist' },
          antonyms: { type: 'string', description: 'True direct English antonyms separated by commas, or - if none exist' },
          exampleEn: { type: 'string' },
          exampleTr: { type: 'string' },
        },
        required: ['en', 'partOfSpeech', 'tr', 'enDef', 'synonyms', 'antonyms', 'exampleEn', 'exampleTr'],
      },
    });

    const normalized = {
      en: String(parsed.en || cleanQuery).trim(),
      partOfSpeech: String(parsed.partOfSpeech || '').trim(),
      tr: String(parsed.tr || '').trim(),
      enDef: String(parsed.enDef || '').trim(),
      synonyms: String(parsed.synonyms || '-').trim() || '-',
      antonyms: String(parsed.antonyms || '-').trim() || '-',
      exampleEn: String(parsed.exampleEn || '').trim(),
      exampleTr: String(parsed.exampleTr || '').trim(),
    };

    if (sozlukCache.size >= SOZLUK_CACHE_MAX) {
      const oldestKey = sozlukCache.keys().next().value;
      sozlukCache.delete(oldestKey);
    }
    sozlukCache.set(cacheKey, normalized);

    return res.json(normalized);
  } catch (err) {
    console.error('[Sozluk API Error]', err);
    const { status, error } = formatGeminiError(err);
    return res.status(status).json({ error });
  }
});

// AI Pronunciation Coach Endpoint
app.post('/api/telaffuz-analiz', async (req, res) => {
  if (!ensureGeminiConfigured(res)) return;

  try {
    const { target, spoken, level = 'A1' } = req.body || {};
    if (typeof target !== 'string' || !target.trim() || typeof spoken !== 'string' || !spoken.trim()) {
      return res.status(400).json({ error: 'Hedef kelime ve soylenen metin gereklidir.' });
    }
    const cleanTarget = target.trim().slice(0, 120);
    const cleanSpoken = spoken.trim().slice(0, 120);
    const safeLevel = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(level) ? level : 'A1';

    const prompt = `You are an encouraging English pronunciation coach for a Turkish learner (level ${safeLevel}).
Target English word/phrase: "${cleanTarget}"
What speech-to-text heard from the student: "${cleanSpoken}"

Compare them and give concise, practical pronunciation coaching in Turkish:
- "phonetic": IPA + Turkish-friendly syllable stress guide (e.g. "/rɪˈzɪl.jənt/ • ri-ZİL-yınt")
- "commonIssue": Which sound, vowel, silent letter, or syllable stress might differ or need care (in Turkish)
- "tipTr": 1-2 encouraging sentences in Turkish telling the student exactly how to pronounce "${cleanTarget}" naturally.`;

    const parsed = await runJsonInteraction({
      input: prompt,
      thinkingLevel: 'low',
      timeoutMs: 22000,
      preferFast: true,
      schema: {
        type: 'object',
        properties: {
          phonetic: { type: 'string' },
          commonIssue: { type: 'string' },
          tipTr: { type: 'string' },
        },
        required: ['phonetic', 'commonIssue', 'tipTr'],
      },
    });

    return res.json(parsed);
  } catch (err) {
    console.error('[Telaffuz Analiz API Error]', err);
    const { status, error } = formatGeminiError(err);
    return res.status(status).json({ error });
  }
});

// Serve public static files & PWA assets safely
function noCacheSendFile(res, filePath) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.sendFile(filePath);
}

app.use(express.static(path.join(__dirname, 'public')));
app.use('/src/assets/images', express.static(path.join(__dirname, 'src', 'assets', 'images')));

app.get('/manifest.webmanifest', (req, res) => {
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'public', 'manifest.webmanifest'));
});

app.get('/sw.js', (req, res) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Service-Worker-Allowed', '/');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'public', 'sw.js'));
});

app.get('/', (req, res) => {
  noCacheSendFile(res, path.join(__dirname, 'index.html'));
});

app.get('/index.html', (req, res) => {
  noCacheSendFile(res, path.join(__dirname, 'index.html'));
});

app.get('/sozluk.html', (req, res) => {
  noCacheSendFile(res, path.join(__dirname, 'sozluk.html'));
});

app.get('/words.js', (req, res) => {
  noCacheSendFile(res, path.join(__dirname, 'words.js'));
});

app.get('/yds-data.js', (req, res) => {
  noCacheSendFile(res, path.join(__dirname, 'yds-data.js'));
});

app.get('/yds-data-extra.js', (req, res) => {
  noCacheSendFile(res, path.join(__dirname, 'yds-data-extra.js'));
});

app.get('/app-data.js', (req, res) => {
  noCacheSendFile(res, path.join(__dirname, 'app-data.js'));
});

app.get('/test-data.js', (req, res) => {
  noCacheSendFile(res, path.join(__dirname, 'test-data.js'));
});

app.get('/app.js', (req, res) => {
  noCacheSendFile(res, path.join(__dirname, 'app.js'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
