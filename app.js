// Core application logic for Mert ile Ingilizce

function escHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function karistir(arr) {
  var b = arr.slice();
  for (var i = b.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = b[i];
    b[i] = b[j];
    b[j] = t;
  }
  return b;
}

function hazirlaSecenekler(secList, dogruIdx) {
  var mapped = secList.map(function (txt, idx) {
    return { txt: txt, isCorrect: idx === dogruIdx };
  });
  var shuffled = karistir(mapped);
  return {
    secenekler: shuffled.map(function (x) { return x.txt; }),
    dogruIdx: shuffled.findIndex(function (x) { return x.isCorrect; })
  };
}

var HARFLER = ['A', 'B', 'C', 'D', 'E'];

// ---- Global State ----
var isAdmin = false;
var adminToken = ''; // Kept strictly in JS memory (never localStorage/sessionStorage)
var girisYapildi = false;
var sesAcik = true;
try {
  if (localStorage.getItem('mrt_ses') === 'kapali') sesAcik = false;
} catch (e) {}

var konusmaHizi = 1.0;
var aktifMod = 'tr-eng';
try {
  aktifMod = localStorage.getItem('mrt_mod') || 'tr-eng';
} catch (e) {}

var mikrofonAcik = true;
try {
  if (localStorage.getItem('mrt_mikrofon') === 'kapali') mikrofonAcik = false;
} catch (e) {}
var aktifSpeechRecognition = null;

var sonEmmaCumlesi = 'Hello! I am Emma, your AI English tutor.';
var sonEmmaTr = 'Merhaba! Ben Emma, yapay zeka destekli Ingilizce ogretmenin.';
var emmaHafiza = { isim: '', sevdigi: '', duygu: '', sayac: 0 };
var emmaGecmis = [];
try {
  var h = JSON.parse(localStorage.getItem('mrt_emma_hafiza') || 'null');
  if (h && typeof h === 'object') emmaHafiza = Object.assign(emmaHafiza, h);
  var g = JSON.parse(localStorage.getItem('mrt_emma_gecmis') || '[]');
  if (Array.isArray(g)) emmaGecmis = g;
} catch (e) {}

var puan = 0;
var dogru = 0;
var seviye = 'A1';
try {
  var savedLevel = localStorage.getItem('mrt_seviye');
  if (savedLevel && ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(savedLevel) !== -1) {
    seviye = savedLevel;
  }
} catch (e) {}

var testListesi = [];
var testIndex = 0;
var mevcutSoru = null;
var testCevaplandi = false;
var testDurum = {};
try {
  var td = JSON.parse(localStorage.getItem('mrt_test_durum') || '{}');
  if (td && typeof td === 'object') testDurum = td;
} catch (e) {}

var ydsSeviye = seviye;
var ydsListesi = [];
var ydsPasaj = null;
var ydsCloze = null;
var ydsIndex = 0;
var ydsSoru = null;
var ydsDogru = 0;
var ydsCevaplandi = false;
var ydsKategoriStats = {};
var ydsZamanliMod = false;
var ydsKalanSaniye = 2700; // 45 minutes
var ydsSayacInterval = null;
var ydsAktifAiMod = false;
var ydsSonYuklenenAnahtar = '';
var ydsDurum = {};
try {
  var yd = JSON.parse(localStorage.getItem('mrt_yds_durum') || '{}');
  if (yd && typeof yd === 'object') ydsDurum = yd;
} catch (e) {}

var bilemediklerim = [];
var dikteListesi = [];
var dikteIndex = 0;
var dikteDogru = 0;
var dikteYanlis = 0;
var dikteBitti = false;
var dikteKaynak = 'seviye'; // 'seviye' | 'genel'

var telListesi = [];
var telIndex = 0;

var hikayeTamamlanan = {};
try {
  var ht = JSON.parse(localStorage.getItem('mrt_hikaye_tamam') || '{}');
  if (ht && typeof ht === 'object') hikayeTamamlanan = ht;
} catch (e) {}
var hikayeSoruDurum = {};

var esZitIndex = 0;
var esZitBildimSay = 0;
var esZitTestListe = [];
var esZitTestIndex = 0;
var esZitTestSoru = null;
var esZitTestCevaplandi = false;

var seciliGramerIdx = 0;
var gramerAlistirmaDurum = {};

var tekrarListesi = [];
var tekrarIndex = 0;
var tekrarSoru = null;
var tekrarCevaplandi = false;

// ---- Audio Engine (Gemini TTS with client cache + Web Speech API fallback) ----
var clientAudioCache = {};
var aktifAudioEl = null;

function sesDurumGuncelle(msg) {
  ['sesDurumUst', 'dikteSesDurum'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el && msg !== undefined) el.innerText = msg;
  });
}

function sesDurdur() {
  if (aktifAudioEl) {
    try {
      aktifAudioEl.pause();
      aktifAudioEl.currentTime = 0;
    } catch (e) {}
    aktifAudioEl = null;
  }
  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  } catch (e) {}
}

function browserSpeechSpeak(text, slow) {
  try {
    if (!('speechSynthesis' in window)) return false;
    window.speechSynthesis.cancel();
    setTimeout(function () {
      try {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = slow ? 0.65 : (konusmaHizi || 0.95);
        var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
        var enVoice = voices.find(function (v) { return v.lang && v.lang.toLowerCase().indexOf('en-us') === 0; }) ||
                      voices.find(function (v) { return v.lang && v.lang.toLowerCase().indexOf('en') === 0; });
        if (enVoice) u.voice = enVoice;
        window.speechSynthesis.speak(u);
      } catch (err) {}
    }, 60);
    return true;
  } catch (e) {
    return false;
  }
}

async function sesliOku(text, slowOverride) {
  if (!sesAcik || !text) return;
  var clean = String(text).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!clean) return;

  var isSlow = Boolean(slowOverride) || konusmaHizi <= 0.7;
  var cacheKey = (isSlow ? 'slow:' : 'norm:') + clean;
  sesDurdur();
  sesDurumGuncelle('🔊 Ses hazirlaniyor...');

  try {
    var audioSrc = clientAudioCache[cacheKey];
    if (!audioSrc) {
      var res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean.slice(0, 1000), slow: isSlow })
      });
      if (!res.ok) throw new Error('TTS unavailable');
      var data = await res.json();
      if (!data.audioBase64) throw new Error('Empty audio');
      audioSrc = 'data:' + (data.mimeType || 'audio/wav') + ';base64,' + data.audioBase64;
      clientAudioCache[cacheKey] = audioSrc;
    }

    var audio = new Audio(audioSrc);
    aktifAudioEl = audio;
    audio.onplay = function () { sesDurumGuncelle('🔊 Okunuyor...'); };
    audio.onended = function () {
      if (aktifAudioEl === audio) aktifAudioEl = null;
      sesDurumGuncelle('Ses: Acik');
    };
    audio.onerror = function () {
      browserSpeechSpeak(clean, isSlow);
      sesDurumGuncelle('Ses: Tarayici sesi');
    };
    await audio.play();
  } catch (err) {
    var ok = browserSpeechSpeak(clean, isSlow);
    sesDurumGuncelle(ok ? 'Ses: Tarayici sesi' : 'Ses oynatilamadi (tarayici izni gerekebilir)');
  }
}

function sesButonlariniGuncelle() {
  var y = sesAcik ? '🔊 SES: ACIK' : '🔇 SES: KAPALI';
  ['sesYuzer', 'sesUstBtn', 'sesBtn', 'sesBtn1'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerText = y;
  });
  var yuzer = document.getElementById('sesYuzer');
  if (yuzer) {
    if (sesAcik) yuzer.classList.add('acik');
    else yuzer.classList.remove('acik');
  }
  sesDurumGuncelle(sesAcik ? 'Ses: Acik' : 'Ses: Kapali');
}

function sesAcKapaIstegim() {
  sesAcik = !sesAcik;
  try {
    localStorage.setItem('mrt_ses', sesAcik ? 'acik' : 'kapali');
  } catch (e) {}
  if (!sesAcik) sesDurdur();
  sesButonlariniGuncelle();
  if (sesAcik) sesliOku('Sound is now on.');
}

function sesTesti() {
  sesAcik = true;
  try { localStorage.setItem('mrt_ses', 'acik'); } catch (e) {}
  sesButonlariniGuncelle();
  sesliOku('Hello! I am Emma, your English teacher. Can you hear me clearly?');
}

// ---- Auth / Admin / Invite Screen (Server-verified, in-memory Bearer token) ----
function davetiyeButonEkle() {
  if (document.getElementById('b-sayfa11')) return;
  var nav = document.getElementById('anaNav');
  var b = document.createElement('button');
  b.id = 'b-sayfa11';
  b.innerText = '11-Davetiye';
  b.onclick = function () { goster('sayfa11'); };
  nav.appendChild(b);
}

function davetiyeButonSil() {
  var b = document.getElementById('b-sayfa11');
  if (b) b.remove();
}

function adminHeaders() {
  var h = { 'Content-Type': 'application/json' };
  if (adminToken) h['Authorization'] = 'Bearer ' + adminToken;
  return h;
}

var sonKurtarmaKodu = ''; // Kept strictly in memory while admin panel is open
var baslikTapSayac = 0;
var baslikTapZaman = 0;

function ogrenciKodYardimAcKapa() {
  var k = document.getElementById('ogrenciKodYardimKutu');
  if (!k) return;
  k.style.display = k.style.display === 'none' ? 'block' : 'none';
}

function baslikGizliKurtarDokun() {
  var simdi = Date.now();
  if (simdi - baslikTapZaman > 3000) {
    baslikTapSayac = 0;
  }
  baslikTapSayac++;
  baslikTapZaman = simdi;
  if (baslikTapSayac >= 5) {
    baslikTapSayac = 0;
    yoneticiKurtarAc();
  }
}

function yoneticiKurtarAc() {
  var kurtarKutu = document.getElementById('yoneticiKurtarmaKutusu');
  var girisKutu = document.getElementById('yoneticiGirisKutusu');
  var kurulumKutu = document.getElementById('yoneticiKurulumKutusu');
  var errEl = document.getElementById('yoneticiHata');
  var kh = document.getElementById('kurtarmaHata');
  if (errEl) errEl.innerText = '';
  if (kh) kh.innerText = '';
  if (girisKutu) girisKutu.style.display = 'none';
  if (kurulumKutu) kurulumKutu.style.display = 'none';
  if (kurtarKutu) kurtarKutu.style.display = 'block';
  var inp = document.getElementById('kurtarmaKoduInput');
  if (inp) inp.focus();
}

function yoneticiKurtarKapat() {
  var kurtarKutu = document.getElementById('yoneticiKurtarmaKutusu');
  var kh = document.getElementById('kurtarmaHata');
  if (kurtarKutu) kurtarKutu.style.display = 'none';
  if (kh) kh.innerText = '';
  yoneticiDurumYukle();
}

function adminKurtarmaKoduGoster(code) {
  var kutu = document.getElementById('adminKurtarmaKodKutu');
  var metin = document.getElementById('adminKurtarmaKodMetin');
  var durum = document.getElementById('kurtarmaUretimDurum');
  if (!code) {
    if (kutu) kutu.style.display = 'none';
    return;
  }
  sonKurtarmaKodu = String(code);
  if (metin) metin.innerText = sonKurtarmaKodu;
  if (kutu) kutu.style.display = 'block';
  if (durum) {
    durum.style.color = '#92400e';
    durum.innerText = '✅ Yeni gizli kurtarma kodun hazır! Şifreni unutursan diye güvenli bir yere kaydet.';
  }
}

async function yeniKurtarmaKoduUret() {
  if (!isAdmin) return;
  var durum = document.getElementById('kurtarmaUretimDurum');
  try {
    var resp = await fetch('/api/yonetici-kurtarma-kodu', {
      method: 'POST',
      headers: adminHeaders()
    });
    var data = await resp.json();
    if (!resp.ok || !data.ok || !data.recoveryCode) {
      if (durum) {
        durum.style.color = '#b91c1c';
        durum.innerText = data.error || 'Kurtarma kodu üretilemedi.';
      }
      return;
    }
    adminKurtarmaKoduGoster(data.recoveryCode);
  } catch (e) {
    if (durum) {
      durum.style.color = '#b91c1c';
      durum.innerText = 'Sunucuya bağlanılamadı.';
    }
  }
}

async function kurtarmaKodunuKopyala() {
  var durum = document.getElementById('kurtarmaUretimDurum');
  if (!sonKurtarmaKodu) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(sonKurtarmaKodu);
      if (durum) {
        durum.style.color = '#166534';
        durum.innerText = '📋 Kurtarma kodu panoya kopyalandı!';
      }
      return;
    }
  } catch (e) {}
  if (durum) {
    durum.style.color = '#0f172a';
    durum.innerText = 'Kodu seçip kopyalayabilirsin: ' + sonKurtarmaKodu;
  }
}

async function yoneticiKurtarGonder() {
  var kod = (document.getElementById('kurtarmaKoduInput').value || '').trim();
  var yeni = (document.getElementById('kurtarYeniSifre').value || '').trim();
  var tek = (document.getElementById('kurtarYeniSifreTekrar').value || '').trim();
  var errEl = document.getElementById('kurtarmaHata');
  if (!kod) {
    errEl.style.color = '#b91c1c';
    errEl.innerText = 'Lütfen gizli kurtarma kodunu gir.';
    return;
  }
  if (yeni.length < 6) {
    errEl.style.color = '#b91c1c';
    errEl.innerText = 'Yeni şifre en az 6 karakter olmalıdır.';
    return;
  }
  if (yeni !== tek) {
    errEl.style.color = '#b91c1c';
    errEl.innerText = 'Yeni şifreler eşleşmiyor.';
    return;
  }
  try {
    var resp = await fetch('/api/yonetici-kurtar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kurtarmaKodu: kod, yeniSifre: yeni, hatirla: true })
    });
    var data = await resp.json();
    if (!resp.ok || !data.ok || !data.token) {
      errEl.style.color = '#b91c1c';
      errEl.innerText = data.error || 'Kurtarma başarısız.';
      return;
    }
    document.getElementById('kurtarmaKoduInput').value = '';
    document.getElementById('kurtarYeniSifre').value = '';
    document.getElementById('kurtarYeniSifreTekrar').value = '';
    errEl.innerText = '';
    var kurtarKutu = document.getElementById('yoneticiKurtarmaKutusu');
    if (kurtarKutu) kurtarKutu.style.display = 'none';
    adminGirisTamamla(data.token, data.recoveryCode || '');
  } catch (e) {
    errEl.style.color = '#b91c1c';
    errEl.innerText = 'Sunucuya bağlanılamadı.';
  }
}

async function yoneticiDurumYukle() {
  var kurulumKutu = document.getElementById('yoneticiKurulumKutusu');
  var girisKutu = document.getElementById('yoneticiGirisKutusu');
  var bilgiEl = document.getElementById('sifreYonetimBilgi');
  try {
    var resp = await fetch('/api/yonetici-durum');
    var data = await resp.json();
    if (kurulumKutu && girisKutu) {
      if (data.needsSetup) {
        kurulumKutu.style.display = 'block';
        girisKutu.style.display = 'none';
      } else {
        kurulumKutu.style.display = 'none';
        girisKutu.style.display = 'block';
      }
    }
    if (bilgiEl) {
      bilgiEl.innerText = 'Yonetici sifreni ve gizli kurtarma kodunu dogrudan buradan yonetebilirsin (ayarlardan islem yapmana gerek yoktur).';
    }
  } catch (e) {
    if (kurulumKutu) kurulumKutu.style.display = 'none';
    if (girisKutu) girisKutu.style.display = 'block';
  }
}

async function yoneticiIlkKurulum() {
  var s1 = (document.getElementById('kurulumSifreInput').value || '').trim();
  var s2 = (document.getElementById('kurulumSifreTekrar').value || '').trim();
  var errEl = document.getElementById('yoneticiHata');
  if (s1.length < 6) {
    errEl.style.color = 'red';
    errEl.innerText = 'Yonetici sifresi en az 6 karakter olmalidir.';
    return;
  }
  if (s1 !== s2) {
    errEl.style.color = 'red';
    errEl.innerText = 'Sifreler eslesmiyor.';
    return;
  }
  try {
    var resp = await fetch('/api/yonetici-kurulum', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sifre: s1, hatirla: true })
    });
    var data = await resp.json();
    if (!resp.ok || !data.token) {
      errEl.style.color = 'red';
      errEl.innerText = data.error || 'Kurulum tamamlanamadi.';
      return;
    }
    errEl.innerText = '';
    adminGirisTamamla(data.token, data.recoveryCode || '', Boolean(data.remember));
  } catch (e) {
    errEl.style.color = 'red';
    errEl.innerText = 'Sunucuya baglanilamadi.';
  }
}

function adminGirisTamamla(token, recoveryCode, remember) {
  isAdmin = true;
  adminToken = token || '';
  girisYapildi = true;
  try {
    sessionStorage.setItem('mrt_oturum', 'admin');
    sessionStorage.removeItem('mrt_davet_kod');
    if (remember) {
      localStorage.setItem('mrt_admin_oturum_hint', '1');
    } else {
      localStorage.removeItem('mrt_admin_oturum_hint');
    }
  } catch (e) {}
  document.documentElement.classList.remove('oturum-hazir');
  var s11 = document.getElementById('sayfa11');
  if (s11) s11.style.display = 'block';
  document.getElementById('davetEkrani').style.display = 'none';
  davetiyeButonEkle();
  yoneticiDurumYukle();
  goster('sayfa11');
  davetListesiniGoster();
  if (recoveryCode) {
    adminKurtarmaKoduGoster(recoveryCode);
  }
}

function cikisYap() {
  var modal = document.getElementById('cikisOnayModal');
  if (modal) {
    modal.style.display = 'flex';
    return;
  }
  cikisOnayla();
}

function cikisIptal() {
  var modal = document.getElementById('cikisOnayModal');
  if (modal) modal.style.display = 'none';
}

function cikisOnayla() {
  cikisIptal();
  isAdmin = false;
  adminToken = '';
  sonKurtarmaKodu = '';
  girisYapildi = false;
  ogrenciOturumSil();
  try { localStorage.removeItem('mrt_admin_oturum_hint'); } catch (e) {}
  fetch('/api/yonetici-cikis', { method: 'POST' }).catch(function () {});
  davetHeartbeatDurdur();
  davetCanliYenileDurdur();
  ydsSayacDurdur();
  davetiyeButonSil();
  sesDurdur();
  var kk = document.getElementById('adminKurtarmaKodKutu');
  if (kk) kk.style.display = 'none';
  var ykk = document.getElementById('yoneticiKurtarmaKutusu');
  if (ykk) ykk.style.display = 'none';
  document.getElementById('davetEkrani').style.display = 'flex';
  document.getElementById('davetInput').value = '';
  var ys = document.getElementById('yoneticiSifreInput');
  if (ys) ys.value = '';
  document.getElementById('devamKutusu').style.display = 'none';
  yoneticiDurumYukle();
  window.scrollTo(0, 0);
}

function temizleKod(s) {
  return (s || '').replace(/\s/g, '').replace(/[^a-zA-Z0-9-]/g, '');
}

async function davetListesiniTemizle() {
  if (!isAdmin) return;
  try {
    var resp = await fetch('/api/davetler', { headers: adminHeaders() });
    var data = await resp.json();
    var list = Array.isArray(data.davetler) ? data.davetler : [];
    for (var i = 0; i < list.length; i++) {
      await fetch('/api/davetler/' + encodeURIComponent(list[i].kod), {
        method: 'DELETE',
        headers: adminHeaders()
      });
    }
  } catch (e) {}
  davetListesiniGoster();
}

function ogrenciOturumKaydet(kod) {
  try {
    sessionStorage.setItem('mrt_oturum', 'ogrenci');
    sessionStorage.setItem('mrt_davet_kod', kod);
  } catch (e) {}
  try {
    localStorage.setItem('mrt_oturum', 'ogrenci');
    localStorage.setItem('mrt_davet_kod', kod);
  } catch (e) {}
}

function ogrenciOturumOku() {
  var ssOt = '';
  var ssKod = '';
  var lsOt = '';
  var lsKod = '';
  try {
    ssOt = sessionStorage.getItem('mrt_oturum') || '';
    ssKod = sessionStorage.getItem('mrt_davet_kod') || '';
  } catch (e) {}
  try {
    lsOt = localStorage.getItem('mrt_oturum') || '';
    lsKod = localStorage.getItem('mrt_davet_kod') || '';
  } catch (e) {}
  if (ssOt === 'admin') return { oturum: 'admin', kod: '' };
  if (ssOt === 'ogrenci' && ssKod) return { oturum: 'ogrenci', kod: ssKod };
  if (lsOt === 'ogrenci' && lsKod) return { oturum: 'ogrenci', kod: lsKod };
  return { oturum: '', kod: '' };
}

function ogrenciOturumSil() {
  try {
    sessionStorage.removeItem('mrt_oturum');
    sessionStorage.removeItem('mrt_davet_kod');
  } catch (e) {}
  try {
    localStorage.removeItem('mrt_oturum');
    localStorage.removeItem('mrt_davet_kod');
    localStorage.removeItem('mrt_senkron_ts');
  } catch (e) {}
}

function getCihazHint() {
  try {
    var sw = Number(window.screen && window.screen.width) || 0;
    var sh = Number(window.screen && window.screen.height) || 0;
    return {
      touchPoints: Number(navigator.maxTouchPoints) || 0,
      minDim: sw && sh ? Math.min(sw, sh) : 0,
      maxDim: sw && sh ? Math.max(sw, sh) : 0,
      platform: String(navigator.platform || '').slice(0, 40)
    };
  } catch (e) {
    return null;
  }
}

function getCihazId() {
  var id = '';
  try {
    id = localStorage.getItem('mrt_cihaz_id') || '';
    if (!id || !/^[a-zA-Z0-9_-]{6,64}$/.test(id)) {
      if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        id = 'dev_' + crypto.randomUUID().replace(/-/g, '').slice(0, 16);
      } else {
        id = 'dev_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      }
      localStorage.setItem('mrt_cihaz_id', id);
    }
  } catch (e) {
    id = 'dev_' + Math.random().toString(36).slice(2, 12);
  }
  return id;
}

function formatDavetTarih(iso) {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (e) {
    return String(iso).slice(0, 16);
  }
}

function cihazIkon(tur, etiket) {
  var t = String(tur || etiket || '').toLowerCase();
  if (t.indexOf('tablet') !== -1 || t.indexOf('ipad') !== -1) return '📲';
  if (t.indexOf('telefon') !== -1 || t.indexOf('iphone') !== -1 || t.indexOf('mobile') !== -1) return '📱';
  if (t.indexOf('bilgisayar') !== -1 || t.indexOf('windows') !== -1 || t.indexOf('mac') !== -1 || t.indexOf('linux') !== -1) return '💻';
  return '🖥️';
}

var davetlerCache = [];
var davetFiltreMod = 'tumu';
var davetCanliTimer = null;
var ogrenciHeartbeatTimer = null;
var ogrenciAktifKod = '';

function davetKanalEtiket(k) {
  if (k === 'whatsapp') return 'WhatsApp';
  if (k === 'sms') return 'SMS';
  if (k === 'mail') return 'E-posta';
  if (k === 'kopya') return 'Kopyalandı';
  if (k === 'manuel') return 'Manuel';
  return '';
}

function davetFiltreSec(mod) {
  davetFiltreMod = mod || 'tumu';
  ['tumu', 'cevrimici', 'gonderildi', 'bekliyor', 'pasif'].forEach(function (k) {
    var b = document.getElementById('dfBtn-' + k);
    if (b) b.classList.toggle('on', k === davetFiltreMod);
  });
  davetListesiniCiz(davetlerCache, window._davetMaxCihaz || 3);
}

function davetOzetCiz(ozet) {
  var bar = document.getElementById('davetOzetBar');
  if (!bar) return;
  var o = ozet || { toplam: 0, cevrimici: 0, gonderildi: 0, girisYapan: 0, pasif: 0 };
  bar.innerHTML =
    '<div class="davet-ozet-kutu"><b>' + Number(o.toplam || 0) + '</b><span>Toplam Davet</span></div>' +
    '<div class="davet-ozet-kutu"><b style="color:#059669">' + Number(o.cevrimici || 0) + '</b><span>🟢 Çevrimiçi</span></div>' +
    '<div class="davet-ozet-kutu"><b style="color:#0284c7">' + Number(o.gonderildi || 0) + '</b><span>📤 Gönderildi</span></div>' +
    '<div class="davet-ozet-kutu"><b style="color:#5b4ce6">' + Number(o.girisYapan || 0) + '</b><span>✅ Giriş Yaptı</span></div>' +
    '<div class="davet-ozet-kutu"><b style="color:#d97706">' + Number(o.pasif || 0) + '</b><span>⏸️ Durduruldu</span></div>';
}

function davetCanliYenileBaslat() {
  davetCanliYenileDurdur();
  if (!isAdmin) return;
  davetCanliTimer = setInterval(function () {
    var s11 = document.getElementById('sayfa11');
    if (!isAdmin || !s11 || !s11.classList.contains('aktif')) {
      davetCanliYenileDurdur();
      return;
    }
    if (document.visibilityState === 'visible') {
      davetListesiniGoster(true);
    }
  }, 15000);
}

function davetCanliYenileDurdur() {
  if (davetCanliTimer) {
    clearInterval(davetCanliTimer);
    davetCanliTimer = null;
  }
}

function davetHeartbeatBaslat(kod) {
  davetHeartbeatDurdur();
  if (!kod || isAdmin) return;
  ogrenciAktifKod = kod;
  davetHeartbeatGonder();
  ogrenciHeartbeatTimer = setInterval(function () {
    if (!girisYapildi || isAdmin || !ogrenciAktifKod) {
      davetHeartbeatDurdur();
      return;
    }
    if (document.visibilityState === 'visible') {
      davetHeartbeatGonder();
    }
  }, 30000);
}

function davetHeartbeatDurdur() {
  if (ogrenciHeartbeatTimer) {
    clearInterval(ogrenciHeartbeatTimer);
    ogrenciHeartbeatTimer = null;
  }
  ogrenciAktifKod = '';
}

async function davetHeartbeatGonder() {
  if (!ogrenciAktifKod || isAdmin || !girisYapildi) return;
  try {
    var resp = await fetch('/api/davet-aktif', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kod: ogrenciAktifKod, cihazId: getCihazId(), cihazHint: getCihazHint() })
    });
    if (resp.status === 401 || resp.status === 403) {
      var errMsg = 'Davetiye kodunuz artik gecerli degil veya durduruldu.';
      try {
        var d = await resp.json();
        if (d && d.error) errMsg = d.error;
      } catch (e) {}
      davetHeartbeatDurdur();
      girisYapildi = false;
      ogrenciOturumSil();
      var ekran = document.getElementById('davetEkrani');
      if (ekran) ekran.style.display = 'flex';
      var he = document.getElementById('davetHata');
      if (he) he.innerText = errMsg;
      yoneticiDurumYukle();
    }
  } catch (e) {}
}

document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'hidden') {
    if (typeof ilerlemeBulutGonderAcil === 'function') ilerlemeBulutGonderAcil();
  } else if (document.visibilityState === 'visible') {
    if (girisYapildi && !isAdmin && ogrenciAktifKod) {
      davetHeartbeatGonder();
    } else if (girisYapildi && isAdmin) {
      var s11 = document.getElementById('sayfa11');
      if (s11 && s11.classList.contains('aktif')) davetListesiniGoster(true);
    }
  }
});

window.addEventListener('pagehide', function () {
  if (typeof ilerlemeBulutGonderAcil === 'function') ilerlemeBulutGonderAcil();
});

function davetListesiniCiz(liste, maxCihaz) {
  var el = document.getElementById('davetListesi');
  if (!el) return;
  var l = Array.isArray(liste) ? liste : [];
  if (!l.length) {
    el.innerHTML = '<p>Henuz davetiye yok. Yukaridan yeni MRT- kodu olusturabilirsin.</p>';
    return;
  }

  var filtreli = l.filter(function (d) {
    if (davetFiltreMod === 'cevrimici') return Boolean(d.cevrimici);
    if (davetFiltreMod === 'gonderildi') return Boolean(d.gonderildi);
    if (davetFiltreMod === 'bekliyor') return !d.gonderildi && (Number(d.kullanimSayisi) || 0) === 0 && d.aktif !== false;
    if (davetFiltreMod === 'pasif') return d.aktif === false;
    return true;
  });

  if (!filtreli.length) {
    el.innerHTML = '<p style="margin:6px 0;color:var(--muted)">Bu filtreye uyan davetiye kaydı yok.</p>';
    return;
  }

  el.innerHTML = filtreli.slice().reverse().map(function (d) {
    var kod = escHtml(d.kod);
    var isim = escHtml(d.isim);
    var telefon = escHtml(d.telefon || '');
    var mail = escHtml(d.mail || '');
    var aktif = d.aktif !== false;
    var gonderildi = Boolean(d.gonderildi);
    var cevrimici = Boolean(d.cevrimici);
    var cihazlar = Array.isArray(d.cihazlar) ? d.cihazlar : [];
    var kullanimSay = Number(d.kullanimSayisi) || 0;
    var cihazSay = cihazlar.length;
    var limitDolu = cihazSay >= maxCihaz;
    var seciliMi = window.sonKod === d.kod;

    var durumRozet = '';
    if (!aktif) {
      durumRozet = '<span class="davet-rozet" style="background:#FEE2E2;color:#991b1b">⏸️ Pasif (Durduruldu)</span>';
    } else if (cevrimici) {
      durumRozet = '<span class="davet-rozet" style="background:#DCFCE7;color:#166534"><span class="davet-dot"></span> Çevrimiçi (' + (Number(d.cevrimiciCihazSayisi) || 1) + ' cihaz)</span>';
    } else if (kullanimSay > 0) {
      durumRozet = '<span class="davet-rozet" style="background:' + (limitDolu ? '#FEE2E2' : '#E8FFF5') + ';color:' + (limitDolu ? '#991b1b' : '#0f766e') + '">' +
        (limitDolu ? '🔒 ' : '✅ ') + 'Aktif · ' + cihazSay + '/' + maxCihaz + ' Cihaz · ' + kullanimSay + ' giriş' +
        (limitDolu ? ' (Limit Dolu)' : '') + '</span>';
    } else {
      durumRozet = '<span class="davet-rozet" style="background:#f1f5f9;color:#475569">⚪ Henüz giriş yok · 0/' + maxCihaz + ' Cihaz</span>';
    }

    var kanalText = davetKanalEtiket(d.gonderimKanali);
    var gonderimRozet = gonderildi
      ? '<span class="davet-rozet" style="background:#E0F2FE;color:#0369a1">📤 Gönderildi' + (kanalText ? ' (' + escHtml(kanalText) + ')' : '') +
        (d.gonderimTarihi ? ' · ' + escHtml(formatDavetTarih(d.gonderimTarihi)) : '') + '</span>'
      : '<span class="davet-rozet" style="background:#FEF3C7;color:#92400e">🕒 Henüz gönderilmedi</span>';

    var metaParcalar = ['Oluşturma: ' + escHtml(formatDavetTarih(d.olusturma))];
    if (d.sonAktivite) metaParcalar.push('Son aktif: ' + escHtml(formatDavetTarih(d.sonAktivite)));
    if (telefon) metaParcalar.push('📞 ' + telefon);
    if (mail) metaParcalar.push('✉️ ' + mail);

    var cihazHtml = cihazlar.length
      ? '<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border);font-size:12px">' +
        cihazlar.map(function (c, idx) {
          var cid = escHtml(c.id);
          var ikon = cihazIkon(c.tur, c.etiket);
          var sonZaman = c.cevrimici
            ? '<b style="color:#16a34a">🟢 Şu an çevrimiçi</b>'
            : 'Son: ' + escHtml(formatDavetTarih(c.sonGorulme || c.sonGiris));
          return '<div class="davet-cihaz-satir" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding:6px 8px;margin:4px 0;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;color:#334155">' +
            '<div>' + ikon + ' <b>Cihaz #' + (idx + 1) + ':</b> ' + escHtml(c.etiket || 'Cihaz') +
            ' <span style="color:#64748b">(' + (Number(c.girisSayisi) || 1) + ' giriş · ' + sonZaman + ')</span></div>' +
            '<button type="button" data-kod="' + kod + '" data-cihaz="' + cid + '" onclick="davetCihazSil(this.getAttribute(\'data-kod\'), this.getAttribute(\'data-cihaz\'))" class="davet-mini-btn kirmizi">🗑️ Cihazı Sil</button>' +
            '</div>';
        }).join('') +
        '</div>'
      : '';

    return '<div class="davet-kart' + (seciliMi ? ' secili' : '') + (!aktif ? ' pasif' : '') + '">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap">' +
        '<div><b style="font-size:15px">' + kod + '</b> — <b>' + isim + '</b></div>' +
        '<div style="display:flex;gap:5px;flex-wrap:wrap">' +
          '<button type="button" class="davet-mini-btn vurgu" data-kod="' + kod + '" onclick="seciliKoduKullan(this.getAttribute(\'data-kod\'))">' + (seciliMi ? '✓ Seçili' : 'Seç') + '</button>' +
          '<button type="button" class="davet-mini-btn ' + (gonderildi ? '' : 'yesil') + '" data-kod="' + kod + '" data-yeni="' + (gonderildi ? '0' : '1') + '" onclick="davetGonderimDurumuDegistir(this.getAttribute(\'data-kod\'), this.getAttribute(\'data-yeni\')===\'1\')">' + (gonderildi ? '↩️ Gönderilmedi Yap' : '📤 Gönderildi İşaretle') + '</button>' +
          '<button type="button" class="davet-mini-btn ' + (aktif ? 'sari' : 'yesil') + '" data-kod="' + kod + '" data-aktif="' + (aktif ? '0' : '1') + '" onclick="davetAktifDegistir(this.getAttribute(\'data-kod\'), this.getAttribute(\'data-aktif\')===\'1\')">' + (aktif ? '⏸️ Durdur' : '▶️ Yeniden Aç') + '</button>' +
          '<button type="button" class="davet-mini-btn kirmizi" data-kod="' + kod + '" onclick="davetSil(this.getAttribute(\'data-kod\'))">Sil</button>' +
        '</div>' +
      '</div>' +
      '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">' + durumRozet + gonderimRozet + '</div>' +
      '<div style="margin-top:6px;font-size:12px;color:var(--muted);line-height:1.45">' + metaParcalar.join(' · ') + '</div>' +
      cihazHtml +
      '</div>';
  }).join('');
}

async function davetListesiniGoster(sessiz) {
  var el = document.getElementById('davetListesi');
  if (!isAdmin) {
    if (el) el.innerHTML = '';
    return;
  }
  if (!el) return;
  try {
    var resp = await fetch('/api/davetler', { headers: adminHeaders() });
    if (resp.status === 401) {
      el.innerHTML = '<p>Yonetici oturumu yenilenmeli.</p>';
      return;
    }
    var data = await resp.json();
    var maxCihaz = Number(data.maxCihaz) || 3;
    window._davetMaxCihaz = maxCihaz;
    davetlerCache = Array.isArray(data.davetler) ? data.davetler : [];
    davetOzetCiz(data.ozet);
    davetListesiniCiz(davetlerCache, maxCihaz);
    var bilgiEl = document.getElementById('davetCanliBilgi');
    if (bilgiEl) {
      bilgiEl.innerText = 'Son güncelleme: ' + new Date().toLocaleTimeString('tr-TR') + ' · Otomatik yenileme açık (15 sn).';
    }
    if (!window.sonKod && davetlerCache.length && !sessiz) {
      seciliKoduKullan(davetlerCache[davetlerCache.length - 1].kod);
    } else if (!sessiz) {
      whatsappLinkGuncelle();
    }
  } catch (e) {
    if (!sessiz) el.innerHTML = '<p>Davetiyeler yuklenemedi.</p>';
  }
}

function seciliKoduKullan(kod) {
  window.sonKod = kod;
  window.sonLink = window.location.origin + window.location.pathname + '?davet=' + encodeURIComponent(kod);
  var s = document.getElementById('davetSonuc');
  if (s) {
    s.style.display = 'block';
    s.innerText = 'SECILDI: ' + kod;
  }
  var kayit = davetlerCache.find(function (d) { return d.kod === kod; });
  var telEl = document.getElementById('davetTelefon');
  var mailEl = document.getElementById('davetMail');
  if (kayit) {
    if (telEl) telEl.value = kayit.telefon || '';
    if (mailEl) mailEl.value = kayit.mail || '';
  }
  whatsappLinkGuncelle();
  davetListesiniCiz(davetlerCache, window._davetMaxCihaz || 3);
}

async function davetGuncelle(kod, payload, basariMesaj) {
  if (!isAdmin || !kod) return null;
  try {
    var resp = await fetch('/api/davetler/' + encodeURIComponent(kod), {
      method: 'PUT',
      headers: adminHeaders(),
      body: JSON.stringify(payload || {})
    });
    var data = await resp.json();
    if (!resp.ok || !data.ok) {
      var psErr = document.getElementById('paylasSonuc');
      if (psErr && basariMesaj) psErr.innerText = data.error || 'Guncelleme yapilamadi.';
      return null;
    }
    if (Array.isArray(data.davetler)) {
      davetlerCache = data.davetler;
      window._davetMaxCihaz = Number(data.maxCihaz) || 3;
      davetOzetCiz(data.ozet);
      davetListesiniCiz(davetlerCache, window._davetMaxCihaz);
    }
    if (basariMesaj) {
      var psOk = document.getElementById('paylasSonuc');
      if (psOk) psOk.innerText = basariMesaj;
    }
    return data.davet || null;
  } catch (e) {
    return null;
  }
}

function davetIletisimKaydet() {
  if (!isAdmin || kodYoksaUyari()) return;
  var tel = (document.getElementById('davetTelefon').value || '').trim();
  var mail = (document.getElementById('davetMail').value || '').trim();
  davetGuncelle(window.sonKod, { telefon: tel, mail: mail }, 'Telefon / e-posta kaydedildi!');
}

function davetGonderimDurumuDegistir(kod, gonderildi) {
  davetGuncelle(kod, { gonderildi: Boolean(gonderildi), gonderimKanali: gonderildi ? 'manuel' : '' });
}

function davetAktifDegistir(kod, aktif) {
  davetGuncelle(kod, { aktif: Boolean(aktif) });
}

function davetGonderildiOtomatik(kanal) {
  if (!isAdmin || !window.sonKod) return;
  var telEl = document.getElementById('davetTelefon');
  var mailEl = document.getElementById('davetMail');
  var payload = { gonderildi: true, gonderimKanali: kanal || 'manuel' };
  if (telEl && telEl.value.trim()) payload.telefon = telEl.value.trim();
  if (mailEl && mailEl.value.trim()) payload.mail = mailEl.value.trim();
  davetGuncelle(window.sonKod, payload);
}

async function davetSil(kod) {
  if (!isAdmin) return;
  try {
    await fetch('/api/davetler/' + encodeURIComponent(kod), {
      method: 'DELETE',
      headers: adminHeaders()
    });
    if (window.sonKod === kod) {
      window.sonKod = '';
      window.sonLink = '';
      whatsappLinkGuncelle();
    }
  } catch (e) {}
  davetListesiniGoster();
}

async function davetCihazSil(kod, cihazId) {
  if (!isAdmin || !kod || !cihazId) return;
  try {
    await fetch('/api/davetler/' + encodeURIComponent(kod) + '/cihaz/' + encodeURIComponent(cihazId), {
      method: 'DELETE',
      headers: adminHeaders()
    });
  } catch (e) {}
  davetListesiniGoster();
}

async function davetGiris() {
  var k = temizleKod(document.getElementById('davetInput').value).toUpperCase();
  var hataEl = document.getElementById('davetHata');
  hataEl.innerText = '';

  if (!k) {
    hataEl.innerText = 'Misafir girisi kapali. Lutfen gecerli bir davetiye kodu girin.';
    return;
  }
  if (k.indexOf('MRT-') !== 0 || k.length < 6) {
    hataEl.innerText = 'Gecersiz format. Davetiye kodu MRT- ile baslamali.';
    return;
  }

  try {
    var resp = await fetch('/api/davet-dogrula', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kod: k, cihazId: getCihazId(), cihazHint: getCihazHint() })
    });
    var data = await resp.json();
    if (!resp.ok || !data.ok) {
      hataEl.innerText = data.error || 'Bu davetiye kodu gecersiz veya silinmis.';
      return;
    }
  } catch (e) {
    hataEl.innerText = 'Sunucuya baglanilamadi. Davetiye dogrulamasi icin internet baglantisi gerekir.';
    return;
  }

  isAdmin = false;
  adminToken = '';
  girisYapildi = true;
  ogrenciOturumKaydet(k);
  davetiyeButonSil();
  var dl = document.getElementById('davetListesi');
  if (dl) dl.innerHTML = '';
  var s11 = document.getElementById('sayfa11');
  if (s11) s11.style.display = 'none';
  var qr = document.getElementById('davetQrAlani');
  if (qr) qr.style.display = 'none';
  var ds = document.getElementById('davetSonuc');
  if (ds) ds.style.display = 'none';
  document.getElementById('davetEkrani').style.display = 'none';
  davetHeartbeatBaslat(k);
  await ilerlemeBulutSenkronla(k);
  goster('sayfa1');
}

async function yoneticiGiris() {
  var raw = document.getElementById('yoneticiSifreInput').value || '';
  var errEl = document.getElementById('yoneticiHata');
  if (raw.trim().toLowerCase() === 'kurtar') {
    document.getElementById('yoneticiSifreInput').value = '';
    yoneticiKurtarAc();
    return;
  }
  if (!raw) {
    errEl.style.color = 'red';
    errEl.innerText = 'Lutfen yonetici sifreni yaz.';
    return;
  }

  var hatirlaEl = document.getElementById('yoneticiHatirlaChk');
  var hatirla = hatirlaEl ? Boolean(hatirlaEl.checked) : true;
  try {
    var resp = await fetch('/api/yonetici-giris', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sifre: raw, hatirla: hatirla })
    });
    var data = await resp.json();
    if (resp.ok && data.ok && data.token) {
      errEl.innerText = '';
      adminGirisTamamla(data.token, data.recoveryCode || '', Boolean(data.remember));
      return;
    }
    if (data.needsSetup) {
      await yoneticiDurumYukle();
    }
    errEl.style.color = 'red';
    errEl.innerText = data.error || 'Sifre yanlis.';
  } catch (e) {
    errEl.style.color = 'red';
    errEl.innerText = 'Sunucuya baglanilamadi.';
  }
}

function setMod(m) {
  if (['tr-eng', 'eng-tr', 'eng-eng'].indexOf(m) === -1) m = 'tr-eng';
  aktifMod = m;
  try { localStorage.setItem('mrt_mod', m); } catch (e) {}

  ['tr-eng', 'eng-tr', 'eng-eng'].forEach(function (modeKey) {
    var ustBtn = document.getElementById('ustMod-' + modeKey);
    if (ustBtn) {
      ustBtn.style.borderColor = modeKey === m ? '#FFA502' : 'transparent';
      ustBtn.style.boxShadow = modeKey === m ? '0 0 0 2px rgba(255,255,255,.65)' : 'none';
    }
    var szBtn = document.getElementById('sozlukMod-' + modeKey);
    if (szBtn) {
      szBtn.style.outline = modeKey === m ? '3px solid #6C5CE7' : 'none';
    }
  });

  var el = document.getElementById('gununKelimesiUst');
  if (el) {
    if (m === 'tr-eng') el.innerText = 'Aktif Mod: TR → ENG (Türkçe anlamdan İngilizceye pratik)';
    if (m === 'eng-tr') el.innerText = 'Aktif Mod: ENG → TR (İngilizceden Türkçeye pratik)';
    if (m === 'eng-eng') el.innerText = 'Aktif Mod: ENG → ENG (İngilizce-İngilizce tam daldırma)';
  }

  var bilgi = document.getElementById('sozlukModBilgi');
  var inp = document.getElementById('hizliSozlukInput');
  if (bilgi) {
    if (m === 'tr-eng') bilgi.innerText = 'Aktif Yön: 🇹🇷 TR → 🇬🇧 ENG (Türkçe kelime yazıp İngilizcesini ve tanımını gör)';
    if (m === 'eng-tr') bilgi.innerText = 'Aktif Yön: 🇬🇧 ENG → 🇹🇷 TR (İngilizce kelime yazıp Türkçesini ve tanımını gör)';
    if (m === 'eng-eng') bilgi.innerText = 'Aktif Yön: 📘 ENG → ENG (İngilizce kelimenin İngilizce açıklamasını ve eş anlamını gör)';
  }
  if (inp) {
    if (m === 'tr-eng') inp.placeholder = 'Türkçe kelime yaz (örn: başarı, dayanıklı, ayak)...';
    else if (m === 'eng-tr') inp.placeholder = 'İngilizce kelime yaz (örn: resilient, foot, mitigate)...';
    else inp.placeholder = 'Write an English word for English definition (e.g. ubiquitous, foot)...';
  }

  if (inp && inp.value.trim()) {
    sozlukteHizliAra();
  }
}

async function sifreDegistir() {
  if (!isAdmin) return;
  var eski = document.getElementById('eskiSifre').value || '';
  var yeni = (document.getElementById('yeniSifre').value || '').trim();
  var tek = (document.getElementById('yeniSifreTekrar').value || '').trim();
  var el = document.getElementById('sifreDegisimSonuc');

  if (yeni.length < 6) {
    el.innerText = 'Yeni sifre en az 6 karakter olmalidir.';
    el.style.color = 'red';
    return;
  }
  if (yeni !== tek) {
    el.innerText = 'Yeni sifreler ayni degil.';
    el.style.color = 'red';
    return;
  }

  try {
    var resp = await fetch('/api/yonetici-sifre', {
      method: 'POST',
      headers: adminHeaders(),
      body: JSON.stringify({ eskiSifre: eski, yeniSifre: yeni })
    });
    var data = await resp.json();
    if (!resp.ok || !data.ok) {
      el.innerText = data.error || 'Sifre degistirilemedi.';
      el.style.color = 'red';
      return;
    }
    el.innerText = 'Yonetici sifren basariyla degistirildi!';
    el.style.color = 'green';
    document.getElementById('eskiSifre').value = '';
    document.getElementById('yeniSifre').value = '';
    document.getElementById('yeniSifreTekrar').value = '';
  } catch (e) {
    el.innerText = 'Sunucuya baglanilamadi.';
    el.style.color = 'red';
  }
}

async function davetOlustur() {
  if (!isAdmin) return;
  var ham = document.getElementById('davetIsim').value || '';
  var telEl = document.getElementById('davetYeniTelefon');
  var mailEl = document.getElementById('davetYeniMail');
  var yeniTel = telEl ? telEl.value.trim() : '';
  var yeniMail = mailEl ? mailEl.value.trim() : '';
  try {
    var resp = await fetch('/api/davetler', {
      method: 'POST',
      headers: adminHeaders(),
      body: JSON.stringify({ isim: ham, telefon: yeniTel, mail: yeniMail })
    });
    var data = await resp.json();
    if (!resp.ok || !data.davet) {
      document.getElementById('davetBilgi').innerText = data.error || 'Davetiye uretilemedi.';
      return;
    }
    var kod = data.davet.kod;
    window.sonKod = kod;
    window.sonLink = window.location.origin + window.location.pathname + '?davet=' + encodeURIComponent(kod);
    var sn = document.getElementById('davetSonuc');
    sn.style.display = 'block';
    sn.innerText = 'OLUSTU: ' + kod;
    var gTel = document.getElementById('davetTelefon');
    var gMail = document.getElementById('davetMail');
    if (gTel) gTel.value = data.davet.telefon || yeniTel;
    if (gMail) gMail.value = data.davet.mail || yeniMail;
    if (telEl) telEl.value = '';
    if (mailEl) mailEl.value = '';
    document.getElementById('davetIsim').value = '';
    whatsappLinkGuncelle();
    davetListesiniGoster();
    document.getElementById('davetQrAlani').style.display = 'block';
    document.getElementById('qrKodYazi').innerText = kod;
    document.getElementById('qrLinkYazi').innerText = window.sonLink;
    try {
      document.getElementById('qrImg').src = 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' + encodeURIComponent(window.sonLink);
    } catch (e) {}
  } catch (e) {
    document.getElementById('davetBilgi').innerText = 'Sunucuya baglanilamadi.';
  }
}

function kodYoksaUyari() {
  var ps = document.getElementById('paylasSonuc');
  if (!window.sonKod) {
    if (ps) ps.innerText = 'Once kod uret veya listeden Sec!';
    return true;
  }
  return false;
}

function whatsappLinkOlustur() {
  if (!window.sonKod) return '#';
  var link = window.sonLink || (window.location.origin + window.location.pathname + '?davet=' + encodeURIComponent(window.sonKod));
  var telEl = document.getElementById('davetTelefon');
  var tel = (telEl ? telEl.value : '').replace(/\D/g, '');
  var hedef = '';
  if (tel.length >= 10) {
    hedef = tel.length === 10 ? '90' + tel : (tel.indexOf('0') === 0 ? '9' + tel : tel);
  }
  var mesaj = 'Davetiyen: ' + window.sonKod + ' Link: ' + link;
  return 'https://wa.me/' + hedef + '?text=' + encodeURIComponent(mesaj);
}

function whatsappLinkGuncelle() {
  var btn = document.getElementById('whatsappLinkBtn');
  if (!btn) return;
  if (!window.sonKod) {
    btn.href = '#';
    return;
  }
  btn.href = whatsappLinkOlustur();
  var ps = document.getElementById('paylasSonuc');
  if (ps && ps.innerText && ps.innerText.indexOf('Once kod uret') !== -1) {
    ps.innerText = '';
  }
}

function whatsappLinkTikla(e) {
  if (!isAdmin || kodYoksaUyari()) {
    if (e && e.preventDefault) e.preventDefault();
    return false;
  }
  whatsappLinkGuncelle();
  davetGonderildiOtomatik('whatsapp');
  return true;
}

function paylasSms() {
  if (!isAdmin || kodYoksaUyari()) return;
  davetGonderildiOtomatik('sms');
  var tel = (document.getElementById('davetTelefon').value || '').replace(/\D/g, '');
  window.location.href = 'sms:+90' + tel.slice(-10) + '?body=' + encodeURIComponent('Davetiyen: ' + window.sonKod + ' Link: ' + window.sonLink);
}

function paylasMail() {
  if (!isAdmin || kodYoksaUyari()) return;
  davetGonderildiOtomatik('mail');
  var mail = (document.getElementById('davetMail').value || '').trim();
  window.location.href = 'mailto:' + encodeURIComponent(mail) + '?subject=' + encodeURIComponent('Davetiyen: ' + window.sonKod) + '&body=' + encodeURIComponent('Kodun: ' + window.sonKod + ' Link: ' + window.sonLink);
}

function paylasKopyala() {
  if (!isAdmin || kodYoksaUyari()) return;
  var ps = document.getElementById('paylasSonuc');
  try {
    navigator.clipboard.writeText('Davetiyen: ' + window.sonKod + ' Link: ' + window.sonLink).then(function () {
      if (ps) ps.innerText = 'Kopyalandi ve "Gönderildi" olarak işaretlendi!';
      davetGonderildiOtomatik('kopya');
    });
  } catch (e) {}
}

// ---- Points, Streak & Spaced Repetition (Akilli Tekrar) ----
function puanEkle(miktar) {
  puan += miktar;
  try { localStorage.setItem('mrt_puan', puan); } catch (e) {}
  var p1 = document.getElementById('puan');
  var p2 = document.getElementById('puan2');
  if (p1) p1.innerText = puan;
  if (p2) p2.innerText = puan;
  if (typeof xpBarGuncelle === 'function') xpBarGuncelle();
}

function bugunTarih() {
  var d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function tarihEkle(gun) {
  var d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + gun);
  return d.getTime();
}

function getBilemediklerim() {
  try {
    var r = localStorage.getItem('mrt_bilemediklerim');
    if (!r) return [];
    var p = JSON.parse(r);
    if (!Array.isArray(p)) return [];
    // Normalize older string entries if any existed
    return p.map(function (item) {
      if (typeof item.kelime === 'string' && !item.dogru) {
        var parts = item.kelime.split(' - ');
        return {
          kelime: parts[0],
          soru: '"' + parts[0] + '" ne demek?',
          dogru: parts[1] || item.kelime,
          secenekler: [parts[1] || item.kelime],
          aciklama: '',
          kaynak: item.kaynak || 'YDS',
          seviye: item.seviye || 0,
          sonraki: typeof item.sonraki === 'number' ? item.sonraki : bugunTarih(),
          dogruSay: item.dogruSay || 0
        };
      }
      return item;
    });
  } catch (e) {
    return [];
  }
}

function saveBilemediklerim() {
  try {
    localStorage.setItem('mrt_bilemediklerim', JSON.stringify(bilemediklerim));
  } catch (e) {}
}

// Add wrong question/word directly into TODAY's review queue (sonraki = bugunTarih())
function bilemediklerimeEkle(veri) {
  bilemediklerim = getBilemediklerim();
  var obj;
  if (typeof veri === 'string') {
    var parts = veri.split(' - ');
    obj = {
      kelime: parts[0],
      soru: '"' + parts[0] + '" ne demek?',
      dogru: parts[1] || veri,
      secenekler: [parts[1] || veri],
      aciklama: '',
      kaynak: 'Genel'
    };
  } else {
    obj = veri;
  }

  var key = String(obj.kelime || obj.soru || '').trim();
  if (!key) return;
  var hedefSoru = obj.soru || ('"' + key + '" ne demek?');

  var mevcut = bilemediklerim.find(function (x) {
    return x.kelime === key && (!x.soru || !obj.soru || x.soru === hedefSoru);
  });
  if (mevcut) {
    mevcut.soru = hedefSoru;
    mevcut.dogru = obj.dogru || mevcut.dogru;
    mevcut.secenekler = Array.isArray(obj.secenekler) && obj.secenekler.length ? obj.secenekler : mevcut.secenekler;
    mevcut.aciklama = obj.aciklama || mevcut.aciklama || '';
    mevcut.kaynak = obj.kaynak || mevcut.kaynak || 'Test';
    if (obj.pasajBaslik) mevcut.pasajBaslik = obj.pasajBaslik;
    if (obj.pasajMetin) mevcut.pasajMetin = obj.pasajMetin;
    mevcut.seviye = 0;
    mevcut.sonraki = bugunTarih(); // Available immediately for today's review!
    mevcut.dogruSay = 0;
  } else {
    bilemediklerim.push({
      kelime: key,
      soru: hedefSoru,
      dogru: obj.dogru || '',
      secenekler: Array.isArray(obj.secenekler) ? obj.secenekler : [],
      aciklama: obj.aciklama || '',
      kaynak: obj.kaynak || 'Test',
      pasajBaslik: obj.pasajBaslik || '',
      pasajMetin: obj.pasajMetin || '',
      seviye: 0,
      sonraki: bugunTarih(), // Immediately reviewable!
      dogruSay: 0
    });
  }
  saveBilemediklerim();
  bilemediklerimiGoster();
  tekrarOzetGuncelle();
}

function bugunTekrarListesi() {
  bilemediklerim = getBilemediklerim();
  return bilemediklerim.filter(function (x) {
    return (x.sonraki || 0) <= bugunTarih();
  });
}

function tekrarOzetGuncelle() {
  bilemediklerim = getBilemediklerim();
  var b = bugunTekrarListesi();
  var m = bilemediklerim.length === 0
    ? 'Henuz yanlis yapilan veya tekrara dusen soru yok.'
    : 'Toplam tekrar havuzunda: ' + bilemediklerim.length + ' | Bugun tekrara hazir: ' + b.length;
  var a = document.getElementById('tekrarOzet');
  if (a) a.innerText = m;
  var b2 = document.getElementById('tekrarOzet2');
  if (b2) b2.innerText = m;
  var k = document.getElementById('tekrarKutusu');
  if (k) {
    if (b.length > 0 && girisYapildi) {
      k.style.display = 'block';
      document.getElementById('tekrarYazi').innerText = 'Bugun tekrar edilmeyi bekleyen ' + b.length + ' yanlisin / kelimen var!';
    } else if (b.length === 0) {
      k.style.display = 'none';
    }
  }
}

function tekrarKapat() {
  document.getElementById('tekrarKutusu').style.display = 'none';
}

function tekrarBaslat() {
  var b = bugunTekrarListesi();
  if (!b.length) {
    var msg = document.getElementById('tekrarOzet2');
    if (msg) msg.innerText = 'Bugun tekrarin yok! Yanlis yaptigin tum sorular otomatik buraya duser.';
    return;
  }
  tekrarListesi = karistir(b.slice());
  tekrarIndex = 0;
  goster('sayfa6');
  document.getElementById('tekrarAlani').style.display = 'block';
  document.getElementById('tekrarAlani').scrollIntoView({ behavior: 'smooth', block: 'center' });
  tekrarSonraki();
}

function tekrarPasajBul(item) {
  if (!item) return null;
  if (item.pasajMetin) {
    return {
      baslik: item.pasajBaslik || ('📖 ' + (item.kaynak || 'İlgili Makale / Paragraf')),
      metin: item.pasajMetin
    };
  }
  var soruMetni = String(item.soru || '').trim();
  var lvls = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var kaynakStr = String(item.kaynak || '');
  var hedefSeviye = (kaynakStr.match(/\b(A1|A2|B1|B2|C1|C2)\b/) || [])[1] || '';

  if (soruMetni) {
    var sinavlar = [];
    if (window.YDS_SINAVLARI) {
      lvls.forEach(function (lv) {
        if (window.YDS_SINAVLARI[lv]) sinavlar.push({ lvl: lv, ex: window.YDS_SINAVLARI[lv] });
      });
    }
    if (window.YDS_EKSTRA_SINAVLAR) {
      lvls.forEach(function (lv) {
        var arr = window.YDS_EKSTRA_SINAVLAR[lv];
        if (Array.isArray(arr)) {
          arr.forEach(function (ex) { if (ex) sinavlar.push({ lvl: lv, ex: ex }); });
        }
      });
    }

    var enIyi = null;
    var enIyiPuan = -1;
    for (var i = 0; i < sinavlar.length; i++) {
      var lvl = sinavlar[i].lvl;
      var ex = sinavlar[i].ex;
      var qs = ex.questions || [];
      for (var j = 0; j < qs.length; j++) {
        var q = qs[j];
        if (!q || q.soru !== soruMetni) continue;
        if (!(q.usesPassage && ex.passage) && !(q.usesCloze && ex.clozePassage)) continue;

        var puanMatch = 1;
        if (hedefSeviye && lvl === hedefSeviye) puanMatch += 4;
        var dogruSec = Array.isArray(q.sec) ? q.sec[q.dogru] : '';
        if (item.dogru && dogruSec === item.dogru) puanMatch += 10;
        if (Array.isArray(q.tekrar) && q.tekrar[0] && item.kelime && String(item.kelime).indexOf(q.tekrar[0]) !== -1) puanMatch += 5;

        if (puanMatch > enIyiPuan) {
          enIyiPuan = puanMatch;
          enIyi = q.usesPassage
            ? { baslik: '📖 ' + (ex.passageTitle || 'Okuma Parçası'), metin: ex.passage }
            : { baslik: '🧩 ' + (ex.clozeTitle || 'Cloze Test Parçası'), metin: ex.clozePassage };
        }
      }
    }
    if (enIyi) return enIyi;
  }

  var hikayeler = window.HIKAYELER || [];
  for (var h = 0; h < hikayeler.length; h++) {
    var hk = hikayeler[h];
    if (!hk) continue;
    var eslesti = (soruMetni && Array.isArray(hk.sorular) && hk.sorular.some(function (s) { return s && s.soru === soruMetni; })) ||
      (kaynakStr.indexOf('Hikaye') === 0 && (item.kelime || '').indexOf(hk.baslik) === 0);
    if (eslesti && Array.isArray(hk.ing) && hk.ing.length) {
      return { baslik: '📖 ' + hk.baslik + ' (' + hk.seviye + ')', metin: hk.ing.join('\n\n') };
    }
  }
  return null;
}

function tekrarPasajDinle() {
  var pasaj = tekrarPasajBul(tekrarSoru);
  if (!pasaj || !pasaj.metin) return;
  sesAcik = true;
  sesButonlariniGuncelle();
  sesliOku(String(pasaj.metin).replace(/\(\d+\)\s*_{2,}/g, 'blank'));
}

function tekrarSonraki() {
  var pasajKutu = document.getElementById('tekrarPasajKutu');
  var pasajBaslikEl = document.getElementById('tekrarPasajBaslik');
  var pasajMetinEl = document.getElementById('tekrarPasajMetin');
  var soruEl = document.getElementById('tekrarSoru');
  var secEl = document.getElementById('tekrarSecenek');
  var sonucEl = document.getElementById('tekrarSonuc');
  sonucEl.innerText = '';

  if (tekrarIndex >= tekrarListesi.length) {
    if (pasajKutu) pasajKutu.style.display = 'none';
    soruEl.innerText = 'Harika! Bugunku tekrar tamamlandi!';
    secEl.innerHTML = '';
    tekrarOzetGuncelle();
    return;
  }

  tekrarSoru = tekrarListesi[tekrarIndex];
  tekrarCevaplandi = false;

  var pasaj = tekrarPasajBul(tekrarSoru);
  if (pasajKutu && pasaj && pasaj.metin) {
    pasajKutu.style.display = 'block';
    if (pasajBaslikEl) pasajBaslikEl.innerText = pasaj.baslik;
    if (pasajMetinEl) pasajMetinEl.innerText = pasaj.metin;
  } else if (pasajKutu) {
    pasajKutu.style.display = 'none';
  }

  var kaynakEtiket = tekrarSoru.kaynak || 'Tekrar';
  var gosterilecekSoru = tekrarSoru.soru || ('"' + tekrarSoru.kelime + '" ne demek?');
  soruEl.innerHTML =
    '<span style="display:inline-block;background:var(--accent);color:#fff;padding:3px 9px;border-radius:8px;font-size:12px;margin-right:6px">Tekrar ' +
    (tekrarIndex + 1) + '/' + tekrarListesi.length + ' · ' + escHtml(kaynakEtiket) + '</span>' +
    (pasaj ? '<span style="display:inline-block;background:#f59e0b;color:#fff;padding:3px 9px;border-radius:8px;font-size:12px;margin-right:6px">📖 Yukarıdaki Makaleye Göre Cevapla</span>' : '') +
    '<div style="margin-top:8px;font-size:15px;line-height:1.5">' + escHtml(gosterilecekSoru) + '</div>';

  var havuz = (tekrarSoru.secenekler || []).filter(Boolean);
  if (havuz.indexOf(tekrarSoru.dogru) === -1 && tekrarSoru.dogru) {
    havuz.unshift(tekrarSoru.dogru);
  }
  // Fill up to 4 distractors from vocabulary if needed
  var tumKelimeler = window.KELIME_VERISI[seviye] || window.KELIME_VERISI.A1;
  var ekstra = karistir(tumKelimeler.map(function (k) { return k[1]; }));
  for (var i = 0; i < ekstra.length && havuz.length < 4; i++) {
    if (havuz.indexOf(ekstra[i]) === -1) havuz.push(ekstra[i]);
  }

  var paket = hazirlaSecenekler(havuz.slice(0, 4), havuz.indexOf(tekrarSoru.dogru));
  tekrarSoru._aktifSecenekler = paket.secenekler;
  tekrarSoru._dogruIdx = paket.dogruIdx;

  secEl.innerHTML = paket.secenekler.map(function (s, idx) {
    return '<button class="btn" type="button" id="tekBtn' + idx + '" onclick="tekrarCevap(' + idx + ')">' + HARFLER[idx] + ') ' + escHtml(s) + '</button>';
  }).join('');
  tekrarIndex++;
}

function tekrarCevap(idx) {
  if (tekrarCevaplandi || !tekrarSoru) return;
  tekrarCevaplandi = true;

  var dogruIdx = tekrarSoru._dogruIdx;
  var butonlar = document.querySelectorAll('#tekrarSecenek button');
  butonlar.forEach(function (btn, i) {
    btn.disabled = true;
    if (i === dogruIdx) btn.style.background = '#00C9A7';
    else if (i === idx) btn.style.background = '#FF4757';
  });

  bilemediklerim = getBilemediklerim();
  var idxList = bilemediklerim.findIndex(function (x) {
    return x.kelime === tekrarSoru.kelime && (!tekrarSoru.soru || !x.soru || x.soru === tekrarSoru.soru);
  });
  var sonucEl = document.getElementById('tekrarSonuc');

  if (idx === dogruIdx) {
    sonucEl.style.color = '#166534';
    sonucEl.innerText = 'Dogru! +15 puan.' + (tekrarSoru.aciklama ? ' (' + tekrarSoru.aciklama + ')' : '');
    puanEkle(15);
    if (idxList !== -1) {
      var k = bilemediklerim[idxList];
      k.dogruSay = (k.dogruSay || 0) + 1;
      if (k.dogruSay >= 2) {
        bilemediklerim.splice(idxList, 1); // Mastered after 2 successful reviews
      } else {
        k.sonraki = tarihEkle(2); // Next review in 2 days
      }
    }
  } else {
    sonucEl.style.color = '#b91c1c';
    sonucEl.innerText = 'Yanlis. Dogrusu: ' + tekrarSoru.dogru + (tekrarSoru.aciklama ? ' — ' + tekrarSoru.aciklama : '');
    if (idxList !== -1) {
      bilemediklerim[idxList].dogruSay = 0;
      bilemediklerim[idxList].sonraki = bugunTarih(); // Keep in today's queue!
    }
  }

  saveBilemediklerim();
  bilemediklerimiGoster();
  tekrarOzetGuncelle();
}

function bilemediklerimiGoster() {
  bilemediklerim = getBilemediklerim();
  var el = document.getElementById('bilemediklerim');
  if (!el) return;
  if (!bilemediklerim.length) {
    el.innerHTML = 'Henuz yok. Testlerde yanlis yaptigin sorular otomatik buraya eklenir.';
    return;
  }
  el.innerHTML = bilemediklerim.map(function (k, i) {
    var hazir = (k.sonraki || 0) <= bugunTarih();
    var pasajVar = Boolean(tekrarPasajBul(k));
    var soruMetin = k.soru || ('"' + k.kelime + '" ne demek?');
    return '<div class="word" style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">' +
      '<div data-speak="' + escHtml(k.kelime) + '" onclick="sesliOku(this.getAttribute(\'data-speak\'))" style="flex:1">' +
      '<div><b>' + escHtml(k.kelime) + '</b>' +
      (pasajVar ? ' <span style="display:inline-block;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;border-radius:6px;padding:1px 6px;font-size:11px;font-weight:700">📖 Makale Ekli</span>' : '') +
      '</div>' +
      '<div style="margin-top:4px;font-size:13px"><b>Soru:</b> ' + escHtml(soruMetin) + '</div>' +
      '<div style="margin-top:2px;font-size:13px;color:#059669"><b>Doğru Cevap:</b> ' + escHtml(k.dogru) + '</div>' +
      '<small style="color:#666;display:block;margin-top:4px">Kaynak: ' + escHtml(k.kaynak || 'Test') + ' | ' +
      (hazir ? '🔁 Bugün tekrara hazır' : '📅 Sonraki tekrar planlandı') +
      ' (Doğru: ' + (k.dogruSay || 0) + '/2)</small></div>' +
      '<button type="button" onclick="tekilTekrarSil(' + i + ')" style="background:#FF4757;color:#fff;border:0;border-radius:8px;padding:6px 10px;cursor:pointer;flex-shrink:0">Sil</button>' +
      '</div>';
  }).join('');
}

function tekilTekrarSil(idx) {
  bilemediklerim = getBilemediklerim();
  bilemediklerim.splice(idx, 1);
  saveBilemediklerim();
  bilemediklerimiGoster();
  tekrarOzetGuncelle();
}

function bilemediklerimiOku() {
  bilemediklerim = getBilemediklerim();
  if (!bilemediklerim.length) return;
  sesliOku(bilemediklerim.slice(0, 12).map(function (k) { return k.kelime; }).join('. '));
}

function bilemediklerimiTemizle() {
  bilemediklerim = [];
  saveBilemediklerim();
  bilemediklerimiGoster();
  tekrarOzetGuncelle();
}

// ---- Streak & Daily Word & Navigation ----
function seriGuncelle() {
  try {
    var bug = new Date().toDateString();
    var son = localStorage.getItem('mrt_son_giris');
    var seri = parseInt(localStorage.getItem('mrt_seri') || '0', 10);
    var top = parseInt(localStorage.getItem('mrt_puan') || '0', 10);
    if (son !== bug) {
      var dun = new Date();
      dun.setDate(dun.getDate() - 1);
      seri = (son === dun.toDateString()) ? seri + 1 : 1;
      localStorage.setItem('mrt_seri', seri);
      localStorage.setItem('mrt_son_giris', bug);
      top += 10;
      localStorage.setItem('mrt_puan', top);
    }
    puan = top;
    document.getElementById('seri').innerText = seri;
    document.getElementById('seri2').innerText = seri;
    document.getElementById('puan').innerText = puan;
    document.getElementById('puan2').innerText = puan;
    document.getElementById('rozet').innerText = 'Rozet: ' + (seri >= 30 ? 'Altin' : seri >= 7 ? 'Gumus' : seri >= 3 ? 'Bronz' : seri + ' gun');
    if (typeof xpBarGuncelle === 'function') xpBarGuncelle();
  } catch (e) {}
}

function gununKelimesi() {
  var t = [
    ['Serendipity', 'Tesadufi guzel kesif'],
    ['Ubiquitous', 'Her yerde bulunan'],
    ['Resilience', 'Dayaniklilik'],
    ['Eloquent', 'Etkileyici konusan'],
    ['Pragmatic', 'Gercekci / Pratik'],
    ['Corroborate', 'Kanitla dogrulamak']
  ];
  var k = t[new Date().getDate() % t.length];
  document.getElementById('gununKelimesiUst').innerHTML = 'Gunun Kelimesi: <b>' + escHtml(k[0]) + '</b> - ' + escHtml(k[1]);
}

function ilerlemeyiKaydet(s) {
  try { localStorage.setItem('mrt_kaldigim_yer', JSON.stringify({ sayfa: s, seviye: seviye, puan: puan })); } catch (e) {}
}

function kaldigimYeriGoster() {
  try {
    var v = JSON.parse(localStorage.getItem('mrt_kaldigim_yer') || 'null');
    if (!v || !v.sayfa) return;
    if (v.sayfa === 'sayfa11' && !isAdmin) return;
    document.getElementById('devamYazi').innerText = 'En son ' + v.sayfa + ' sayfasindaydin.';
    document.getElementById('devamKutusu').style.display = 'block';
    window.kaldigimVeri = v;
  } catch (e) {}
}

function kaldigimYerdenDevam() {
  var v = window.kaldigimVeri;
  if (!v) return;
  document.getElementById('devamKutusu').style.display = 'none';
  goster(v.sayfa);
}

function devamKapat() {
  document.getElementById('devamKutusu').style.display = 'none';
}

function goster(id) {
  if (!girisYapildi) {
    document.getElementById('davetEkrani').style.display = 'flex';
    return;
  }
  if (id === 'sayfa11' && !isAdmin) return;
  if (id !== 'sayfa13' && typeof hizYarisiDurdur === 'function') hizYarisiDurdur();

  ['sayfa1', 'sayfa2', 'sayfa3', 'sayfa4', 'sayfa5', 'sayfa6', 'sayfa7', 'sayfa8', 'sayfa9', 'sayfa10', 'sayfa11', 'sayfa12', 'sayfa13'].forEach(function (x) {
    var el = document.getElementById(x);
    if (el) el.classList.remove('aktif');
    var b = document.getElementById('b-' + x);
    if (b) b.classList.remove('on');
  });

  document.getElementById(id).classList.add('aktif');
  var bb = document.getElementById('b-' + id);
  if (bb) bb.classList.add('on');
  ilerlemeyiKaydet(id);

  if (id === 'sayfa1') {
    if (typeof seviyeKartlariniGuncelle === 'function') seviyeKartlariniGuncelle();
    if (typeof yolHaritasiGuncelle === 'function') yolHaritasiGuncelle();
  }
  if (id === 'sayfa2') kelimeListele();
  if (id === 'sayfa3') {
    gramerGoster();
    duzensizFiilleriGoster();
  }
  if (id === 'sayfa4') emmaGecmisCiz();
  if (id === 'sayfa5') {
    if (testListesi.length === 0) testYukleMevcut();
    else testSeciciCiz();
  }
  if (id === 'sayfa6') {
    ydsListele();
    ydsDenemeSeciciCiz();
    bilemediklerimiGoster();
    tekrarOzetGuncelle();
  }
  if (id === 'sayfa7' && dikteListesi.length === 0) dikteYeni(true);
  if (id === 'sayfa8' && telListesi.length === 0) telYeni();
  if (id === 'sayfa9') sertifikaGoster();
  if (id === 'sayfa10') hikayeleriGoster();
  if (id === 'sayfa11') {
    davetListesiniGoster();
    davetCanliYenileBaslat();
  } else {
    davetCanliYenileDurdur();
  }
  if (id === 'sayfa13' && typeof hizYarisiHazirla === 'function') hizYarisiHazirla();
}

// ---- Page 1 & 2: Level & Vocabulary ----
function seviyeSec(y) {
  seviye = y;
  try { localStorage.setItem('mrt_seviye', y); } catch (e) {}
  document.getElementById('seviyeAd').innerText = y;
  document.getElementById('kelimeBaslik').innerText = y;
  document.getElementById('aciklama').innerText = y + ' secildi — Tum kelimeler, zamanlar, testler ve dikte bu seviyeye gore guncellendi.';
  document.getElementById('secimOnay').innerText = y + ' SECILDI!';
  document.getElementById('dikteSeviye').innerText = y;
  var hizSev = document.getElementById('hizSeviyeLabel');
  if (hizSev) hizSev.innerText = y;
  ydsSeviye = y;
  var ydsAd = document.getElementById('ydsSeviyeAd');
  if (ydsAd) ydsAd.innerText = y;

  seciliGramerIdx = 0;
  gramerAlistirmaDurum = {};
  kelimeListele();
  gramerGoster();
  testListesi = [];
  dikteListesi = [];
  telListesi = [];
  if (document.getElementById('sayfa5') && document.getElementById('sayfa5').classList.contains('aktif')) {
    testYukleMevcut();
  } else {
    testSeciciCiz();
  }
  ydsDenemeSeciciCiz();
  if (typeof seviyeKartlariniGuncelle === 'function') seviyeKartlariniGuncelle();
}

function kelimeListele() {
  var ks = window.KELIME_VERISI[seviye] || window.KELIME_VERISI.A1;
  document.getElementById('kelimeler').innerHTML = ks.map(function (k, idx) {
    var wordSafe = escHtml(k[0]);
    var exSafe = escHtml(k[4] || '');
    return '<div class="word">' +
      '<div style="display:flex;justify-content:space-between;align-items:center">' +
      '<div><b>' + wordSafe + '</b> — ' + escHtml(k[1]) + '</div>' +
      '<button type="button" onclick="sesliOku(window.mevcutEsZit[' + idx + '][0])" style="width:auto;padding:6px 12px;border:0;border-radius:10px;background:#6C5CE7;color:#fff;cursor:pointer">🔊 Dinle</button>' +
      '</div>' +
      '<div style="margin-top:4px"><span class="es">ES: ' + escHtml(k[2]) + '</span> | <span class="zit">ZIT: ' + escHtml(k[3]) + '</span></div>' +
      (exSafe ? '<div style="margin-top:6px;font-size:13px;color:#333"><i>"' + exSafe + '"</i> — ' + escHtml(k[5] || '') +
        ' <button type="button" onclick="sesliOku(window.mevcutEsZit[' + idx + '][4])" style="border:0;background:#e0dcff;border-radius:6px;padding:2px 8px;cursor:pointer">🔊 Cumle</button></div>' : '') +
      '</div>';
  }).join('');
  window.mevcutKelimeListesi = ks.map(function (k) { return [k[0], k[1]]; });
  window.mevcutEsZit = ks;
}

function normTr(str) {
  return String(str || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .trim();
}

function tekillestir(arr) {
  var seen = {};
  return arr.filter(function (w) {
    var key = String(w && w.en || '').trim().toLowerCase();
    if (!key || seen[key]) return false;
    seen[key] = true;
    return true;
  });
}

var sozlukAiDebounceTimer = null;
var sozlukAiSeq = 0;

function sozlukteHizliAra() {
  var inp = document.getElementById('hizliSozlukInput');
  var box = document.getElementById('hizliSozlukSonuc');
  if (!box || !inp) return;
  if (sozlukAiDebounceTimer) {
    clearTimeout(sozlukAiDebounceTimer);
    sozlukAiDebounceTimer = null;
  }
  sozlukAiSeq += 1;

  var rawVal = (inp.value || '').trim();
  var q = rawVal.toLowerCase();
  var qNorm = normTr(rawVal);
  if (!q) { box.innerHTML = ''; return; }

  var liste = window.KELIMELER || window.WORDS || window.words || [];
  if (!liste.length) {
    box.innerHTML = '<p>Kelime bankası yükleniyor...</p>';
    return;
  }
  if (typeof gunlukGorevArtir === 'function' && rawVal.length >= 3) {
    gunlukGorevArtir('kelime', 1);
  }

  var sonuclar = [];
  if (aktifMod === 'tr-eng') {
    var trTam = liste.filter(function (w) {
      var trParts = normTr(w.tr || '').split(/\s*,\s*/);
      return trParts.indexOf(qNorm) !== -1;
    });
    var trBas = liste.filter(function (w) {
      var nt = normTr(w.tr || '');
      return nt.indexOf(qNorm) === 0 && trTam.indexOf(w) === -1;
    });
    var trIc = liste.filter(function (w) {
      var nt = normTr(w.tr || '');
      return nt.indexOf(qNorm) !== -1 && nt.indexOf(qNorm) !== 0 && trTam.indexOf(w) === -1;
    });
    sonuclar = tekillestir(trTam.concat(trBas).concat(trIc)).slice(0, 14);
  } else {
    var tam = liste.filter(function (w) { return (w.en || '').toLowerCase() === q; });
    var bas = liste.filter(function (w) { return (w.en || '').toLowerCase().indexOf(q) === 0 && (w.en || '').toLowerCase() !== q; });
    var defIc = liste.filter(function (w) {
      var enL = (w.en || '').toLowerCase();
      var defL = (w.enDef || '').toLowerCase();
      return enL.indexOf(q) !== 0 && (enL.indexOf(q) !== -1 || defL.indexOf(q) !== -1);
    });
    sonuclar = tekillestir(tam.concat(bas).concat(defIc)).slice(0, 14);
  }

  if (!sonuclar.length) {
    box.innerHTML = '<div id="yerelBulunamadiNotu" class="word" style="background:#FFF9E6;color:#0f172a;border-color:#FFA502">' +
      'Yerel listede bulunamadı: <b>' + escHtml(rawVal) + '</b><br>' +
      '<button class="btn" type="button" style="background:#0f172a;margin-top:8px" onclick="sozlukteAiAra()">✨ AI ile Çevir ve Detaylı Açıkla</button>' +
      '</div>';
    if (rawVal.length >= 2 && navigator.onLine !== false) {
      sozlukAiDebounceTimer = setTimeout(function () { sozlukteAiAra(rawVal); }, 500);
    }
    return;
  }

  box.innerHTML = sonuclar.map(function (w) {
    var mainLine = '';
    var subLine = '';
    if (aktifMod === 'tr-eng') {
      mainLine = '<b style="color:#0f766e">' + escHtml(w.tr || '') + '</b> → <b style="color:#6C5CE7">' + escHtml(w.en) + '</b>';
      subLine = w.enDef ? '<br><small style="color:#475569">📘 ' + escHtml(w.enDef) + '</small>' : '';
    } else if (aktifMod === 'eng-eng') {
      mainLine = '<b style="color:#6C5CE7">' + escHtml(w.en) + '</b>';
      subLine = w.enDef
        ? '<br><small style="color:#0f172a">📘 ' + escHtml(w.enDef) + '</small><br><small style="color:#64748b">🇹🇷 ' + escHtml(w.tr || '') + '</small>'
        : '<br><small style="color:#0f766e">🇹🇷 ' + escHtml(w.tr || '') + ' — İngilizce tanım için sağdaki <b>✨ AI</b> butonuna bas</small>';
    } else {
      mainLine = '<b style="color:#6C5CE7">' + escHtml(w.en) + '</b> — <b style="color:#166534">' + escHtml(w.tr || '') + '</b>';
      subLine = w.enDef ? '<br><small style="color:#475569">📘 ' + escHtml(w.enDef) + '</small>' : '';
    }
    return '<div class="word" style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
      '<div style="flex:1">' + mainLine + subLine + '</div>' +
      '<div style="display:flex;gap:4px">' +
      '<button type="button" data-speak="' + escHtml(w.en) + '" onclick="sesliOku(this.getAttribute(\'data-speak\'))" style="border:0;background:#6C5CE7;color:#fff;padding:6px 10px;border-radius:8px;cursor:pointer">🔊</button>' +
      '<button type="button" data-query="' + escHtml(w.en) + '" onclick="sozlukteAiAra(this.getAttribute(\'data-query\'))" style="border:0;background:#0f172a;color:#fff;padding:6px 10px;border-radius:8px;cursor:pointer">✨ AI</button>' +
      '</div></div>';
  }).join('');

  if (aktifMod === 'eng-eng' && sonuclar[0] && !sonuclar[0].enDef && (sonuclar[0].en || '').toLowerCase() === q && navigator.onLine !== false) {
    sozlukAiDebounceTimer = setTimeout(function () { sozlukteAiAra(sonuclar[0].en); }, 450);
  }
}

async function sozlukteAiAra(overrideQuery) {
  var inp = document.getElementById('hizliSozlukInput');
  var box = document.getElementById('hizliSozlukSonuc');
  if (!box) return;
  if (sozlukAiDebounceTimer) {
    clearTimeout(sozlukAiDebounceTimer);
    sozlukAiDebounceTimer = null;
  }
  var q = String(overrideQuery != null ? overrideQuery : (inp ? inp.value : '')).trim();
  if (!q) {
    box.innerHTML = '<p style="color:#b91c1c">Lütfen aranacak kelimeyi yazın.</p>';
    return;
  }

  var seq = ++sozlukAiSeq;
  var aiCard = document.getElementById('aiSozlukKart');
  if (!aiCard) {
    box.innerHTML = '<div id="aiSozlukKart" class="word" style="background:#FFF9E6;color:#0f172a;border:2px solid #6C5CE7">✨ AI sözlük hazırlanıyor (' + escHtml(aktifMod.toUpperCase()) + ')...</div>' + box.innerHTML;
  } else {
    aiCard.style.background = '#FFF9E6';
    aiCard.style.color = '#0f172a';
    aiCard.innerHTML = '✨ AI sözlük hazırlanıyor (' + escHtml(aktifMod.toUpperCase()) + ')...';
  }

  try {
    var resp = await fetch('/api/sozluk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: q, mode: aktifMod })
    });
    var data = await resp.json();
    if (seq !== sozlukAiSeq) return;

    aiCard = document.getElementById('aiSozlukKart') || box;
    if (!resp.ok) {
      aiCard.innerHTML = '<div style="color:#b91c1c">⚠️ ' + escHtml(data.error || 'AI sözlük yanıt veremedi.') + '</div>' +
        '<button type="button" class="btn" style="background:#0f172a;margin-top:8px" data-retry="' + escHtml(q) + '" onclick="sozlukteAiAra(this.getAttribute(\'data-retry\'))">🔄 Tekrar Dene</button>';
      return;
    }

    var notu = document.getElementById('yerelBulunamadiNotu');
    if (notu) notu.remove();

    aiCard.style.background = '#f8f7ff';
    aiCard.style.color = '#0f172a';
    aiCard.style.border = '2px solid #6C5CE7';
    var baslikSatiri = aktifMod === 'tr-eng'
      ? '<b style="font-size:18px;color:#166534">' + escHtml(data.tr || q) + '</b> → <b style="font-size:18px;color:#6C5CE7">' + escHtml(data.en) + '</b>'
      : '<b style="font-size:18px;color:#6C5CE7">' + escHtml(data.en) + '</b>';

    aiCard.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
      '<div>' + baslikSatiri + ' <small style="color:#64748b">(' + escHtml(data.partOfSpeech || '') + ')</small></div>' +
      '<button type="button" data-speak="' + escHtml(data.en) + '" onclick="sesliOku(this.getAttribute(\'data-speak\'))" style="border:0;background:#6C5CE7;color:#fff;padding:6px 12px;border-radius:8px;cursor:pointer">🔊 Dinle</button>' +
      '</div>' +
      '<div style="margin-top:4px;color:#166534;font-weight:bold">🇹🇷 ' + escHtml(data.tr) + '</div>' +
      '<div style="margin-top:4px;color:#0f172a">📘 <b>ENG-ENG:</b> ' + escHtml(data.enDef) + '</div>' +
      (data.synonyms ? '<div style="margin-top:4px;font-size:13px"><span class="es">Eş Anlam:</span> ' + escHtml(data.synonyms) + ' | <span class="zit">Zıt Anlam:</span> ' + escHtml(data.antonyms || '-') + '</div>' : '') +
      (data.exampleEn ? '<div style="margin-top:6px;background:#fff;color:#0f172a;padding:8px;border-radius:8px;font-size:13px"><i>"' + escHtml(data.exampleEn) + '"</i><br><small style="color:#475569">' + escHtml(data.exampleTr || '') + '</small></div>' : '');
  } catch (err) {
    if (seq !== sozlukAiSeq) return;
    var target = document.getElementById('aiSozlukKart') || box;
    target.innerHTML = '<div style="color:#b91c1c">⚠️ AI sözlük servisine ulaşılamadı.</div>' +
      '<button type="button" class="btn" style="background:#0f172a;margin-top:8px" data-retry="' + escHtml(q) + '" onclick="sozlukteAiAra(this.getAttribute(\'data-retry\'))">🔄 Tekrar Dene</button>';
  }
}

function tumunuOku() {
  if (!window.mevcutEsZit) return;
  sesliOku(window.mevcutEsZit.map(function (k) { return k[0]; }).join('. '));
}

function tumEsZitOku() {
  if (!window.mevcutEsZit) return;
  sesliOku(window.mevcutEsZit.map(function (k) { return k[0] + '. Synonym: ' + k[2] + '. Antonym: ' + k[3]; }).join('. '));
}

function esZitModuBaslat() {
  document.getElementById('esZitKart').style.display = 'block';
  esZitIndex = 0;
  esZitGoster();
}

function esZitGoster() {
  var a = window.mevcutEsZit || [];
  var k = a[esZitIndex];
  if (!k) return;
  document.getElementById('esZitKelime').innerText = k[0];
  document.getElementById('esZitTr').innerText = k[1];
  document.getElementById('esZitNo').innerText = (esZitIndex + 1) + '/' + a.length;
  document.getElementById('esZitCevap').style.display = 'none';
}

function esZitAc() {
  var k = window.mevcutEsZit[esZitIndex];
  var el = document.getElementById('esZitCevap');
  el.style.display = 'block';
  el.innerHTML = '<span class="es">ES: ' + escHtml(k[2]) + '</span><br><span class="zit">ZIT: ' + escHtml(k[3]) + '</span>' +
    (k[4] ? '<br><small><i>' + escHtml(k[4]) + '</i></small>' : '');
}

function esZitDinle() {
  var k = window.mevcutEsZit[esZitIndex];
  sesliOku(k[0] + '. Synonym: ' + k[2] + '. Antonym: ' + k[3]);
}

function esZitSonraki() {
  esZitIndex++;
  if (esZitIndex >= window.mevcutEsZit.length) esZitIndex = 0;
  esZitGoster();
}

function esZitBildim() {
  esZitBildimSay++;
  document.getElementById('esZitBildim').innerText = esZitBildimSay;
  puanEkle(10);
  if (typeof gunlukGorevArtir === 'function') gunlukGorevArtir('kelime', 1);
  esZitSonraki();
}

function esZitTestiBaslat() {
  var a = window.mevcutEsZit || [];
  var tumEsler = a.map(function (x) { return x[2]; });
  var tumZitlar = a.map(function (x) { return x[3]; });

  esZitTestListe = karistir(a).slice(0, 10).map(function (k, idx) {
    var esMi = idx % 2 === 0;
    var dogru = esMi ? k[2] : k[3];
    var havuz = [dogru, esMi ? k[3] : k[2]];
    var adaylar = karistir(tumEsler.concat(tumZitlar));
    for (var i = 0; i < adaylar.length && havuz.length < 4; i++) {
      if (adaylar[i] && havuz.indexOf(adaylar[i]) === -1) havuz.push(adaylar[i]);
    }
    var paket = hazirlaSecenekler(havuz, 0);
    return {
      kelime: k[0],
      tr: k[1],
      soru: '"' + k[0] + '" (' + k[1] + ') kelimesinin ' + (esMi ? 'ES ANLAMLISI (Synonym)' : 'ZIT ANLAMLISI (Antonym)') + ' hangisidir?',
      sec: paket.secenekler,
      dogruIdx: paket.dogruIdx,
      dogruTxt: dogru
    };
  });
  esZitTestIndex = 0;
  document.getElementById('esZitTestAlani').style.display = 'block';
  esZitTestSonraki();
}

function esZitTestSonraki() {
  var soruEl = document.getElementById('esZitTestSoru');
  var secEl = document.getElementById('esZitTestSecenek');
  var sonucEl = document.getElementById('esZitTestSonuc');
  sonucEl.innerText = '';

  if (esZitTestIndex >= esZitTestListe.length) {
    soruEl.innerText = 'ES + ZIT Testi bitti!';
    secEl.innerHTML = '';
    return;
  }

  esZitTestSoru = esZitTestListe[esZitTestIndex];
  esZitTestCevaplandi = false;
  soruEl.innerText = 'Soru ' + (esZitTestIndex + 1) + '/' + esZitTestListe.length + ' — ' + esZitTestSoru.soru;
  secEl.innerHTML = esZitTestSoru.sec.map(function (s, idx) {
    return '<button class="btn" type="button" onclick="esZitTestCevap(' + idx + ')">' + HARFLER[idx] + ') ' + escHtml(s) + '</button>';
  }).join('');
  esZitTestIndex++;
}

function esZitTestCevap(idx) {
  if (esZitTestCevaplandi || !esZitTestSoru) return;
  esZitTestCevaplandi = true;

  var butonlar = document.querySelectorAll('#esZitTestSecenek button');
  butonlar.forEach(function (b, i) {
    b.disabled = true;
    if (i === esZitTestSoru.dogruIdx) b.style.background = '#00C9A7';
    else if (i === idx) b.style.background = '#FF4757';
  });

  var sonucEl = document.getElementById('esZitTestSonuc');
  if (idx === esZitTestSoru.dogruIdx) {
    sonucEl.style.color = '#166534';
    sonucEl.innerText = 'Dogru! +10 puan.';
    puanEkle(10);
  } else {
    sonucEl.style.color = '#b91c1c';
    sonucEl.innerText = 'Yanlis. Dogrusu: ' + esZitTestSoru.dogruTxt + ' (Akilli Tekrara eklendi!)';
    bilemediklerimeEkle({
      kelime: esZitTestSoru.kelime + ' -> ' + esZitTestSoru.dogruTxt,
      soru: esZitTestSoru.soru,
      dogru: esZitTestSoru.dogruTxt,
      secenekler: esZitTestSoru.sec,
      aciklama: esZitTestSoru.kelime + ' (' + esZitTestSoru.tr + ')',
      kaynak: 'ES+ZIT'
    });
  }
}

// ---- Page 3: Detailed Tenses & Grammar ----
function gramerSeviyeDegistir(s) {
  seviye = s;
  document.getElementById('seviyeAd').innerText = s;
  seciliGramerIdx = 0;
  gramerAlistirmaDurum = {};
  gramerGoster();
}

function gramerKonuSec(idx) {
  seciliGramerIdx = idx;
  gramerAlistirmaDurum = {};
  gramerGoster();
}

function gramerGoster() {
  var konular = window.GRAMER_KONULARI[seviye] || window.GRAMER_KONULARI.A1;
  if (seciliGramerIdx >= konular.length) seciliGramerIdx = 0;
  var k = konular[seciliGramerIdx];

  var seviyeButonlari = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(function (lv) {
    var aktif = lv === seviye ? 'background:#6C5CE7;color:#fff' : 'background:#fff;color:#333;border:1px solid #ddd';
    return '<button type="button" onclick="gramerSeviyeDegistir(\'' + lv + '\')" style="padding:7px 12px;border-radius:10px;border:0;font-weight:bold;cursor:pointer;' + aktif + '">' + lv + '</button>';
  }).join(' ');

  var konuSekmeleri = konular.map(function (item, i) {
    var aktif = i === seciliGramerIdx ? 'background:#00C9A7;color:#fff' : 'background:#eee;color:#333';
    return '<button type="button" onclick="gramerKonuSec(' + i + ')" style="padding:8px 12px;border-radius:10px;border:0;font-weight:bold;cursor:pointer;margin:4px 4px 0 0;' + aktif + '">' + escHtml(item.baslik) + '</button>';
  }).join('');

  var alistirmaHtml = (k.alistirma || []).map(function (al, qIdx) {
    var key = k.id + '_' + qIdx;
    if (!gramerAlistirmaDurum[key]) {
      var paket = hazirlaSecenekler(al.sec, al.dogru);
      gramerAlistirmaDurum[key] = { secenekler: paket.secenekler, dogruIdx: paket.dogruIdx, cevaplandi: false, secilen: -1 };
    }
    var st = gramerAlistirmaDurum[key];
    return '<div class="box" style="background:#fff;border:1px solid #ddd;margin-top:10px">' +
      '<p style="font-weight:bold;margin:0 0 8px">' + (qIdx + 1) + '. ' + escHtml(al.soru) + '</p>' +
      st.secenekler.map(function (secTxt, sIdx) {
        var stil = '';
        if (st.cevaplandi) {
          if (sIdx === st.dogruIdx) stil = 'background:#00C9A7;';
          else if (sIdx === st.secilen) stil = 'background:#FF4757;';
        }
        return '<button class="btn" type="button" ' + (st.cevaplandi ? 'disabled' : '') + ' style="' + stil + '" onclick="gramerAlistirmaCevap(\'' + escHtml(key) + '\',' + qIdx + ',' + sIdx + ')">' + HARFLER[sIdx] + ') ' + escHtml(secTxt) + '</button>';
      }).join('') +
      '<p id="gramerAlSonuc_' + qIdx + '" style="font-weight:bold;margin:8px 0 0">' +
      (st.cevaplandi ? (st.secilen === st.dogruIdx ? '✅ Dogru! ' : '❌ Yanlis. ') + escHtml(al.aciklama) : '') +
      '</p></div>';
  }).join('');

  var html = '<div style="margin-bottom:10px"><b>Seviye:</b> ' + seviyeButonlari + '</div>' +
    '<div style="margin-bottom:12px">' + konuSekmeleri + '</div>' +
    '<h3 style="margin:6px 0;color:#6C5CE7">' + escHtml(k.baslik) + '</h3>' +
    '<p>' + escHtml(k.ozet) + '</p>' +
    (k.zamanCizgisi ? '<div class="box" style="background:#0f172a;color:#38bdf8;font-family:monospace;font-size:13px;overflow-x:auto"><b>🕒 Zaman Çizgisi:</b><br>' + escHtml(k.zamanCizgisi) + '</div>' : '') +
    (k.inceFark ? '<div class="box" style="background:#FFF9E6;border-left:4px solid #FFA502"><b>💡 YDS & İnce Fark Notu:</b> ' + escHtml(k.inceFark) + '</div>' : '') +
    '<div class="box" style="background:#fff;border-left:4px solid #6C5CE7"><b>1. Ne Zaman Kullanılır?</b><ul>' +
    k.neZaman.map(function (n) { return '<li>' + escHtml(n) + '</li>'; }).join('') + '</ul></div>' +
    '<div class="box" style="background:#fff;border-left:4px solid #00C9A7"><b>2. Cümle Formülü</b>' +
    '<p style="margin:6px 0"><b>(+) Olumlu:</b> ' + escHtml(k.formul.olumlu) + '</p>' +
    '<p style="margin:6px 0"><b>(-) Olumsuz:</b> ' + escHtml(k.formul.olumsuz) + '</p>' +
    '<p style="margin:6px 0"><b>(?) Soru:</b> ' + escHtml(k.formul.soru) + '</p>' +
    '<p style="margin:6px 0"><b>⏱️ Zaman İfadeleri / İpuçları:</b> ' + escHtml(k.zamanIfadeleri) + '</p></div>' +
    '<div class="box" style="background:#fff;border-left:4px solid #FFA502"><b>3. Örnek Cümleler (Dinlemek için dokun)</b>' +
    k.ornekler.map(function (o, idx) {
      return '<div class="word" onclick="sesliOku(window.mevcutGramerOrnekler[' + idx + '])">🔊 <b>' + escHtml(o[0]) + '</b><br><small>' + escHtml(o[1]) + '</small></div>';
    }).join('') + '</div>' +
    '<div class="box" style="background:#FFF0F0;border-left:4px solid #FF4757"><b>4. Sık Yapılan Hatalar</b><ul>' +
    k.yayginHatalar.map(function (h) { return '<li>' + escHtml(h) + '</li>'; }).join('') + '</ul></div>' +
    '<div class="box" style="background:#E8FFF5;border:2px solid #00C9A7"><b>5. Konu Mini Alıştırması (3 Soru)</b>' + alistirmaHtml + '</div>';

  document.getElementById('gramerKutu').innerHTML = html;
  window.mevcutGramerOrnekler = k.ornekler.map(function (o) { return o[0]; });
  window.mevcutGramer = k.baslik + '. ' + k.ornekler.map(function (o) { return o[0]; }).join(' ');
}

function gramerAlistirmaCevap(key, qIdx, secIdx) {
  var konular = window.GRAMER_KONULARI[seviye] || window.GRAMER_KONULARI.A1;
  var k = konular[seciliGramerIdx];
  var al = k.alistirma[qIdx];
  var st = gramerAlistirmaDurum[key];
  if (!st || st.cevaplandi) return;

  st.cevaplandi = true;
  st.secilen = secIdx;
  if (secIdx === st.dogruIdx) {
    puanEkle(10);
  } else {
    bilemediklerimeEkle({
      kelime: k.baslik + ' (' + al.sec[al.dogru] + ')',
      soru: al.soru,
      dogru: st.secenekler[st.dogruIdx],
      secenekler: st.secenekler,
      aciklama: al.aciklama,
      kaynak: 'Zamanlar'
    });
  }
  gramerGoster();
}

function zamanAnlatDinle() {
  sesliOku(window.mevcutGramer);
}

// ---- Irregular Verbs Trainer & 5-Question Quiz (inside Page 3) ----
var duzensizQuizListe = [];
var duzensizQuizIdx = 0;
var duzensizQuizDogru = 0;
var duzensizQuizSoru = null;
var duzensizQuizCevaplandi = false;

function duzensizFiilleriGoster() {
  var kutu = document.getElementById('duzensizFiilKutu');
  if (!kutu) return;
  var liste = window.DUZENSIZ_FIILLER || [];
  kutu.innerHTML =
    '<h3 style="margin-top:0">🔄 Düzensiz Fiiller (Irregular Verbs — V1 / V2 / V3)</h3>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">' +
    '<input id="duzensizAraInput" placeholder="Fiil ara (örn: go, wrote, gitmek)..." style="flex:1;margin:0" oninput="duzensizFiilAra()">' +
    '<button class="btn g" type="button" style="width:auto;margin:0;white-space:nowrap" onclick="duzensizFiilQuizBaslat()">⚡ 5 Soruluk Quiz Başlat</button>' +
    '</div>' +
    '<div id="duzensizQuizAlan" style="display:none;background:#fff;border:2px solid #00C9A7;border-radius:12px;padding:12px;margin-bottom:10px">' +
    '<p id="duzensizQuizSoru" style="font-weight:bold;margin:0 0 8px"></p>' +
    '<div id="duzensizQuizSec"></div>' +
    '<p id="duzensizQuizSonuc" style="font-weight:bold;margin:8px 0 0"></p>' +
    '<button class="btn" type="button" onclick="duzensizFiilQuizSonraki()">Sonraki Fiil</button>' +
    '</div>' +
    '<div id="duzensizTabloAlan" style="max-height:280px;overflow-y:auto">' + duzensizTabloHtml(liste.slice(0, 20)) + '</div>';
}

function duzensizTabloHtml(arr) {
  if (!arr.length) return '<p>Aradığın fiil bulunamadı.</p>';
  return arr.map(function (v) {
    var speak = v[0].split('(')[0].trim() + ', ' + v[1].split('/')[0].trim() + ', ' + v[2].split('/')[0].trim();
    return '<div class="word" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:4px 0">' +
      '<div><b>' + escHtml(v[0]) + '</b> → <b>' + escHtml(v[1]) + '</b> → <b>' + escHtml(v[2]) + '</b><br><small style="color:#475569">' + escHtml(v[3]) + '</small></div>' +
      '<button type="button" data-speak="' + escHtml(speak) + '" onclick="sesliOku(this.getAttribute(\'data-speak\'))" style="border:0;background:#6C5CE7;color:#fff;padding:6px 10px;border-radius:8px;cursor:pointer">🔊 Dinle</button>' +
      '</div>';
  }).join('');
}

function duzensizFiilAra() {
  var inp = document.getElementById('duzensizAraInput');
  var tablo = document.getElementById('duzensizTabloAlan');
  if (!inp || !tablo) return;
  var q = (inp.value || '').trim().toLowerCase();
  var liste = window.DUZENSIZ_FIILLER || [];
  var filtered = !q ? liste.slice(0, 20) : liste.filter(function (v) {
    return v.some(function (cell) { return cell.toLowerCase().indexOf(q) !== -1; });
  }).slice(0, 25);
  tablo.innerHTML = duzensizTabloHtml(filtered);
}

function duzensizFiilQuizBaslat() {
  var liste = window.DUZENSIZ_FIILLER || [];
  if (liste.length < 6) return;
  duzensizQuizListe = karistir(liste).slice(0, 5).map(function (v, idx) {
    var v3Mu = idx % 2 === 1;
    var dogru = v3Mu ? v[2] : v[1];
    var havuz = [dogru];
    var aday = karistir(liste);
    for (var i = 0; i < aday.length && havuz.length < 4; i++) {
      var cand = v3Mu ? aday[i][2] : aday[i][1];
      if (cand && havuz.indexOf(cand) === -1) havuz.push(cand);
    }
    var paket = hazirlaSecenekler(havuz, 0);
    return {
      v1: v[0],
      tr: v[3],
      soru: '"' + v[0] + '" (' + v[3] + ') fiilinin ' + (v3Mu ? '3. hali (V3 - Past Participle)' : '2. hali (V2 - Past Simple)') + ' hangisidir?',
      sec: paket.secenekler,
      dogruIdx: paket.dogruIdx,
      dogruTxt: dogru
    };
  });
  duzensizQuizIdx = 0;
  duzensizQuizDogru = 0;
  var alan = document.getElementById('duzensizQuizAlan');
  if (alan) alan.style.display = 'block';
  duzensizFiilQuizSonraki();
}

function duzensizFiilQuizSonraki() {
  var soruEl = document.getElementById('duzensizQuizSoru');
  var secEl = document.getElementById('duzensizQuizSec');
  var sonucEl = document.getElementById('duzensizQuizSonuc');
  if (!soruEl || !secEl || !sonucEl) return;
  sonucEl.innerText = '';

  if (duzensizQuizIdx >= duzensizQuizListe.length) {
    soruEl.innerText = 'Düzensiz Fiiller Quizi Bitti! Doğrun: ' + duzensizQuizDogru + '/5';
    secEl.innerHTML = '';
    return;
  }

  duzensizQuizSoru = duzensizQuizListe[duzensizQuizIdx];
  duzensizQuizCevaplandi = false;
  soruEl.innerText = 'Fiil ' + (duzensizQuizIdx + 1) + '/5 — ' + duzensizQuizSoru.soru;
  secEl.innerHTML = duzensizQuizSoru.sec.map(function (s, idx) {
    return '<button class="btn" type="button" onclick="duzensizFiilQuizCevap(' + idx + ')">' + HARFLER[idx] + ') ' + escHtml(s) + '</button>';
  }).join('');
  duzensizQuizIdx++;
}

function duzensizFiilQuizCevap(idx) {
  if (duzensizQuizCevaplandi || !duzensizQuizSoru) return;
  duzensizQuizCevaplandi = true;

  var butonlar = document.querySelectorAll('#duzensizQuizSec button');
  butonlar.forEach(function (b, i) {
    b.disabled = true;
    if (i === duzensizQuizSoru.dogruIdx) b.style.background = '#00C9A7';
    else if (i === idx) b.style.background = '#FF4757';
  });

  var sonucEl = document.getElementById('duzensizQuizSonuc');
  if (idx === duzensizQuizSoru.dogruIdx) {
    duzensizQuizDogru++;
    sonucEl.style.color = '#166534';
    sonucEl.innerText = '✅ Doğru! +10 puan.';
    puanEkle(10);
  } else {
    sonucEl.style.color = '#b91c1c';
    sonucEl.innerText = '❌ Yanlış. Doğrusu: ' + duzensizQuizSoru.dogruTxt + ' (Akıllı Tekrara eklendi!)';
    bilemediklerimeEkle({
      kelime: duzensizQuizSoru.v1 + ' -> ' + duzensizQuizSoru.dogruTxt,
      soru: duzensizQuizSoru.soru,
      dogru: duzensizQuizSoru.dogruTxt,
      secenekler: duzensizQuizSoru.sec,
      aciklama: duzensizQuizSoru.v1 + ' (' + duzensizQuizSoru.tr + ')',
      kaynak: 'Düzensiz Fiiller'
    });
  }
}

// ---- Page 4: AI Emma + Real Microphone (MediaRecorder + Gemini Transcribe + SpeechRecognition fallback) ----
function emmaHafizaKaydet() {
  try { localStorage.setItem('mrt_emma_hafiza', JSON.stringify(emmaHafiza)); } catch (e) {}
  try { localStorage.setItem('mrt_emma_gecmis', JSON.stringify(emmaGecmis.slice(-24))); } catch (e) {}
  var el = document.getElementById('emmaHafiza');
  if (el) {
    el.innerText = emmaHafiza.isim ? ('Ogrenci: ' + emmaHafiza.isim + ' | Seviye: ' + seviye) : ('Seviye: ' + seviye + ' | Henuz tanismadik');
  }
}

function emmaMesajElemaniOlustur(m) {
  var d = document.createElement('div');
  d.className = 'msg ' + (m.kim === 'Emma' ? 'emma' : 'ben');

  var title = document.createElement('b');
  title.textContent = m.kim + ': ';
  d.appendChild(title);

  var bodySpan = document.createElement('span');
  bodySpan.textContent = m.ing || '';
  d.appendChild(bodySpan);

  if (m.tr) {
    d.appendChild(document.createElement('br'));
    var trEl = document.createElement('small');
    trEl.style.color = '#475569';
    trEl.textContent = '🇹🇷 ' + m.tr;
    d.appendChild(trEl);
  }
  if (m.correction) {
    d.appendChild(document.createElement('br'));
    var corEl = document.createElement('small');
    corEl.style.color = '#0f766e';
    corEl.style.fontWeight = 'bold';
    corEl.textContent = '✏️ Daha dogal ifade: ' + m.correction;
    d.appendChild(corEl);
  }
  if (m.tipTr) {
    d.appendChild(document.createElement('br'));
    var tipEl = document.createElement('small');
    tipEl.style.color = '#6C5CE7';
    tipEl.textContent = '💡 ' + m.tipTr;
    d.appendChild(tipEl);
  }
  return d;
}

function emmaGecmisCiz() {
  var c = document.getElementById('emmaChat');
  if (!c) return;
  c.innerHTML = '';
  if (!emmaGecmis.length) {
    c.appendChild(emmaMesajElemaniOlustur({
      kim: 'Emma',
      ing: 'Hello! I am Emma, your AI English tutor. How is your day going, and what would you like to practice today?',
      tr: 'Merhaba! Ben yapay zeka destekli Ingilizce ogretmenin Emma. Gunun nasil gidiyor ve bugun ne pratik yapmak istersin?'
    }));
  } else {
    emmaGecmis.forEach(function (m) {
      c.appendChild(emmaMesajElemaniOlustur(m));
    });
  }
  c.scrollTop = c.scrollHeight;
  emmaHafizaKaydet();
}

function emmaEkle(kim, ing, tr, correction, tipTr) {
  var item = { kim: kim, ing: ing, tr: tr || '', correction: correction || '', tipTr: tipTr || '' };
  emmaGecmis.push(item);
  var c = document.getElementById('emmaChat');
  if (c) {
    if (emmaGecmis.length === 1) c.innerHTML = '';
    c.appendChild(emmaMesajElemaniOlustur(item));
    c.scrollTop = c.scrollHeight;
  }
  if (kim === 'Emma') {
    sonEmmaCumlesi = ing;
    sonEmmaTr = tr || '';
    var sc = document.getElementById('sonCumleGosterge');
    if (sc) sc.innerText = ing;
  }
  emmaHafizaKaydet();
}

function emmaHafizayiSifirla() {
  emmaHafiza = { isim: '', sevdigi: '', duygu: '', sayac: 0 };
  emmaGecmis = [];
  emmaHafizaKaydet();
  emmaGecmisCiz();
  emmaSesleOku('Hello again! Let us start a fresh conversation. What is your name?');
}

function emmaSesleOku(t, slowOverride) {
  sonEmmaCumlesi = t;
  var el = document.getElementById('sonCumleGosterge');
  if (el) el.innerText = t;
  sesliOku(t, slowOverride);
}

function emmaYavas() {
  konusmaHizi = konusmaHizi <= 0.7 ? 1.0 : 0.65;
  var hg = document.getElementById('hizGosterge');
  if (hg) hg.innerText = konusmaHizi <= 0.7 ? 'Yavas' : 'Normal';
  emmaSesleOku(sonEmmaCumlesi, konusmaHizi <= 0.7);
}

function emmaTekrar() {
  emmaSesleOku(sonEmmaCumlesi);
}

function emmaTurkce() {
  emmaEkle('Emma', 'Turkish meaning:', sonEmmaTr || 'Henuz bir cumle yok.');
}

function emmaHazirCevap(t) {
  document.getElementById('emmaInput').value = t;
  emmaGonder();
}

async function emmaBaslat() {
  var promptText = emmaHafiza.isim
    ? ('Greet ' + emmaHafiza.isim + ' warmly, adapt to ' + seviye + ' level, and ask an engaging question to start today’s English practice.')
    : ('Introduce yourself briefly as Emma, adapt to ' + seviye + ' level, ask my name and suggest an interesting topic to talk about.');
  await emmaApiCagir(promptText, true);
}

async function emmaYeniKonu() {
  await emmaApiCagir('Please suggest a brand new, interesting real-life conversation topic or roleplay scenario suitable for CEFR ' + seviye + ' and ask me the first question.', true);
}

async function emmaGonder() {
  var inp = document.getElementById('emmaInput');
  var txt = (inp.value || '').trim();
  if (!txt) return;
  inp.value = '';
  emmaEkle('Sen', txt, '');
  if (typeof gunlukGorevArtir === 'function') gunlukGorevArtir('pratik', 1);
  await emmaApiCagir(txt, false);
}

async function emmaApiCagir(userMessage, isSystemTrigger) {
  var statusEl = document.getElementById('emmaDinliyor');
  if (statusEl) statusEl.innerText = '✨ Emma dusunuyor...';

  var historyPayload = emmaGecmis
    .slice(-14)
    .filter(function (m) { return !(isSystemTrigger && m.ing === userMessage); })
    .map(function (m) {
      return { role: m.kim === 'Emma' ? 'model' : 'user', text: m.ing };
    });

  try {
    var resp = await fetch('/api/emma', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: userMessage,
        history: historyPayload,
        level: seviye,
        mode: aktifMod,
        userName: emmaHafiza.isim || ''
      })
    });
    var data = await resp.json();
    if (!resp.ok) {
      if (statusEl) statusEl.innerText = '⚠️ ' + (data.error || 'AI baglanti hatasi');
      return;
    }

    if (data.detectedName) {
      emmaHafiza.isim = data.detectedName;
    }
    emmaEkle('Emma', data.replyEn, data.replyTr, data.correction, data.tipTr);
    emmaSesleOku(data.replyEn);
    puanEkle(5);
    if (statusEl) statusEl.innerText = '';
  } catch (err) {
    if (statusEl) statusEl.innerText = '⚠️ Sunucuya ulasilamadi. Lutfen tekrar deneyin.';
  }
}

// ---- Universal Microphone Toggle + Recorder (Gemini Transcribe + SpeechRecognition fallback) ----
var aktifKayit = null; // { recorder, stream, chunks, mode, timer }

function mikrofonButonlariniGuncelle() {
  var emmaToggle = document.getElementById('mikDurumBtn');
  var telToggle = document.getElementById('telMikDurumBtn');
  var emmaSpeak = document.getElementById('emmaMikBtn');
  var telSpeak = document.getElementById('telKonusBtn');
  var durum = document.getElementById('emmaMikDurum');

  if (emmaToggle) {
    emmaToggle.innerText = mikrofonAcik ? '🎙️ Mikrofon: AÇIK (Bas Kapat)' : '🔇 Mikrofon: KAPALI (Bas Aç)';
    emmaToggle.style.background = mikrofonAcik ? '#00C9A7' : '#64748b';
  }
  if (telToggle) {
    telToggle.innerText = mikrofonAcik ? '🎙️ Mikrofon: AÇIK' : '🔇 Mikrofon: KAPALI';
    telToggle.style.background = mikrofonAcik ? '#00C9A7' : '#64748b';
  }
  if (emmaSpeak && (!aktifKayit || aktifKayit.mode !== 'emma')) {
    emmaSpeak.innerText = mikrofonAcik ? '🎤 Bas ve Konuş' : '🔇 Mikrofon Kapalı';
    emmaSpeak.style.opacity = mikrofonAcik ? '1' : '0.6';
  }
  if (telSpeak && (!aktifKayit || aktifKayit.mode !== 'tel')) {
    telSpeak.innerText = mikrofonAcik ? '🎤 Sen Söyle' : '🔇 Mikrofon Kapalı';
    telSpeak.style.opacity = mikrofonAcik ? '1' : '0.6';
  }
  if (durum) {
    durum.innerText = mikrofonAcik
      ? 'Mikrofon kullanıma hazır — İstediğin zaman açıp kapatabilirsin.'
      : 'Mikrofon kapalı — Açmak için "Mikrofon: KAPALI (Bas Aç)" tuşuna bas.';
    durum.style.color = mikrofonAcik ? '#0f766e' : '#b91c1c';
  }
}

function mikrofonAcKapa() {
  mikrofonAcik = !mikrofonAcik;
  try { localStorage.setItem('mrt_mikrofon', mikrofonAcik ? 'acik' : 'kapali'); } catch (e) {}

  if (!mikrofonAcik) {
    // Immediately cancel any active recording and release microphone hardware stream
    if (aktifKayit) {
      if (aktifKayit.timer) clearTimeout(aktifKayit.timer);
      aktifKayit.cancelled = true;
      try {
        if (aktifKayit.recorder && aktifKayit.recorder.state !== 'inactive') {
          aktifKayit.recorder.stop();
        }
      } catch (e) {}
      try {
        if (aktifKayit.stream) {
          aktifKayit.stream.getTracks().forEach(function (t) { t.stop(); });
        }
      } catch (e) {}
      aktifKayit = null;
    }
    if (aktifSpeechRecognition) {
      try { aktifSpeechRecognition.abort(); } catch (e) {}
      aktifSpeechRecognition = null;
    }
    var ed = document.getElementById('emmaDinliyor');
    if (ed) ed.innerText = '🔇 Mikrofon kapatıldı.';
    var td = document.getElementById('telDuyulan');
    if (td) td.innerText = '🔇 Mikrofon kapatıldı.';
  } else {
    var ed2 = document.getElementById('emmaDinliyor');
    if (ed2) ed2.innerText = '';
    var td2 = document.getElementById('telDuyulan');
    if (td2) td2.innerText = '';
  }

  mikrofonButonlariniGuncelle();
}

function blobToBase64(blob) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onloadend = function () {
      var res = String(reader.result || '');
      var idx = res.indexOf(',');
      resolve(idx !== -1 ? res.slice(idx + 1) : res);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function sesKaydiBaslatVeyaDurdur(targetMode, statusElId, btnElId, onText) {
  var statusEl = document.getElementById(statusElId);
  var btnEl = document.getElementById(btnElId);

  if (!mikrofonAcik) {
    if (statusEl) statusEl.innerText = '🔇 Mikrofon şu an kapalı. Konuşmak için önce "Mikrofon: KAPALI (Bas Aç)" tuşuna bas.';
    mikrofonButonlariniGuncelle();
    return;
  }

  // Stop existing recording if active
  if (aktifKayit && aktifKayit.mode === targetMode) {
    if (aktifKayit.timer) clearTimeout(aktifKayit.timer);
    if (aktifKayit.recorder && aktifKayit.recorder.state !== 'inactive') {
      aktifKayit.recorder.stop();
    }
    return;
  }

  // Prefer MediaRecorder -> /api/transcribe (works reliably in Chrome/Safari/Firefox/iframes!)
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined') {
    try {
      sesDurdur();
      if (statusEl) statusEl.innerText = '🔴 Mikrofon açılıyor...';
      var stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mikrofonAcik) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        return;
      }
      var mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' :
                     (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
      var recorder = mimeType ? new MediaRecorder(stream, { mimeType: mimeType }) : new MediaRecorder(stream);
      var chunks = [];
      var kayitRef = { recorder: recorder, stream: stream, chunks: chunks, mode: targetMode, timer: null, cancelled: false };

      recorder.ondataavailable = function (e) {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = async function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        if (aktifKayit === kayitRef) aktifKayit = null;
        mikrofonButonlariniGuncelle();

        if (kayitRef.cancelled || !mikrofonAcik) return;

        var blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        if (blob.size < 400) {
          if (statusEl) statusEl.innerText = 'Ses çok kısa veya algılanamadı. Tekrar deneyin.';
          return;
        }
        if (statusEl) statusEl.innerText = '⏳ Ses yazıya çevriliyor...';
        try {
          var b64 = await blobToBase64(blob);
          var resp = await fetch('/api/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ audioBase64: b64, mimeType: blob.type || 'audio/webm' })
          });
          var data = await resp.json();
          if (!resp.ok) {
            if (statusEl) statusEl.innerText = '⚠️ ' + (data.error || 'Ses çözülemedi.');
            return;
          }
          var txt = (data.text || '').trim();
          if (!txt) {
            if (statusEl) statusEl.innerText = 'Ses anlaşılamadı. Lütfen biraz daha yüksek sesle tekrar deneyin.';
            return;
          }
          if (statusEl) statusEl.innerText = '';
          onText(txt);
        } catch (err) {
          if (statusEl) statusEl.innerText = '⚠️ Ses gönderilirken hata oluştu.';
        }
      };

      aktifKayit = kayitRef;
      recorder.start();
      if (btnEl) btnEl.innerText = '⏹️ Kaydı Durdur ve Gönder';
      if (statusEl) statusEl.innerText = '🔴 Dinliyorum... İngilizce konuşun, bitince "Durdur"a basın.';

      // Safety auto-stop after 12 seconds (5.5s for single-word pronunciation)
      kayitRef.timer = setTimeout(function () {
        if (aktifKayit === kayitRef && recorder.state !== 'inactive') {
          recorder.stop();
        }
      }, targetMode === 'tel' ? 5500 : 12000);
      return;
    } catch (micErr) {
      if (statusEl) {
        statusEl.innerText = '⚠️ Mikrofon izni verilmedi veya cihazda mikrofon bulunamadı (' + (micErr.message || micErr.name) + ').';
      }
      return;
    }
  }

  // Fallback to Web Speech API
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    if (statusEl) statusEl.innerText = '⚠️ Tarayıcınız mikrofon kaydını desteklemiyor. Yazarak sohbet edebilirsiniz.';
    return;
  }
  var r = new SR();
  aktifSpeechRecognition = r;
  r.lang = 'en-US';
  r.interimResults = false;
  if (statusEl) statusEl.innerText = '🔴 Dinliyorum...';
  r.onresult = function (e) {
    aktifSpeechRecognition = null;
    if (statusEl) statusEl.innerText = '';
    if (mikrofonAcik) onText(e.results[0][0].transcript);
  };
  r.onerror = function (e) {
    aktifSpeechRecognition = null;
    if (statusEl) statusEl.innerText = '⚠️ Mikrofon hatası: ' + (e.error || 'bilinmeyen');
  };
  r.onend = function () {
    aktifSpeechRecognition = null;
  };
  r.start();
}

function emmaMikrofon() {
  sesKaydiBaslatVeyaDurdur('emma', 'emmaDinliyor', 'emmaMikBtn', function (transcript) {
    document.getElementById('emmaInput').value = transcript;
    emmaGonder();
  });
}

// ---- Page 5: 10 Distinct Practice Tests per Level (A1-C2 = 600 Unique Questions) ----
function testSetleriniAl(lvl) {
  var setler = (window.SEVIYE_TEST_SETLERI && window.SEVIYE_TEST_SETLERI[lvl]) ||
    (window.SEVIYE_TEST_SETLERI && window.SEVIYE_TEST_SETLERI.A1);
  if (Array.isArray(setler) && setler.length > 0) return setler;
  var fallback = (window.SEVIYE_TESTLERI && (window.SEVIYE_TESTLERI[lvl] || window.SEVIYE_TESTLERI.A1)) || [];
  return fallback.length ? [fallback] : [[]];
}

function testSeviyeDurumAl(lvl) {
  var setSay = testSetleriniAl(lvl).length || 1;
  if (!testDurum[lvl] || typeof testDurum[lvl] !== 'object') {
    testDurum[lvl] = { aktif: 0, tamamlanan: [] };
  }
  var d = testDurum[lvl];
  if (typeof d.aktif !== 'number' || d.aktif < 0 || d.aktif >= setSay) d.aktif = 0;
  if (!Array.isArray(d.tamamlanan)) d.tamamlanan = [];
  return d;
}

function testDurumKaydet() {
  try { localStorage.setItem('mrt_test_durum', JSON.stringify(testDurum)); } catch (e) {}
}

function siradakiTestIndexiniBul(lvl) {
  var setSay = testSetleriniAl(lvl).length || 1;
  var d = testSeviyeDurumAl(lvl);
  for (var step = 1; step <= setSay; step++) {
    var cand = (d.aktif + step) % setSay;
    if (d.tamamlanan.indexOf(cand) === -1) return cand;
  }
  return (d.aktif + 1) % setSay;
}

function testSeciciCiz() {
  var setler = testSetleriniAl(seviye);
  var d = testSeviyeDurumAl(seviye);
  var bilgiEl = document.getElementById('testSetBilgi');
  if (bilgiEl) {
    bilgiEl.innerText = seviye + ' • Test ' + (d.aktif + 1) + ' / ' + setler.length +
      ' (Tamamlanan: ' + d.tamamlanan.length + '/' + setler.length + ')';
  }
  var kutu = document.getElementById('testSecici');
  if (kutu) {
    kutu.innerHTML = setler.map(function (_, i) {
      var aktifMi = i === d.aktif;
      var bittiMi = d.tamamlanan.indexOf(i) !== -1;
      var stil = aktifMi
        ? 'background:#6C5CE7;color:#fff;border:2px solid #4c1d95;'
        : (bittiMi
          ? 'background:#dcfce7;color:#166534;border:2px solid #00C9A7;'
          : 'background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;');
      return '<button type="button" onclick="testSec(' + i + ')" style="' + stil +
        'padding:8px 4px;border-radius:10px;font-weight:bold;font-size:12px;cursor:pointer;margin:0">' +
        (bittiMi ? '✅ ' : '') + 'Test ' + (i + 1) + '</button>';
    }).join('');
  }
  var yeniBtn = document.getElementById('yeniTestBtn');
  if (yeniBtn) {
    var sonrakiNo = siradakiTestIndexiniBul(seviye) + 1;
    yeniBtn.innerText = 'Sonraki Farkli Testi Ac (Test ' + sonrakiNo + ')';
  }
}

function testSec(no) {
  yeniKarisikTest(no);
}

function testYukleMevcut() {
  var d = testSeviyeDurumAl(seviye);
  yeniKarisikTest(d.aktif);
}

function yeniKarisikTest(secilenIdx) {
  var setler = testSetleriniAl(seviye);
  var d = testSeviyeDurumAl(seviye);
  var hedefIdx = (typeof secilenIdx === 'number' && secilenIdx >= 0 && secilenIdx < setler.length)
    ? secilenIdx
    : siradakiTestIndexiniBul(seviye);

  d.aktif = hedefIdx;
  testDurumKaydet();
  testSeciciCiz();

  var seciliSet = (setler[hedefIdx] || []).slice();
  testListesi = karistir(seciliSet).map(function (q) {
    var paket = hazirlaSecenekler(q[1], q[2]);
    return {
      soru: q[0],
      sec: paket.secenekler,
      dogruIdx: paket.dogruIdx,
      dogruTxt: q[1][q[2]],
      aciklama: q[3] || '',
      tekrarKey: q[4] || q[0],
      tekrarTr: q[5] || q[1][q[2]]
    };
  });

  testIndex = 0;
  dogru = 0;
  document.getElementById('dogruSay').innerText = '0';
  sonrakiSoru();
}

function sonrakiSoru() {
  var soruEl = document.getElementById('soru');
  var secEl = document.getElementById('secenekler');
  var sonucEl = document.getElementById('sonuc');
  sonucEl.innerText = '';

  var setSay = testSetleriniAl(seviye).length || 1;
  var d = testSeviyeDurumAl(seviye);

  if (testIndex >= testListesi.length) {
    var not = testListesi.length ? Math.min(100, Math.round((dogru / testListesi.length) * 100)) : 0;
    if (d.tamamlanan.indexOf(d.aktif) === -1) {
      d.tamamlanan.push(d.aktif);
      testDurumKaydet();
    }
    testSeciciCiz();
    soruEl.innerText = 'Test ' + (d.aktif + 1) + '/' + setSay + ' bitti! Dogrun: ' + dogru + '/' + testListesi.length + ' (Puan: ' + not + '/100)';
    secEl.innerHTML = '';
    return;
  }

  mevcutSoru = testListesi[testIndex];
  testCevaplandi = false;
  document.getElementById('soruNo').innerText = (testIndex + 1) + '/' + testListesi.length;
  soruEl.innerText = '[' + seviye + ' • Test ' + (d.aktif + 1) + '] ' + mevcutSoru.soru;
  secEl.innerHTML = mevcutSoru.sec.map(function (o, i) {
    return '<button class="btn" type="button" onclick="cevapKontrol(' + i + ')">' + HARFLER[i] + ') ' + escHtml(o) + '</button>';
  }).join('');
  testIndex++;
}

function cevapKontrol(a) {
  if (testCevaplandi || !mevcutSoru) return;
  testCevaplandi = true;

  var butonlar = document.querySelectorAll('#secenekler button');
  butonlar.forEach(function (b, i) {
    b.disabled = true;
    if (i === mevcutSoru.dogruIdx) b.style.background = '#00C9A7';
    else if (i === a) b.style.background = '#FF4757';
  });

  var sonucEl = document.getElementById('sonuc');
  if (a === mevcutSoru.dogruIdx) {
    sonucEl.style.color = '#166534';
    sonucEl.innerText = '✅ Dogru! ' + mevcutSoru.aciklama;
    puanEkle(20);
    dogru++;
    document.getElementById('dogruSay').innerText = dogru;
  } else {
    sonucEl.style.color = '#b91c1c';
    sonucEl.innerText = '❌ Yanlis. Dogru: ' + HARFLER[mevcutSoru.dogruIdx] + ') ' + mevcutSoru.dogruTxt +
      (mevcutSoru.aciklama ? ' — ' + mevcutSoru.aciklama : '') + ' (Akilli Tekrara eklendi!)';
    bilemediklerimeEkle({
      kelime: mevcutSoru.tekrarKey,
      soru: mevcutSoru.soru,
      dogru: mevcutSoru.dogruTxt,
      secenekler: mevcutSoru.sec,
      aciklama: mevcutSoru.aciklama,
      kaynak: '5-Test (' + seviye + ')'
    });
  }
  if (typeof gunlukGorevArtir === 'function') gunlukGorevArtir('soru', 1);
  if (typeof seviyeKartlariniGuncelle === 'function') seviyeKartlariniGuncelle();
}

// ---- Page 6: Real YDS Exam (5 Offline Exams per Level + AI Generator + Review Tracking) ----
function ydsSetleriniAl(lvl) {
  var base = window.YDS_SINAVLARI && (window.YDS_SINAVLARI[lvl] || window.YDS_SINAVLARI.B2);
  var extras = (window.YDS_EKSTRA_SINAVLAR && window.YDS_EKSTRA_SINAVLAR[lvl]) || [];
  var list = [];
  if (base) list.push(base);
  if (Array.isArray(extras)) {
    extras.forEach(function (ex) {
      if (ex && Array.isArray(ex.questions) && ex.questions.length) list.push(ex);
    });
  }
  return list;
}

function ydsSeviyeDurumAl(lvl) {
  var setSay = ydsSetleriniAl(lvl).length || 1;
  if (!ydsDurum[lvl] || typeof ydsDurum[lvl] !== 'object') {
    ydsDurum[lvl] = { aktif: 0, tamamlanan: [], skorlar: {} };
  }
  var d = ydsDurum[lvl];
  if (typeof d.aktif !== 'number' || d.aktif < 0 || d.aktif >= setSay) d.aktif = 0;
  if (!Array.isArray(d.tamamlanan)) d.tamamlanan = [];
  if (!d.skorlar || typeof d.skorlar !== 'object') d.skorlar = {};
  return d;
}

function ydsDurumKaydet() {
  try { localStorage.setItem('mrt_yds_durum', JSON.stringify(ydsDurum)); } catch (e) {}
}

function siradakiYdsIndexiniBul(lvl) {
  var setSay = ydsSetleriniAl(lvl).length || 1;
  var d = ydsSeviyeDurumAl(lvl);
  for (var step = 1; step <= setSay; step++) {
    var cand = (d.aktif + step) % setSay;
    if (d.tamamlanan.indexOf(cand) === -1) return cand;
  }
  return (d.aktif + 1) % setSay;
}

function ydsDenemeSeciciCiz() {
  var setler = ydsSetleriniAl(ydsSeviye);
  if (!setler.length) return;
  var d = ydsSeviyeDurumAl(ydsSeviye);
  var bilgiEl = document.getElementById('ydsDenemeBilgi');
  if (bilgiEl) {
    bilgiEl.innerText = ydsSeviye + ' • Deneme ' + (d.aktif + 1) + ' / ' + setler.length +
      ' (Tamamlanan: ' + d.tamamlanan.length + '/' + setler.length + ')';
  }
  var kutu = document.getElementById('ydsDenemeSecici');
  if (kutu) {
    kutu.innerHTML = setler.map(function (_, i) {
      var aktifMi = !ydsAktifAiMod && i === d.aktif;
      var bittiMi = d.tamamlanan.indexOf(i) !== -1;
      var skor = typeof d.skorlar[i] === 'number' ? ' (' + d.skorlar[i] + ')' : '';
      var stil = aktifMi
        ? 'background:#6C5CE7;color:#fff;border:2px solid #4c1d95;'
        : (bittiMi
          ? 'background:#dcfce7;color:#166534;border:2px solid #00C9A7;'
          : 'background:#f1f5f9;color:#0f172a;border:1px solid #cbd5e1;');
      return '<button type="button" onclick="ydsDenemeSec(' + i + ')" style="' + stil +
        'padding:8px 4px;border-radius:10px;font-weight:bold;font-size:12px;cursor:pointer;margin:0">' +
        (bittiMi ? '✅ ' : '') + 'Deneme ' + (i + 1) + skor + '</button>';
    }).join('');
  }
  var btn = document.getElementById('ydsYeniTestBtn');
  if (btn) {
    var mevcutAnahtar = ydsSeviye + ':' + d.aktif;
    var mevcutBasladiVeyaBitti = ydsSonYuklenenAnahtar === mevcutAnahtar || d.tamamlanan.indexOf(d.aktif) !== -1;
    var hedef = mevcutBasladiVeyaBitti ? siradakiYdsIndexiniBul(ydsSeviye) : d.aktif;
    btn.innerText = mevcutBasladiVeyaBitti
      ? 'Sonraki Farklı YDS Denemesini Başlat (Deneme ' + (hedef + 1) + ')'
      : 'YDS Sınavını Başlat (25 Soru — Deneme ' + (hedef + 1) + ')';
  }
}

function ydsDenemeSec(no) {
  ydsYeniTest(no);
}

function ydsSeviyeSec(s) {
  ydsSeviye = s;
  document.getElementById('ydsSeviyeAd').innerText = s;
  ydsListele();
  ydsDenemeSeciciCiz();
}

function ydsListele() {
  var a = window.KELIME_VERISI[ydsSeviye] || window.KELIME_VERISI.A1;
  document.getElementById('ydsKelimeler').innerHTML = a.map(function (k) {
    return '<div class="word" data-speak="' + escHtml(k[0]) + '" onclick="sesliOku(this.getAttribute(\'data-speak\'))"><b>' + escHtml(k[0]) + '</b> - ' + escHtml(k[1]) +
      '<br><span class="es">ES: ' + escHtml(k[2]) + '</span> | <span class="zit">ZIT: ' + escHtml(k[3]) + '</span></div>';
  }).join('');
}

function ydsSayacDurdur() {
  if (ydsSayacInterval) {
    clearInterval(ydsSayacInterval);
    ydsSayacInterval = null;
  }
  var sayacEl = document.getElementById('ydsSayac');
  if (sayacEl && !ydsZamanliMod) sayacEl.style.display = 'none';
}

function ydsZamanModuDegistir() {
  ydsZamanliMod = !ydsZamanliMod;
  var btn = document.getElementById('ydsZamanModBtn');
  var sayacEl = document.getElementById('ydsSayac');
  if (btn) {
    btn.innerText = ydsZamanliMod
      ? '⏱️ Sınav Süresi: 45 dk Aktif (Süresiz Yap)'
      : '⏱️ Sınav Süresi: Süresiz (45 dk Sayacı Aç)';
    btn.style.background = ydsZamanliMod ? '#6C5CE7' : '#FFA502';
  }
  if (!ydsZamanliMod) {
    ydsSayacDurdur();
    if (sayacEl) sayacEl.style.display = 'none';
  } else if (ydsListesi.length > 0 && ydsIndex < ydsListesi.length) {
    ydsSayacBaslat();
  }
}

function ydsSayacYaz() {
  var sayacEl = document.getElementById('ydsSayac');
  if (!sayacEl) return;
  var dk = Math.floor(ydsKalanSaniye / 60);
  var sn = ydsKalanSaniye % 60;
  sayacEl.innerText = '⏱️ ' + (dk < 10 ? '0' : '') + dk + ':' + (sn < 10 ? '0' : '') + sn;
  sayacEl.style.background = ydsKalanSaniye <= 300 ? '#FF4757' : '#0f172a';
}

function ydsSayacBaslat() {
  ydsSayacDurdur();
  if (!ydsZamanliMod) return;
  ydsKalanSaniye = 45 * 60;
  var sayacEl = document.getElementById('ydsSayac');
  if (sayacEl) sayacEl.style.display = 'inline-block';
  ydsSayacYaz();
  ydsSayacInterval = setInterval(function () {
    ydsKalanSaniye--;
    ydsSayacYaz();
    if (ydsKalanSaniye <= 0) {
      ydsSayacDurdur();
      ydsIndex = ydsListesi.length;
      ydsSonraki();
      var durumEl = document.getElementById('ydsDurum');
      if (durumEl) durumEl.innerText = '⏰ Süre doldu! Sınav otomatik tamamlandı.';
    }
  }, 1000);
}

function ydsSinavHazirla(sinavObj) {
  ydsPasaj = { title: sinavObj.passageTitle, text: sinavObj.passage };
  ydsCloze = sinavObj.clozePassage ? { title: sinavObj.clozeTitle || 'Cloze Test', text: sinavObj.clozePassage } : null;
  // Keep Reading Passage (1-4) and Cloze Test (5-7) grouped cleanly, shuffle remaining questions, and ALWAYS shuffle options!
  var qs = sinavObj.questions.map(function (q) {
    var paket = hazirlaSecenekler(q.sec, q.dogru);
    return {
      konu: q.konu,
      usesPassage: Boolean(q.usesPassage),
      usesCloze: Boolean(q.usesCloze),
      soru: q.soru,
      sec: paket.secenekler,
      dogruIdx: paket.dogruIdx,
      dogruTxt: q.sec[q.dogru],
      aciklama: q.aciklama,
      tekrar: q.tekrar || [q.soru.slice(0, 28), q.sec[q.dogru]]
    };
  });
  var pasajSorulari = qs.filter(function (q) { return q.usesPassage; });
  var clozeSorulari = qs.filter(function (q) { return q.usesCloze; });
  var digerSorular = karistir(qs.filter(function (q) { return !q.usesPassage && !q.usesCloze; }));
  ydsListesi = pasajSorulari.concat(clozeSorulari).concat(digerSorular);
  ydsIndex = 0;
  ydsDogru = 0;
  ydsCevaplandi = false;
  ydsKategoriStats = {};

  var analizEl = document.getElementById('ydsAnaliz');
  if (analizEl) { analizEl.style.display = 'none'; analizEl.innerHTML = ''; }
  var ilKutu = document.getElementById('ydsIlerlemeKutu');
  if (ilKutu) ilKutu.style.display = 'block';

  var baslikEtiketi = ydsAktifAiMod
    ? ydsSeviye + ' AI YDS Deneme Sınavı'
    : ydsSeviye + ' YDS Deneme ' + (ydsSeviyeDurumAl(ydsSeviye).aktif + 1) + '/' + ydsSetleriniAl(ydsSeviye).length;
  document.getElementById('ydsDurum').innerText = baslikEtiketi + ' (' + ydsListesi.length + ' Soru — Geçme Notu: 70/100)';
  if (ydsZamanliMod) ydsSayacBaslat();
  else ydsSayacDurdur();
  ydsSonraki();
}

function ydsYeniTest(secilenIdx) {
  var setler = ydsSetleriniAl(ydsSeviye);
  if (!setler.length) return;
  var d = ydsSeviyeDurumAl(ydsSeviye);
  var hedefIdx;
  if (typeof secilenIdx === 'number' && secilenIdx >= 0 && secilenIdx < setler.length) {
    hedefIdx = secilenIdx;
  } else {
    var mevcutAnahtar = ydsSeviye + ':' + d.aktif;
    var mevcutBasladiVeyaBitti = ydsSonYuklenenAnahtar === mevcutAnahtar || d.tamamlanan.indexOf(d.aktif) !== -1;
    hedefIdx = mevcutBasladiVeyaBitti ? siradakiYdsIndexiniBul(ydsSeviye) : d.aktif;
  }

  ydsAktifAiMod = false;
  d.aktif = hedefIdx;
  ydsSonYuklenenAnahtar = ydsSeviye + ':' + hedefIdx;
  ydsDurumKaydet();
  ydsDenemeSeciciCiz();
  ydsSinavHazirla(setler[hedefIdx]);
}

async function ydsAiYeniTest() {
  ydsAktifAiMod = true;
  ydsDenemeSeciciCiz();
  var durumEl = document.getElementById('ydsDurum');
  if (durumEl) durumEl.innerText = '✨ AI ile yeni 25 soruluk ' + ydsSeviye + ' YDS sınavı (Paragraf + Refer to + Cloze Test + Paragraf Tamamlama + Anlam Bozan) hazırlanıyor...';

  try {
    var resp = await fetch('/api/yds-generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ level: ydsSeviye, count: 25 })
    });
    var data = await resp.json();
    if (!resp.ok || !Array.isArray(data.questions) || !data.questions.length) {
      if (durumEl) durumEl.innerText = '⚠️ ' + (data.error || 'AI sınav üretemedi.');
      return;
    }

    ydsSinavHazirla({
      passageTitle: data.passageTitle || (ydsSeviye + ' Reading Passage'),
      passage: data.passage || '',
      clozeTitle: data.clozeTitle || (ydsSeviye + ' Cloze Test'),
      clozePassage: data.clozePassage || '',
      questions: data.questions.map(function (q) {
        return {
          konu: q.type || 'YDS',
          usesPassage: Boolean(q.usesPassage),
          usesCloze: Boolean(q.usesCloze),
          soru: q.question,
          sec: Array.isArray(q.options) ? q.options : [],
          dogru: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
          aciklama: q.explanationTr || '',
          tekrar: [q.reviewWord || q.question.slice(0, 25), q.reviewMeaning || (q.options && q.options[q.correctIndex]) || '']
        };
      })
    });
  } catch (err) {
    if (durumEl) durumEl.innerText = '⚠️ AI sınav servisine ulaşılamadı.';
  }
}

function ydsSonraki() {
  var pasajKutu = document.getElementById('ydsParagrafKutu');
  var soruEl = document.getElementById('ydsSoru');
  var secEl = document.getElementById('ydsSecenekler');
  var sonucEl = document.getElementById('ydsSonuc');
  var analizEl = document.getElementById('ydsAnaliz');
  var ilBar = document.getElementById('ydsIlerlemeBar');
  var ilYazi = document.getElementById('ydsIlerlemeYazi');
  sonucEl.innerText = '';

  var toplam = ydsListesi.length || 25;
  if (ydsIndex >= ydsListesi.length) {
    ydsSayacDurdur();
    if (pasajKutu) pasajKutu.style.display = 'none';
    if (ilBar) ilBar.style.width = '100%';
    if (ilYazi) ilYazi.innerText = toplam + '/' + toplam + ' Tamamlandı';

    var not = Math.min(100, Math.round((ydsDogru / toplam) * 100));
    var g = not >= 70;
    if (!ydsAktifAiMod) {
      var ydDurum = ydsSeviyeDurumAl(ydsSeviye);
      if (ydDurum.tamamlanan.indexOf(ydDurum.aktif) === -1) ydDurum.tamamlanan.push(ydDurum.aktif);
      if (typeof ydDurum.skorlar[ydDurum.aktif] !== 'number' || not > ydDurum.skorlar[ydDurum.aktif]) {
        ydDurum.skorlar[ydDurum.aktif] = not;
      }
      ydsDurumKaydet();
      ydsDenemeSeciciCiz();
    }
    soruEl.innerText = 'YDS SINAVI BİTTİ! Doğrun: ' + ydsDogru + '/' + toplam + ' — Puanın: ' + not + '/100';
    secEl.innerHTML = '';
    sonucEl.style.color = g ? '#166534' : '#b91c1c';
    sonucEl.innerText = g
      ? '🎉 TEBRİKLER, GEÇTİN! (70+ barajını aştın — 9-Sertifika bölümünde sertifikan hazır!)'
      : '📚 KALDIN (Geçme notu 70). Yanlış yaptığın sorular Akıllı Tekrar listesine eklendi.';

    if (analizEl) {
      var katKeys = Object.keys(ydsKategoriStats);
      if (katKeys.length) {
        analizEl.style.display = 'block';
        analizEl.innerHTML = '<b>📊 Bölüm Bazlı YDS Performans Analizin:</b><div style="margin-top:6px">' +
          katKeys.map(function (k) {
            var st = ydsKategoriStats[k];
            var pct = st.toplam ? Math.round((st.dogru / st.toplam) * 100) : 0;
            var clr = pct >= 70 ? '#166534' : '#b91c1c';
            return '<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid #e2e8f0">' +
              '<span>' + escHtml(k) + '</span>' +
              '<b style="color:' + clr + '">' + st.dogru + '/' + st.toplam + ' (%' + pct + ')</b></div>';
          }).join('') + '</div>';
      }
    }

    if (g) {
      try {
        var ss = JSON.parse(localStorage.getItem('mrt_sertifikalar') || '[]');
        var mevcut = ss.find(function (s) { return s.seviye === ydsSeviye; });
        var seriNo = 'MRT-' + ydsSeviye + '-' + String(Date.now()).slice(-6);
        if (!mevcut) {
          ss.push({ seviye: ydsSeviye, not: not, tarih: new Date().toLocaleDateString('tr-TR'), seriNo: seriNo });
        } else if (not >= mevcut.not) {
          mevcut.not = not;
          mevcut.tarih = new Date().toLocaleDateString('tr-TR');
          if (!mevcut.seriNo) mevcut.seriNo = seriNo;
        }
        localStorage.setItem('mrt_sertifikalar', JSON.stringify(ss));
      } catch (e) {}
      sertifikaGoster();
      if (typeof kutlamaKonfeti === 'function') kutlamaKonfeti();
    }
    if (typeof seviyeKartlariniGuncelle === 'function') seviyeKartlariniGuncelle();
    bilemediklerimiGoster();
    tekrarOzetGuncelle();
    return;
  }

  ydsSoru = ydsListesi[ydsIndex];
  ydsCevaplandi = false;

  if (ilBar) ilBar.style.width = Math.round(((ydsIndex + 1) / toplam) * 100) + '%';
  if (ilYazi) ilYazi.innerText = 'Soru ' + (ydsIndex + 1) + ' / ' + toplam + ' | Şu ana kadar doğru: ' + ydsDogru;

  if (pasajKutu && ydsPasaj && ydsSoru.usesPassage) {
    pasajKutu.style.display = 'block';
    document.getElementById('ydsPasajBaslik').innerText = '📖 ' + ydsPasaj.title;
    document.getElementById('ydsPasajMetin').innerText = ydsPasaj.text;
  } else if (pasajKutu && ydsCloze && ydsSoru.usesCloze) {
    pasajKutu.style.display = 'block';
    document.getElementById('ydsPasajBaslik').innerText = '🧩 ' + ydsCloze.title;
    document.getElementById('ydsPasajMetin').innerText = ydsCloze.text;
  } else if (pasajKutu) {
    pasajKutu.style.display = 'none';
  }

  soruEl.innerHTML = '<span style="display:inline-block;background:#6C5CE7;color:#fff;padding:3px 9px;border-radius:8px;font-size:12px;margin-right:6px">' +
    escHtml(ydsSoru.konu) + '</span> Soru ' + (ydsIndex + 1) + '/' + ydsListesi.length + ': ' + escHtml(ydsSoru.soru);

  secEl.innerHTML = ydsSoru.sec.map(function (o, i) {
    return '<button class="btn" type="button" onclick="ydsCevap(' + i + ')">' + HARFLER[i] + ') ' + escHtml(o) + '</button>';
  }).join('');
  ydsIndex++;
}

function ydsPasajDinle() {
  if (ydsSoru && ydsSoru.usesCloze && ydsCloze && ydsCloze.text) {
    sesliOku(ydsCloze.text.replace(/\(\d+\)\s*_{2,}/g, 'blank'));
    return;
  }
  if (ydsPasaj && ydsPasaj.text) sesliOku(ydsPasaj.text);
}

function ydsCevap(a) {
  if (ydsCevaplandi || !ydsSoru) return;
  ydsCevaplandi = true;

  var kat = (ydsSoru.konu || 'Genel').split('(')[0].trim();
  if (!ydsKategoriStats[kat]) ydsKategoriStats[kat] = { dogru: 0, toplam: 0 };
  ydsKategoriStats[kat].toplam++;

  var butonlar = document.querySelectorAll('#ydsSecenekler button');
  butonlar.forEach(function (b, i) {
    b.disabled = true;
    if (i === ydsSoru.dogruIdx) b.style.background = '#00C9A7';
    else if (i === a) b.style.background = '#FF4757';
  });

  var sonucEl = document.getElementById('ydsSonuc');
  if (a === ydsSoru.dogruIdx) {
    sonucEl.style.color = '#166534';
    sonucEl.innerText = '✅ Doğru! ' + (ydsSoru.aciklama || '');
    ydsDogru++;
    ydsKategoriStats[kat].dogru++;
    puanEkle(10);
  } else {
    sonucEl.style.color = '#b91c1c';
    sonucEl.innerText = '❌ Yanlış. Doğru cevap: ' + HARFLER[ydsSoru.dogruIdx] + ') ' + ydsSoru.dogruTxt +
      (ydsSoru.aciklama ? ' — Açıklama: ' + ydsSoru.aciklama : '');
    var pasajBaslik = '';
    var pasajMetin = '';
    if (ydsSoru.usesPassage && ydsPasaj && ydsPasaj.text) {
      pasajBaslik = '📖 ' + (ydsPasaj.title || 'Okuma Parçası');
      pasajMetin = ydsPasaj.text;
    } else if (ydsSoru.usesCloze && ydsCloze && ydsCloze.text) {
      pasajBaslik = '🧩 ' + (ydsCloze.title || 'Cloze Test Parçası');
      pasajMetin = ydsCloze.text;
    }
    var tekrarEtiket = (ydsSoru.tekrar && ydsSoru.tekrar[0]) ? ydsSoru.tekrar[0] : (ydsSoru.konu || 'YDS');
    var ydsKey = pasajBaslik
      ? ((ydsSoru.usesPassage && ydsPasaj && ydsPasaj.title ? ydsPasaj.title : (ydsCloze && ydsCloze.title) || 'YDS Parça') + ' • ' + tekrarEtiket)
      : (tekrarEtiket || ydsSoru.soru.slice(0, 35));

    bilemediklerimeEkle({
      kelime: ydsKey,
      soru: ydsSoru.soru,
      dogru: ydsSoru.dogruTxt,
      secenekler: ydsSoru.sec,
      aciklama: ydsSoru.aciklama,
      kaynak: 'YDS ' + ydsSeviye + ' (' + ydsSoru.konu + ')',
      pasajBaslik: pasajBaslik,
      pasajMetin: pasajMetin
    });
  }
  if (typeof gunlukGorevArtir === 'function') gunlukGorevArtir('soru', 1);
}

// ---- Page 7: Dictation (Fixed Voice + Enter Guard + Hints + Word Bank Option) ----
function dikteKaynakSec(kaynak) {
  dikteKaynak = kaynak;
  dikteYeni(true);
}

function dikteYeni(sessizBasla) {
  var havuz;
  if (dikteKaynak === 'genel' && (window.KELIMELER || []).length >= 10) {
    havuz = karistir(window.KELIMELER).slice(0, 10).map(function (w) { return [w.en, w.tr]; });
  } else {
    havuz = karistir(window.mevcutKelimeListesi || window.KELIME_VERISI[seviye] || [['Hello', 'Merhaba']]).slice(0, 10).map(function (k) {
      return [k[0], k[1]];
    });
  }

  dikteListesi = havuz;
  dikteIndex = 0;
  dikteDogru = 0;
  dikteYanlis = 0;
  dikteBitti = false;

  document.getElementById('dikteDogru').innerText = '0';
  document.getElementById('dikteYanlis').innerText = '0';
  document.getElementById('dikteNo').innerText = '1/' + dikteListesi.length;
  document.getElementById('dikteInput').value = '';
  document.getElementById('dikteSonuc').innerText = 'Kelimeyi dinlemek icin "Kelimeyi Dinle" butonuna bas.';
  var ipucuEl = document.getElementById('dikteIpucu');
  if (ipucuEl) ipucuEl.innerText = '';
  if (!sessizBasla) dikteDinle(false);
}

function dikteDinle(slow) {
  if (dikteBitti || !dikteListesi[dikteIndex]) return;
  sesAcik = true;
  sesButonlariniGuncelle();
  sesliOku(dikteListesi[dikteIndex][0], Boolean(slow));
}

function dikteIpucuGoster() {
  if (dikteBitti || !dikteListesi[dikteIndex]) return;
  var k = dikteListesi[dikteIndex];
  var ipucuEl = document.getElementById('dikteIpucu');
  if (ipucuEl) {
    ipucuEl.innerText = '💡 Ipucu: Ilk harf "' + k[0][0].toUpperCase() + '", ' + k[0].length + ' harf — Anlami: ' + k[1];
  }
}

function dikteKontrol() {
  if (dikteBitti || !dikteListesi[dikteIndex]) return;
  var inp = document.getElementById('dikteInput');
  var y = (inp.value || '').trim().toLowerCase();
  var hedef = dikteListesi[dikteIndex];
  var d = (hedef[0] || '').toLowerCase();
  if (!y) return;

  var sonucEl = document.getElementById('dikteSonuc');
  if (y === d) {
    sonucEl.style.color = '#166534';
    sonucEl.innerText = '✅ Dogru! "' + hedef[0] + '" (' + hedef[1] + ')';
    dikteDogru++;
    document.getElementById('dikteDogru').innerText = dikteDogru;
    puanEkle(10);
  } else {
    sonucEl.style.color = '#b91c1c';
    sonucEl.innerText = '❌ Yanlis. Dogrusu: "' + hedef[0] + '" (' + hedef[1] + ') — Akilli Tekrara eklendi!';
    dikteYanlis++;
    document.getElementById('dikteYanlis').innerText = dikteYanlis;
    bilemediklerimeEkle({
      kelime: hedef[0],
      soru: '"' + hedef[0] + '" kelimesinin anlami nedir?',
      dogru: hedef[1],
      secenekler: [hedef[1]],
      aciklama: 'Diktede yazilisi: ' + hedef[0],
      kaynak: 'Dikte (' + seviye + ')'
    });
  }
  if (typeof gunlukGorevArtir === 'function') gunlukGorevArtir('pratik', 1);

  dikteIndex++;
  inp.value = '';
  var ipucuEl = document.getElementById('dikteIpucu');
  if (ipucuEl) ipucuEl.innerText = '';

  if (dikteIndex >= dikteListesi.length) {
    dikteBitti = true;
    sonucEl.innerText += ' | 🎉 Dikte tamamlandi! (' + dikteDogru + '/' + dikteListesi.length + ')';
    return;
  }

  document.getElementById('dikteNo').innerText = (dikteIndex + 1) + '/' + dikteListesi.length;
  setTimeout(function () { dikteDinle(false); }, 650);
}

// ---- Page 8: Pronunciation (Levenshtein Similarity + Gemini Transcribe Mic) ----
function levenshtein(a, b) {
  var m = a.length, n = b.length;
  var dp = [];
  for (var i = 0; i <= m; i++) { dp[i] = [i]; }
  for (var j = 0; j <= n; j++) { dp[0][j] = j; }
  for (var ii = 1; ii <= m; ii++) {
    for (var jj = 1; jj <= n; jj++) {
      var cost = a[ii - 1] === b[jj - 1] ? 0 : 1;
      dp[ii][jj] = Math.min(dp[ii - 1][jj] + 1, dp[ii][jj - 1] + 1, dp[ii - 1][jj - 1] + cost);
    }
  }
  return dp[m][n];
}

function benzerlik(a, b) {
  a = (a || '').toLowerCase().replace(/[^a-z]/g, '');
  b = (b || '').toLowerCase().replace(/[^a-z]/g, '');
  if (!a || !b) return 0;
  if (a === b) return 100;
  var dist = levenshtein(a, b);
  return Math.max(0, Math.round((1 - dist / Math.max(a.length, b.length)) * 100));
}

function telYeni() {
  telListesi = karistir(window.mevcutKelimeListesi || window.KELIME_VERISI[seviye] || [['Hello', 'Merhaba']]);
  telIndex = 0;
  telGoster();
}

function telSonraki() {
  telIndex = (telIndex + 1) % telListesi.length;
  telGoster();
}

function telGoster() {
  var k = telListesi[telIndex] || ['Hello', 'Merhaba'];
  document.getElementById('telKelime').innerText = k[0];
  document.getElementById('telAnlam').innerText = k[1];
  document.getElementById('telDuyulan').innerText = '';
  document.getElementById('telSonuc').innerText = '';
  var koc = document.getElementById('telKocKutu');
  if (koc) {
    koc.style.display = 'none';
    koc.innerHTML = '';
  }
}

function telDinle() {
  sesAcik = true;
  sesButonlariniGuncelle();
  sesliOku(document.getElementById('telKelime').innerText);
}

async function telKocAnalizGetir(hedef, duyulan) {
  var koc = document.getElementById('telKocKutu');
  if (!koc) return;
  koc.style.display = 'block';
  koc.innerHTML = '✨ AI Telaffuz Koçu analiz ediyor...';
  try {
    var resp = await fetch('/api/telaffuz-analiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ target: hedef, spoken: duyulan, level: seviye })
    });
    var data = await resp.json();
    if (!resp.ok) {
      koc.style.display = 'none';
      return;
    }
    koc.innerHTML =
      '<b>🎯 AI Telaffuz Koçu:</b><br>' +
      '<div style="margin-top:4px"><b>Fonetik Okunuş:</b> ' + escHtml(data.phonetic || '') + '</div>' +
      (data.commonIssue ? '<div style="margin-top:4px"><b>Dikkat Edilecek Ses:</b> ' + escHtml(data.commonIssue) + '</div>' : '') +
      (data.tipTr ? '<div style="margin-top:4px;color:#0f766e"><b>💡 İpucu:</b> ' + escHtml(data.tipTr) + '</div>' : '');
  } catch (e) {
    koc.style.display = 'none';
  }
}

function telKonus() {
  sesKaydiBaslatVeyaDurdur('tel', 'telDuyulan', 'telKonusBtn', function (duyulan) {
    var hedef = document.getElementById('telKelime').innerText;
    var anlam = document.getElementById('telAnlam').innerText;
    var p = benzerlik(duyulan, hedef);
    document.getElementById('telDuyulan').innerText = 'Duydugum: "' + duyulan + '"';
    var sonucEl = document.getElementById('telSonuc');
    sonucEl.innerText = 'Telaffuz Puanin: %' + p;

    telKocAnalizGetir(hedef, duyulan);

    if (p >= 70) {
      sonucEl.style.color = '#166534';
      sonucEl.innerText += ' — Harika telaffuz! +10 puan.';
      puanEkle(10);
    } else {
      sonucEl.style.color = '#b91c1c';
      sonucEl.innerText += ' — Emma’yi dinleyip tekrar dene (Akilli Tekrara eklendi).';
      bilemediklerimeEkle({
        kelime: hedef,
        soru: '"' + hedef + '" kelimesinin anlami nedir?',
        dogru: anlam,
        secenekler: [anlam],
        aciklama: 'Telaffuz pratigi kelimesi',
        kaynak: 'Telaffuz'
      });
    }
    if (typeof gunlukGorevArtir === 'function') gunlukGorevArtir('pratik', 1);
  });
}

// ---- Page 9: Ornate Certificates (Pass Grade: 70) ----
function sertifikaIsimAl() {
  var saved = '';
  try { saved = localStorage.getItem('mrt_sertifika_isim') || ''; } catch (e) {}
  return (saved || emmaHafiza.isim || 'Değerli Öğrenci').trim();
}

function sertifikaIsimKaydet() {
  var inp = document.getElementById('sertifikaIsimInput');
  if (!inp) return;
  var ad = (inp.value || '').trim();
  if (!ad) return;
  try { localStorage.setItem('mrt_sertifika_isim', ad); } catch (e) {}
  sertifikaGoster();
}

function sertifikaGoster() {
  try {
    var inp = document.getElementById('sertifikaIsimInput');
    var isim = sertifikaIsimAl();
    if (inp && !inp.value) inp.value = isim === 'Değerli Öğrenci' ? '' : isim;

    var ss = JSON.parse(localStorage.getItem('mrt_sertifikalar') || '[]');
    var el = document.getElementById('sertifikaAlani');
    if (!el) return;

    if (!ss.length) {
      el.innerHTML = '<div class="sert" style="opacity:.92">' +
        '<div class="sert-ust-serit">Mert ile İngilizce Akademi</div>' +
        '<h2 class="sert-baslik">Örnek Başarı Sertifikası</h2>' +
        '<p><b>6-YDS</b> sınavından <b>70 ve üzeri</b> puan aldığında sana özel altın çerçeveli resmi sertifikan burada otomatik oluşur.</p>' +
        '<div class="sert-rozet-kutu"><span class="sert-chip">🎯 Geçme Barajı: 70 / 100</span><span class="sert-chip">📜 25 Soruluk YDS</span></div>' +
        '</div>';
      return;
    }

    var muhurSvg = '<svg width="78" height="78" viewBox="0 0 80 80" aria-hidden="true">' +
      '<circle cx="40" cy="40" r="34" fill="#d97706" stroke="#78350f" stroke-width="3"/>' +
      '<circle cx="40" cy="40" r="27" fill="#fef3c7" stroke="#b45309" stroke-width="2" stroke-dasharray="4 2"/>' +
      '<text x="40" y="36" text-anchor="middle" font-size="11" font-weight="bold" fill="#78350f">YDS</text>' +
      '<text x="40" y="50" text-anchor="middle" font-size="9" font-weight="bold" fill="#92400e">ONAYLI</text>' +
      '</svg>';

    el.innerHTML = ss.map(function (s, idx) {
      var puanVal = Math.min(100, Number(s.not) || 70);
      var seriNo = s.seriNo || ('MRT-' + (s.seviye || 'A1') + '-2026-' + (idx + 1));
      var derece = puanVal >= 90 ? 'Üstün Başarı (Honors)' : puanVal >= 80 ? 'Yüksek Başarı' : 'Başarılı';
      return '<div class="sert">' +
        '<div class="sert-ust-serit">★ Mert ile İngilizce Akademi ★</div>' +
        '<h2 class="sert-baslik">RESMİ YDS BAŞARI SERTİFİKASI</h2>' +
        '<p style="margin:4px 0;color:#78350f;font-style:italic">Bu belge, aşağıdaki adayın 25 soruluk YDS seviye sınavını başarıyla tamamladığını onaylar</p>' +
        '<div class="sert-isim">' + escHtml(isim) + '</div>' +
        '<div class="sert-rozet-kutu">' +
          '<span class="sert-chip">🎓 Seviye: ' + escHtml(s.seviye) + '</span>' +
          '<span class="sert-chip">🏆 Puan: ' + escHtml(puanVal) + ' / 100</span>' +
          '<span class="sert-chip">⭐ Derece: ' + escHtml(derece) + '</span>' +
        '</div>' +
        '<p style="font-size:13px;color:#475569;margin:6px 0">Geçme Notu: 70/100 | Sınav Kapsamı: Paragraf, Referans, Gramer, Akademik Kelime &amp; Çeviri</p>' +
        '<div class="sert-alt">' +
          '<div style="text-align:left"><b>Tarih:</b> ' + escHtml(s.tarih) + '<br><b>Belge No:</b> ' + escHtml(seriNo) + '</div>' +
          '<div>' + muhurSvg + '</div>' +
          '<div style="text-align:right"><b>Emma AI &amp; Mert Akademi</b><br><i>Baş Eğitmen Onayı</i></div>' +
        '</div>' +
      '</div><br>';
    }).join('');
  } catch (e) {}
}

function sertifikaIndir() {
  window.print();
}

// ---- Page 10: Rich Multi-Paragraph Stories with 3 Shuffled Comprehension Questions ----
function hikayeleriGoster() {
  var list = window.HIKAYELER || [];
  var okunanSayi = Object.keys(hikayeTamamlanan).length;
  var sayacEl = document.getElementById('hikayeSayac');
  if (sayacEl) sayacEl.innerText = okunanSayi + '/' + list.length;

  document.getElementById('hikayeListesi').innerHTML = list.map(function (hk, i) {
    var paragraflarEn = hk.ing.map(function (p) { return '<p style="line-height:1.6">' + escHtml(p) + '</p>'; }).join('');
    var paragraflarTr = hk.tr.map(function (p) { return '<p style="line-height:1.6">' + escHtml(p) + '</p>'; }).join('');
    var kelimeRozet = (hk.kelimeler || []).map(function (kl) {
      return '<span class="word" style="display:inline-block;padding:5px 10px;margin:3px;font-size:13px" data-speak="' + escHtml(kl[0]) + '" onclick="sesliOku(this.getAttribute(\'data-speak\'))">🔊 <b>' + escHtml(kl[0]) + '</b>: ' + escHtml(kl[1]) + '</span>';
    }).join('');

    var sorularHtml = (hk.sorular || []).map(function (sr, qIdx) {
      var key = i + '_' + qIdx;
      if (!hikayeSoruDurum[key]) {
        var paket = hazirlaSecenekler(sr.sec, sr.dogru);
        hikayeSoruDurum[key] = { secenekler: paket.secenekler, dogruIdx: paket.dogruIdx, cevaplandi: false, secilen: -1 };
      }
      var st = hikayeSoruDurum[key];
      return '<div class="box" style="background:#fff;border:1px solid #e2e8f0">' +
        '<p style="font-weight:bold;margin:0 0 6px">Soru ' + (qIdx + 1) + ': ' + escHtml(sr.soru) + '</p>' +
        st.secenekler.map(function (opt, sIdx) {
          var stil = '';
          if (st.cevaplandi) {
            if (sIdx === st.dogruIdx) stil = 'background:#00C9A7;';
            else if (sIdx === st.secilen) stil = 'background:#FF4757;';
          }
          return '<button class="btn" type="button" ' + (st.cevaplandi ? 'disabled' : '') + ' style="' + stil + '" onclick="hikayeCevap(' + i + ',' + qIdx + ',' + sIdx + ')">' + HARFLER[sIdx] + ') ' + escHtml(opt) + '</button>';
        }).join('') +
        '<p id="hikayeSonuc_' + i + '_' + qIdx + '" style="font-weight:bold;margin:6px 0 0">' +
        (st.cevaplandi ? (st.secilen === st.dogruIdx ? '✅ Dogru! ' : '❌ Yanlis. ') + escHtml(sr.aciklama || '') : '') +
        '</p></div>';
    }).join('');

    var tamamMi = hikayeTamamlanan[i] ? ' ✅ Tamamlandi' : '';
    return '<div class="hikaye">' +
      '<h3>' + escHtml(hk.baslik) + ' <span style="background:#6C5CE7;color:#fff;padding:2px 8px;border-radius:8px;font-size:13px">' + escHtml(hk.seviye) + '</span>' + tamamMi + '</h3>' +
      paragraflarEn +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
      '<button class="btn y" type="button" style="flex:1" onclick="hikayeDinle(' + i + ')">🔊 Hikayeyi Dinle</button>' +
      '<button class="btn" type="button" style="flex:1;background:#0f172a" onclick="hikayeCeviriAcKapa(' + i + ')">🇹🇷 Turkce Ceviriyi Goster / Gizle</button>' +
      '</div>' +
      '<div id="hikayeTr_' + i + '" style="display:none;background:#fff;padding:12px;border-radius:12px;margin-top:8px;border-left:4px solid #00C9A7"><b>Turkce Ceviri:</b>' + paragraflarTr + '</div>' +
      '<div style="margin-top:8px"><b>Onemli Kelimeler:</b><br>' + kelimeRozet + '</div>' +
      '<div style="margin-top:10px"><b>Anlama Sorulari (3 Soru):</b>' + sorularHtml + '</div>' +
      '</div>';
  }).join('');
}

function hikayeDinle(i) {
  var hk = (window.HIKAYELER || [])[i];
  if (!hk) return;
  sesAcik = true;
  sesButonlariniGuncelle();
  sesliOku(hk.ing.join(' '));
}

function hikayeCeviriAcKapa(i) {
  var el = document.getElementById('hikayeTr_' + i);
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function hikayeCevap(hIdx, qIdx, sIdx) {
  var hk = (window.HIKAYELER || [])[hIdx];
  if (!hk) return;
  var sr = hk.sorular[qIdx];
  var key = hIdx + '_' + qIdx;
  var st = hikayeSoruDurum[key];
  if (!st || st.cevaplandi) return;

  st.cevaplandi = true;
  st.secilen = sIdx;

  if (sIdx === st.dogruIdx) {
    puanEkle(15);
  } else {
    bilemediklerimeEkle({
      kelime: hk.baslik + ' (S' + (qIdx + 1) + ')',
      soru: sr.soru,
      dogru: st.secenekler[st.dogruIdx],
      secenekler: st.secenekler,
      aciklama: sr.aciklama,
      kaynak: 'Hikaye (' + hk.seviye + ')',
      pasajBaslik: '📖 ' + hk.baslik + ' (' + hk.seviye + ')',
      pasajMetin: Array.isArray(hk.ing) ? hk.ing.join('\n\n') : String(hk.ing || '')
    });
  }

  // Mark story completed only once all 3 questions of this story have been answered
  var hepsiCevaplandi = hk.sorular.every(function (_, idx) {
    var item = hikayeSoruDurum[hIdx + '_' + idx];
    return item && item.cevaplandi;
  });
  if (hepsiCevaplandi && !hikayeTamamlanan[hIdx]) {
    hikayeTamamlanan[hIdx] = true;
    try { localStorage.setItem('mrt_hikaye_tamam', JSON.stringify(hikayeTamamlanan)); } catch (e) {}
  }

  hikayeleriGoster();
}

// ---- Progress Export / Import Backup (Safe learner keys only) ----
var YEDEK_ANAHTARLAR = [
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
  'mrt_deyim_ogrenilen'
];

// ---- Cross-Device Cloud Progress Sync (tied to Invite Code + Registered Device) ----
var senkronUygulaniyor = false;
var senkronKayitTimer = null;
var senkronKirli = false;

function senkronAnahtarTopla() {
  var keys = {};
  YEDEK_ANAHTARLAR.forEach(function (k) {
    try {
      var val = localStorage.getItem(k);
      if (val !== null) keys[k] = val;
    } catch (e) {}
  });
  return keys;
}

function senkronUIYenile() {
  try {
    puan = parseInt(localStorage.getItem('mrt_puan') || '0', 10) || 0;
    var p1 = document.getElementById('puan');
    var p2 = document.getElementById('puan2');
    if (p1) p1.innerText = puan;
    if (p2) p2.innerText = puan;
    var srEl = document.getElementById('seri');
    if (srEl) srEl.innerText = parseInt(localStorage.getItem('mrt_seri') || '0', 10) || 0;

    var sl = localStorage.getItem('mrt_seviye');
    if (sl && ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(sl) !== -1) seviye = sl;
    var md = localStorage.getItem('mrt_mod');
    if (md && ['tr-eng', 'eng-tr', 'eng-eng'].indexOf(md) !== -1) aktifMod = md;
    sesAcik = localStorage.getItem('mrt_ses') !== 'kapali';
    mikrofonAcik = localStorage.getItem('mrt_mikrofon') !== 'kapali';

    var td = JSON.parse(localStorage.getItem('mrt_test_durum') || '{}');
    if (td && typeof td === 'object') testDurum = td;
    var yd = JSON.parse(localStorage.getItem('mrt_yds_durum') || '{}');
    if (yd && typeof yd === 'object') ydsDurum = yd;
    var ht = JSON.parse(localStorage.getItem('mrt_hikaye_tamam') || '{}');
    if (ht && typeof ht === 'object') hikayeTamamlanan = ht;
    var eh = JSON.parse(localStorage.getItem('mrt_emma_hafiza') || 'null');
    if (eh && typeof eh === 'object') emmaHafiza = Object.assign({ isim: '', sevdigi: '', duygu: '', sayac: 0 }, eh);
    var eg = JSON.parse(localStorage.getItem('mrt_emma_gecmis') || '[]');
    if (Array.isArray(eg)) emmaGecmis = eg;

    temaBaslat();
    setMod(aktifMod);
    seviyeSec(seviye);
    xpBarGuncelle();
    gunlukGorevCiz();
    yolHaritasiGuncelle();
    gununDeyimiGoster();
    hizYarisiHazirla();
    bilemediklerim = getBilemediklerim();
    bilemediklerimiGoster();
    sertifikaGoster();
    hikayeleriGoster();
    sesButonlariniGuncelle();
    mikrofonButonlariniGuncelle();
    emmaGecmisCiz();
    tekrarOzetGuncelle();
  } catch (e) {}
}

function ilerlemeBulutKaydetPlanla() {
  if (senkronUygulaniyor || isAdmin || !girisYapildi || !ogrenciAktifKod) return;
  senkronKirli = true;
  if (senkronKayitTimer) clearTimeout(senkronKayitTimer);
  senkronKayitTimer = setTimeout(function () {
    senkronKayitTimer = null;
    ilerlemeBulutGonder();
  }, 2200);
}

async function ilerlemeBulutGonder(force) {
  if (senkronUygulaniyor || isAdmin || !girisYapildi || !ogrenciAktifKod) return;
  if (!force && !senkronKirli) return;
  senkronKirli = false;
  try {
    var resp = await fetch('/api/ilerleme', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kod: ogrenciAktifKod,
        cihazId: getCihazId(),
        keys: senkronAnahtarTopla()
      })
    });
    if (resp.ok) {
      var data = await resp.json();
      if (data && data.updatedAt) {
        try { localStorage.setItem('mrt_senkron_ts', String(data.updatedAt)); } catch (e) {}
      }
    }
  } catch (e) {
    senkronKirli = true;
  }
}

function ilerlemeBulutGonderAcil() {
  if (senkronUygulaniyor || isAdmin || !girisYapildi || !ogrenciAktifKod || !senkronKirli) return;
  if (senkronKayitTimer) {
    clearTimeout(senkronKayitTimer);
    senkronKayitTimer = null;
  }
  senkronKirli = false;
  var payload = JSON.stringify({
    kod: ogrenciAktifKod,
    cihazId: getCihazId(),
    keys: senkronAnahtarTopla()
  });
  try {
    if (navigator.sendBeacon) {
      var blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/ilerleme', blob);
      return;
    }
  } catch (e) {}
  try {
    fetch('/api/ilerleme', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true
    }).catch(function () {});
  } catch (e) {}
}

async function ilerlemeBulutSenkronla(kod) {
  if (!kod || isAdmin) return;
  try {
    var url = '/api/ilerleme?kod=' + encodeURIComponent(kod) + '&cihazId=' + encodeURIComponent(getCihazId());
    var resp = await fetch(url);
    if (!resp.ok) return;
    var data = await resp.json();
    if (!data || !data.ok) return;
    var serverTs = Number(data.updatedAt) || 0;
    var serverKeys = data.keys && typeof data.keys === 'object' ? data.keys : {};
    var localTs = 0;
    var localPuan = 0;
    var localHasData = false;
    try {
      localTs = parseInt(localStorage.getItem('mrt_senkron_ts') || '0', 10) || 0;
      localPuan = parseInt(localStorage.getItem('mrt_puan') || '0', 10) || 0;
      localHasData = localPuan > 0 || !!localStorage.getItem('mrt_test_durum') || !!localStorage.getItem('mrt_yds_durum') || !!localStorage.getItem('mrt_hikaye_tamam');
    } catch (e) {}

    if (serverTs > 0 && Object.keys(serverKeys).length > 0 && (serverTs > localTs || !localHasData)) {
      senkronUygulaniyor = true;
      try {
        YEDEK_ANAHTARLAR.forEach(function (k) {
          if (Object.prototype.hasOwnProperty.call(serverKeys, k) && typeof serverKeys[k] === 'string') {
            localStorage.setItem(k, serverKeys[k]);
          }
        });
        localStorage.setItem('mrt_senkron_ts', String(serverTs));
      } finally {
        senkronUygulaniyor = false;
      }
      senkronUIYenile();
    } else if (localHasData && serverTs === 0) {
      senkronKirli = true;
      await ilerlemeBulutGonder(true);
    }
  } catch (e) {}
}

(function kurOtomatikSenkronHook() {
  try {
    var origSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      origSetItem.apply(this, arguments);
      if (this === window.localStorage && !senkronUygulaniyor && YEDEK_ANAHTARLAR.indexOf(k) !== -1) {
        ilerlemeBulutKaydetPlanla();
      }
    };
  } catch (e) {}
})();

function ilerlemeYedekle() {
  var durumEl = document.getElementById('yedekDurum');
  try {
    var veri = { exportedAt: new Date().toISOString(), app: 'mert-ile-ingilizce', keys: {} };
    YEDEK_ANAHTARLAR.forEach(function (k) {
      var val = localStorage.getItem(k);
      if (val !== null) veri.keys[k] = val;
    });
    var blob = new Blob([JSON.stringify(veri, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'mert-ingilizce-yedek-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    if (durumEl) {
      durumEl.style.color = '#166534';
      durumEl.innerText = '✅ İlerleme yedeğin indirildi!';
    }
  } catch (e) {
    if (durumEl) {
      durumEl.style.color = '#b91c1c';
      durumEl.innerText = '⚠️ Yedek indirilemedi.';
    }
  }
}

function ilerlemeYukle(event) {
  var file = event && event.target && event.target.files ? event.target.files[0] : null;
  var durumEl = document.getElementById('yedekDurum');
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function () {
    try {
      var parsed = JSON.parse(String(reader.result || '{}'));
      if (!parsed || typeof parsed.keys !== 'object' || parsed.keys === null) {
        throw new Error('Geçersiz yedek dosyası');
      }
      var say = 0;
      YEDEK_ANAHTARLAR.forEach(function (k) {
        if (Object.prototype.hasOwnProperty.call(parsed.keys, k) && typeof parsed.keys[k] === 'string') {
          localStorage.setItem(k, parsed.keys[k]);
          say++;
        }
      });
      if (!say) throw new Error('Aktarılacak veri bulunamadı');
      if (durumEl) {
        durumEl.style.color = '#166534';
        durumEl.innerText = '✅ ' + say + ' kayıt başarıyla yüklendi! Sayfa yenileniyor...';
      }
      setTimeout(function () { window.location.reload(); }, 900);
    } catch (err) {
      if (durumEl) {
        durumEl.style.color = '#b91c1c';
        durumEl.innerText = '⚠️ Yedek dosyası okunamadı veya geçersiz.';
      }
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

// ---- PWA Install, Service Worker & Offline Banner ----
var pwaDeferredPrompt = null;

function isStandaloneMode() {
  try {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  } catch (e) {
    return false;
  }
}

function isIosCihaz() {
  try {
    var ua = navigator.userAgent || '';
    var ipadDesktop = /Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1;
    return (/iphone|ipad|ipod/i.test(ua) || ipadDesktop) && !window.MSStream;
  } catch (e) {
    return false;
  }
}

function isInAppBrowser() {
  try {
    var ua = navigator.userAgent || '';
    return /WhatsApp|Instagram|FBAN|FBAV|Line\/|Twitter|TikTok|Snapchat|; wv\)/i.test(ua);
  } catch (e) {
    return false;
  }
}

function pwaKurButonuGuncelle() {
  var btn = document.getElementById('pwaKurBtn');
  if (!btn) return;
  btn.style.display = 'inline-block';
  btn.innerText = isStandaloneMode() ? '🔄 PWA Güncelle / Yenile' : '📲 PWA Olarak Yükle';
}

function pwaModalAc(htmlIcerik) {
  var modal = document.getElementById('pwaModal');
  var body = document.getElementById('pwaModalIcerik');
  var durum = document.getElementById('pwaModalDurum');
  var yBtn = document.getElementById('pwaModalYukleBtn');
  if (body) body.innerHTML = htmlIcerik;
  if (durum) {
    durum.innerText = '';
    durum.style.display = 'none';
  }
  if (yBtn) {
    yBtn.style.display = 'block';
  }
  if (modal) modal.style.display = 'flex';
}

function pwaModalKapat() {
  var modal = document.getElementById('pwaModal');
  if (modal) modal.style.display = 'none';
}

async function pwaGuncelleVeYenile(durumEl) {
  if (durumEl) {
    durumEl.style.display = 'block';
    durumEl.style.background = '#ecfdf5';
    durumEl.style.borderColor = '#10b981';
    durumEl.style.color = '#065f46';
    durumEl.innerText = '🔄 En güncel sürüm indiriliyor, lütfen bekle...';
  }
  try {
    if ('caches' in window) {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }
    if ('serviceWorker' in navigator) {
      var regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(function (r) {
        return r.update().catch(function () {});
      }));
    }
  } catch (e) {}
  setTimeout(function () {
    window.location.reload();
  }, 450);
}

async function pwaModalYukleTikla() {
  var durum = document.getElementById('pwaModalDurum');
  var promptEvent = pwaDeferredPrompt || window.__pwaDeferredPrompt || null;
  if (promptEvent) {
    try {
      await promptEvent.prompt();
      var choice = await promptEvent.userChoice;
      pwaDeferredPrompt = null;
      window.__pwaDeferredPrompt = null;
      if (choice && choice.outcome === 'accepted') {
        pwaKurButonuGuncelle();
        pwaModalKapat();
      }
      return;
    } catch (e) {
      pwaDeferredPrompt = null;
      window.__pwaDeferredPrompt = null;
    }
  }
  var inIframe = false;
  try { inIframe = window.self !== window.top; } catch (e) { inIframe = true; }
  if (inIframe) {
    if (durum) {
      durum.style.display = 'block';
      durum.innerText = 'Önizleme ekranında tarayıcı kuruluma izin vermez. Yukarıdaki "Ayrı Sekmede Aç" butonuna basıp oradan yükle.';
    }
    return;
  }
  if (isInAppBrowser()) {
    if (durum) {
      durum.style.display = 'block';
      durum.innerText = 'Önce sağ üst menüden Chrome veya Safari tarayıcısında aç, ardından tekrar bas.';
    }
    return;
  }
  // Already installed or browser suppressed prompt: perform a real in-place force update preserving user login & progress
  await pwaGuncelleVeYenile(durum);
}

async function pwaLinkKopyala() {
  var url = window.location.origin + '/';
  try {
    await navigator.clipboard.writeText(url);
    var msg = document.getElementById('pwaKopyaBilgi');
    if (msg) msg.innerText = '✅ Link kopyalandı! Chrome veya Safari adres çubuğuna yapıştırıp aç.';
  } catch (e) {
    var msg2 = document.getElementById('pwaKopyaBilgi');
    if (msg2) msg2.innerText = url;
  }
}

async function pwaKurTikla() {
  var promptEvent = pwaDeferredPrompt || window.__pwaDeferredPrompt || null;
  if (promptEvent) {
    try {
      await promptEvent.prompt();
      var choice = await promptEvent.userChoice;
      pwaDeferredPrompt = null;
      window.__pwaDeferredPrompt = null;
      if (choice && choice.outcome === 'accepted') {
        pwaKurButonuGuncelle();
      }
      return;
    } catch (e) {
      pwaDeferredPrompt = null;
      window.__pwaDeferredPrompt = null;
    }
  }
  if (isStandaloneMode()) {
    pwaModalAc(
      '<p>✅ Uygulama zaten cihazında kurulu.</p>' +
      '<p style="font-size:13px">Aşağıdaki <b>"📲 PWA Olarak Yükle / Güncelle"</b> butonuna basarak tüm önbelleği temizleyip en güncel sürümü yeniden yükleyebilirsin (girişin ve ilerlemen silinmez).</p>'
    );
    return;
  }
  var inIframe = false;
  try { inIframe = window.self !== window.top; } catch (e) { inIframe = true; }
  var appUrl = window.location.origin + '/';
  if (inIframe) {
    pwaModalAc(
      '<p><b>⚠️ Önizleme Ekranında "Kur" Çalışmaz</b></p>' +
      '<p>Tarayıcılar güvenlik nedeniyle önizleme penceresi içinden uygulama kurulumuna izin vermez.</p>' +
      '<p>Uygulamayı kendi tarayıcı sekmesinde açarak kurabilirsin:</p>' +
      '<a class="btn" href="' + appUrl + '" target="_blank" rel="noopener" style="display:block;text-align:center;text-decoration:none;box-sizing:border-box;background:#5b4ce6;color:#fff">↗️ Uygulamayı Ayrı Sekmede Aç</a>' +
      '<button class="btn y" type="button" onclick="pwaLinkKopyala()">📋 Uygulama Linkini Kopyala</button>' +
      '<p id="pwaKopyaBilgi" style="font-size:12px;font-weight:bold;color:#059669;margin:8px 0 0;text-align:center"></p>'
    );
    return;
  }
  if (isInAppBrowser()) {
    pwaModalAc(
      '<p><b>⚠️ Uygulama İçi Tarayıcıdasın</b></p>' +
      '<p>WhatsApp veya sosyal medya içi tarayıcıdan kurulum yapılamaz. Sağ üstteki menüden <b>"Tarayıcıda Aç" (Chrome / Safari)</b> seçeneğine bas, sonra kurulum yap.</p>' +
      '<button class="btn y" type="button" onclick="pwaLinkKopyala()">📋 Uygulama Linkini Kopyala</button>' +
      '<p id="pwaKopyaBilgi" style="font-size:12px;font-weight:bold;color:#059669;margin:8px 0 0;text-align:center"></p>'
    );
    return;
  }
  if (isIosCihaz()) {
    pwaModalAc(
      '<p><b>iPhone / iPad (Safari) Kurulumu:</b></p>' +
      '<ol style="padding-left:18px">' +
      '<li>Alt menüdeki <b>Paylaş (⬆️)</b> simgesine dokun.</li>' +
      '<li>Aşağı kaydırıp <b>"Ana Ekrana Ekle" (Add to Home Screen)</b> seçeneğine bas.</li>' +
      '<li>Sağ üstteki <b>Ekle</b> butonuna dokun — uygulama ana ekranında hazır!</li>' +
      '</ol>' +
      '<p style="font-size:12px;opacity:.85;margin-top:8px">Kurulu sürümü yenilemek için aşağıdaki <b>"📲 PWA Olarak Yükle / Güncelle"</b> butonuna basabilirsin (girişin silinmez).</p>'
    );
  } else {
    pwaModalAc(
      '<p><b>Android / Masaüstü Kurulumu:</b></p>' +
      '<ol style="padding-left:18px">' +
      '<li>Tarayıcının sağ üstündeki <b>⋮ Menü</b> (veya adres çubuğundaki yükleme ikonu) simgesine bas.</li>' +
      '<li><b>"Ana ekrana ekle"</b> veya <b>"Uygulamayı yükle"</b> seçeneğini seç.</li>' +
      '<li>Uygulama zaten kuruluysa aşağıdaki <b>"📲 PWA Olarak Yükle / Güncelle"</b> butonuna basarak en son sürümü yeniden yükleyebilirsin (girişin ve ilerlemen silinmez).</li>' +
      '</ol>'
    );
  }
}

function offlineDurumGuncelle() {
  var el = document.getElementById('offlineBanner');
  if (el) el.style.display = navigator.onLine ? 'none' : 'block';
}

function pwaBaslat() {
  if (window.__pwaDeferredPrompt) {
    pwaDeferredPrompt = window.__pwaDeferredPrompt;
  }
  window.__pwaPromptHazir = function (e) {
    pwaDeferredPrompt = e;
    pwaKurButonuGuncelle();
  };
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    pwaDeferredPrompt = e;
    window.__pwaDeferredPrompt = e;
    pwaKurButonuGuncelle();
  });
  window.addEventListener('appinstalled', function () {
    pwaDeferredPrompt = null;
    window.__pwaDeferredPrompt = null;
    pwaKurButonuGuncelle();
  });
  window.addEventListener('online', offlineDurumGuncelle);
  window.addEventListener('offline', offlineDurumGuncelle);
  offlineDurumGuncelle();
  pwaKurButonuGuncelle();
  if ('serviceWorker' in navigator) {
    var hadController = !!navigator.serviceWorker.controller;
    var swReloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController || swReloading) return;
      swReloading = true;
      window.location.reload();
    });
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then(function (reg) {
      if (reg && reg.update) reg.update().catch(function () {});
    }).catch(function () {});
  }
}

async function oturumuGeriYukle() {
  var ekran = document.getElementById('davetEkrani');
  var urlDavet = '';
  var urlKurtar = false;
  try {
    var params = new URLSearchParams(window.location.search);
    urlDavet = params.get('davet') || '';
    urlKurtar = params.get('kurtar') === '1';
    if (urlDavet) {
      document.getElementById('davetInput').value = urlDavet.toUpperCase();
    }
  } catch (e) {}

  var otBilgi = ogrenciOturumOku();
  var kayitliOturum = otBilgi.oturum;
  var kayitliDavetKod = otBilgi.kod;
  var temizUrlDavet = temizleKod(urlDavet).toUpperCase();

  // If URL carries recovery or a different invite code, open login modal appropriately
  if (urlKurtar || (temizUrlDavet && !(kayitliOturum === 'ogrenci' && kayitliDavetKod === temizUrlDavet))) {
    document.documentElement.classList.remove('oturum-hazir');
    if (ekran) ekran.style.display = 'flex';
    await yoneticiDurumYukle();
    if (urlKurtar) yoneticiKurtarAc();
    return;
  }

  // 0) Fast synchronous UI restore for remembered student on phone, tablet, or computer
  if (kayitliOturum === 'ogrenci' && kayitliDavetKod) {
    isAdmin = false;
    adminToken = '';
    girisYapildi = true;
    ogrenciOturumKaydet(kayitliDavetKod);
    davetiyeButonSil();
    if (ekran) ekran.style.display = 'none';
    document.documentElement.classList.remove('oturum-hazir');
    var dkOgr = document.getElementById('devamKutusu');
    if (dkOgr) dkOgr.style.display = 'none';
    var sonSayfa = 'sayfa1';
    try {
      var v = JSON.parse(localStorage.getItem('mrt_kaldigim_yer') || 'null');
      if (v && v.sayfa && v.sayfa !== 'sayfa11' && document.getElementById(v.sayfa)) {
        sonSayfa = v.sayfa;
      }
    } catch (e) {}
    goster(sonSayfa);
    davetHeartbeatBaslat(kayitliDavetKod);

    // Background validation against server (revokes ONLY if code was deleted/paused or device removed by admin)
    try {
      var kResp = await fetch('/api/davet-dogrula', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kod: kayitliDavetKod, cihazId: getCihazId(), cihazHint: getCihazHint(), silentCheck: true })
      });
      if (kResp.status === 400 || kResp.status === 401 || kResp.status === 403) {
        var kErrMsg = 'Davetiye kodunuz artik gecerli degil veya silinmis.';
        try {
          var kData = await kResp.json();
          if (kData && kData.error) kErrMsg = kData.error;
        } catch (e) {}
        davetHeartbeatDurdur();
        girisYapildi = false;
        ogrenciOturumSil();
        if (ekran) ekran.style.display = 'flex';
        var davetHataEl = document.getElementById('davetHata');
        if (davetHataEl) davetHataEl.innerText = kErrMsg;
        yoneticiDurumYukle();
      } else if (kResp.ok) {
        await ilerlemeBulutSenkronla(kayitliDavetKod);
      }
    } catch (e) {}
    return;
  }

  // 1) Check verified HttpOnly admin session cookie (preserves admin login across browser restarts when remembered)
  var adminHint = '';
  try { adminHint = localStorage.getItem('mrt_admin_oturum_hint') || ''; } catch (e) {}
  if (kayitliOturum === 'admin' || adminHint === '1') {
    if (ekran) ekran.style.display = 'none';
  }
  try {
    var resp = await fetch('/api/yonetici-oturum');
    if (resp.ok) {
      var data = await resp.json();
      if (data && data.isAdmin) {
        isAdmin = true;
        girisYapildi = true;
        try {
          sessionStorage.setItem('mrt_oturum', 'admin');
          if (data.remember) localStorage.setItem('mrt_admin_oturum_hint', '1');
        } catch (e) {}
        if (ekran) ekran.style.display = 'none';
        document.documentElement.classList.remove('oturum-hazir');
        var dkAdmin = document.getElementById('devamKutusu');
        if (dkAdmin) dkAdmin.style.display = 'none';
        var s11 = document.getElementById('sayfa11');
        if (s11) s11.style.display = 'block';
        davetiyeButonEkle();
        var sonSayfaAdmin = 'sayfa1';
        try {
          var vAdmin = JSON.parse(localStorage.getItem('mrt_kaldigim_yer') || 'null');
          if (vAdmin && vAdmin.sayfa && document.getElementById(vAdmin.sayfa)) sonSayfaAdmin = vAdmin.sayfa;
        } catch (e) {}
        goster(sonSayfaAdmin);
        return;
      }
    }
  } catch (e) {}

  try { localStorage.removeItem('mrt_admin_oturum_hint'); } catch (e) {}
  if (kayitliOturum) {
    try { sessionStorage.removeItem('mrt_oturum'); } catch (e) {}
  }
  document.documentElement.classList.remove('oturum-hazir');

  // 2) Fresh session — show login screen
  if (ekran) ekran.style.display = 'flex';
  yoneticiDurumYukle();
}

// ---- Theme Switcher (Modern / Dark / Classic) ----
function temaSec(tema) {
  var gecerli = ['modern', 'dark', 'classic'].indexOf(tema) !== -1 ? tema : 'modern';
  document.body.classList.remove('theme-modern', 'theme-dark', 'theme-classic');
  document.body.classList.add('theme-' + gecerli);
  try { localStorage.setItem('mrt_tema', gecerli); } catch (e) {}
  ['modern', 'dark', 'classic'].forEach(function (t) {
    var b = document.getElementById('temaBtn-' + t);
    if (b) {
      if (t === gecerli) b.classList.add('aktif');
      else b.classList.remove('aktif');
    }
  });
}

function temaBaslat() {
  var kayitli = 'modern';
  try {
    kayitli = localStorage.getItem('mrt_tema') || 'modern';
  } catch (e) {}
  temaSec(kayitli);
}

// ---- Confetti Celebration ----
function kutlamaKonfeti() {
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var katman = document.getElementById('konfetiKatman');
    if (!katman) return;
    var renkler = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#fde047'];
    for (var i = 0; i < 36; i++) {
      var p = document.createElement('div');
      p.className = 'konfeti-parca';
      p.style.left = Math.round(Math.random() * 98) + 'vw';
      p.style.background = renkler[i % renkler.length];
      p.style.animationDelay = (Math.random() * 0.45).toFixed(2) + 's';
      p.style.animationDuration = (1.8 + Math.random() * 0.9).toFixed(2) + 's';
      katman.appendChild(p);
      (function (el) {
        setTimeout(function () { if (el.parentNode) el.remove(); }, 2800);
      })(p);
    }
  } catch (e) {}
}

// ---- XP Rank Bar ----
function xpBarGuncelle() {
  var rutbeEl = document.getElementById('rutbeAd');
  var nextEl = document.getElementById('xpSonraki');
  var barEl = document.getElementById('xpDolgu');
  if (!rutbeEl || !nextEl || !barEl) return;

  var basamaklar = [
    { min: 0, max: 100, ad: '🌱 Acemi' },
    { min: 100, max: 300, ad: '⚡ Çırak' },
    { min: 300, max: 700, ad: '🧭 Kaşif' },
    { min: 700, max: 1500, ad: '🎯 YDS Avcısı' },
    { min: 1500, max: 3000, ad: '👑 İngilizce Ustası' }
  ];
  var aktif = basamaklar[basamaklar.length - 1];
  for (var i = 0; i < basamaklar.length; i++) {
    if (puan < basamaklar[i].max) {
      aktif = basamaklar[i];
      break;
    }
  }
  rutbeEl.innerText = aktif.ad;
  if (puan >= 3000) {
    nextEl.innerText = puan + ' XP (Zirve)';
    barEl.style.width = '100%';
  } else {
    var oran = Math.max(6, Math.min(100, Math.round(((puan - aktif.min) / (aktif.max - aktif.min)) * 100)));
    nextEl.innerText = puan + ' / ' + aktif.max + ' XP';
    barEl.style.width = oran + '%';
  }
}

// ---- Level Cards Progress ----
function seviyeKartlariniGuncelle() {
  var renkler = { A1: '#059669', A2: '#0284c7', B1: '#7c3aed', B2: '#d97706', C1: '#e11d48', C2: '#4f46e5' };
  ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].forEach(function (lvl) {
    var kart = document.getElementById('sevKart-' + lvl);
    var etiket = document.getElementById('sevEtiket-' + lvl);
    var bilgi = document.getElementById('sevBilgi-' + lvl);
    var bar = document.getElementById('sevBar-' + lvl);
    var tTam = (testDurum[lvl] && Array.isArray(testDurum[lvl].tamamlanan)) ? testDurum[lvl].tamamlanan.length : 0;
    var yTam = (ydsDurum[lvl] && Array.isArray(ydsDurum[lvl].tamamlanan)) ? ydsDurum[lvl].tamamlanan.length : 0;
    var yuzde = Math.min(100, Math.round(((tTam + yTam) / 15) * 100));

    if (kart) {
      if (lvl === seviye) {
        kart.classList.add('secili');
        kart.style.borderColor = renkler[lvl] || '#5b4ce6';
        kart.style.boxShadow = '0 0 0 3px ' + (renkler[lvl] || '#5b4ce6') + '26, 0 10px 22px rgba(15,23,42,.08)';
      } else {
        kart.classList.remove('secili');
        kart.style.borderColor = '';
        kart.style.boxShadow = '';
      }
    }
    if (etiket) etiket.innerText = lvl === seviye ? '⭐ Senin Seviyen' : ('%' + yuzde);
    if (bilgi) {
      bilgi.innerText = tTam + '/10 Test · ' + yTam + '/5 YDS';
    }
    if (bar) {
      bar.style.width = yuzde + '%';
    }
  });
}

// ---- Daily Idiom (Entrance Showcase + Page 1) ----
var aktifDeyimIdx = 0;

function deyimListesiAl() {
  return (Array.isArray(window.GUNUN_DEYIMLERI) && window.GUNUN_DEYIMLERI.length)
    ? window.GUNUN_DEYIMLERI
    : [{ deyim: 'Break the ice', tr: 'Buzları eritmek', aciklama: 'Ortamı yumuşatmak.', seviye: 'B1', ornekEn: 'A joke helped break the ice.', ornekTr: 'Bir şaka buzları eritti.' }];
}

function gununDeyimiBaslangicIdx() {
  var list = deyimListesiAl();
  var now = new Date();
  var gunNo = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  return gunNo % list.length;
}

function vitrinDeyimGoster() {
  var list = deyimListesiAl();
  var d = list[gununDeyimiBaslangicIdx()];
  var sevEl = document.getElementById('vitrinDeyimSeviye');
  var enEl = document.getElementById('vitrinDeyimEn');
  var orEl = document.getElementById('vitrinDeyimOrnek');
  var trEl = document.getElementById('vitrinDeyimTr');
  if (sevEl) sevEl.innerText = d.seviye || 'B1';
  if (enEl) enEl.innerText = d.deyim;
  if (orEl) orEl.innerText = '"' + d.ornekEn + '"';
  if (trEl) trEl.innerText = d.tr + ' — ' + d.ornekTr;
}

function vitrinDeyimDinle() {
  var list = deyimListesiAl();
  var d = list[gununDeyimiBaslangicIdx()];
  browserSpeechSpeak(d.deyim + '. ' + d.ornekEn, false);
}

function vitrinDeyimCevir() {
  var trEl = document.getElementById('vitrinDeyimTr');
  if (!trEl) return;
  trEl.style.display = trEl.style.display === 'none' ? 'block' : 'none';
}

function gununDeyimiGoster() {
  var list = deyimListesiAl();
  var d = list[aktifDeyimIdx % list.length];
  var sevEl = document.getElementById('deyimSeviye');
  var basEl = document.getElementById('deyimBaslik');
  var anlEl = document.getElementById('deyimAnlam');
  var acEl = document.getElementById('deyimAciklama');
  var orEl = document.getElementById('deyimOrnek');
  var btnEl = document.getElementById('deyimOgrendimBtn');
  if (sevEl) sevEl.innerText = (d.seviye || 'B1') + ' (' + ((aktifDeyimIdx % list.length) + 1) + '/' + list.length + ')';
  if (basEl) basEl.innerText = d.deyim;
  if (anlEl) anlEl.innerText = d.tr;
  if (acEl) acEl.innerText = d.aciklama || '';
  if (orEl) orEl.innerHTML = '<i>"' + escHtml(d.ornekEn) + '"</i><br><span style="color:var(--muted)">' + escHtml(d.ornekTr) + '</span>';

  if (btnEl) {
    var ogrenilen = [];
    try { ogrenilen = JSON.parse(localStorage.getItem('mrt_deyim_ogrenilen') || '[]'); } catch (e) {}
    var bitti = Array.isArray(ogrenilen) && ogrenilen.indexOf(d.deyim) !== -1;
    btnEl.disabled = bitti;
    btnEl.innerText = bitti ? '✅ Öğrenildi' : '✅ Öğrendim (+10 XP)';
  }
}

function gununDeyimiDinle() {
  var list = deyimListesiAl();
  var d = list[aktifDeyimIdx % list.length];
  sesAcik = true;
  sesButonlariniGuncelle();
  sesliOku(d.deyim + '. ' + d.ornekEn);
}

function gununDeyimiOgrendim() {
  var list = deyimListesiAl();
  var d = list[aktifDeyimIdx % list.length];
  var ogrenilen = [];
  try { ogrenilen = JSON.parse(localStorage.getItem('mrt_deyim_ogrenilen') || '[]'); } catch (e) {}
  if (!Array.isArray(ogrenilen)) ogrenilen = [];
  if (ogrenilen.indexOf(d.deyim) === -1) {
    ogrenilen.push(d.deyim);
    try { localStorage.setItem('mrt_deyim_ogrenilen', JSON.stringify(ogrenilen)); } catch (e) {}
    puanEkle(10);
  }
  gunlukGorevArtir('pratik', 1);
  gununDeyimiGoster();
}

function sonrakiDeyim() {
  var list = deyimListesiAl();
  aktifDeyimIdx = (aktifDeyimIdx + 1) % list.length;
  gununDeyimiGoster();
}

// ---- Daily 3 Mini Missions ----
function gunlukGorevYukle() {
  var bugun = new Date().toISOString().slice(0, 10);
  var varsayilan = { tarih: bugun, kelime: 0, soru: 0, pratik: 0, bonusVerildi: false };
  try {
    var kayit = JSON.parse(localStorage.getItem('mrt_gunluk_gorev') || 'null');
    if (kayit && kayit.tarih === bugun) {
      return Object.assign(varsayilan, kayit);
    }
  } catch (e) {}
  return varsayilan;
}

function gunlukGorevKaydet(g) {
  try { localStorage.setItem('mrt_gunluk_gorev', JSON.stringify(g)); } catch (e) {}
}

function gunlukGorevArtir(tur, miktar) {
  var g = gunlukGorevYukle();
  var oncekiTam = (g.kelime >= 3 ? 1 : 0) + (g.soru >= 5 ? 1 : 0) + (g.pratik >= 1 ? 1 : 0);
  g[tur] = (Number(g[tur]) || 0) + (miktar || 1);
  var yeniTam = (g.kelime >= 3 ? 1 : 0) + (g.soru >= 5 ? 1 : 0) + (g.pratik >= 1 ? 1 : 0);

  if (yeniTam === 3 && !g.bonusVerildi) {
    g.bonusVerildi = true;
    gunlukGorevKaydet(g);
    puanEkle(50);
    kutlamaKonfeti();
  } else {
    gunlukGorevKaydet(g);
    if (yeniTam > oncekiTam) kutlamaKonfeti();
  }
  gunlukGorevCiz();
}

function gunlukGorevCiz() {
  var g = gunlukGorevYukle();
  var kalemler = [
    { ad: '📚 Kelime Isınması (Sözlük, Kart veya Hız Yarışı)', mevcut: Math.min(3, g.kelime || 0), hedef: 3 },
    { ad: '📝 Soru Pratiği (5-Test veya 6-YDS)', mevcut: Math.min(5, g.soru || 0), hedef: 5 },
    { ad: '🗣️ Aktif Çalışma (Emma, Dikte, Telaffuz veya Deyim)', mevcut: Math.min(1, g.pratik || 0), hedef: 1 }
  ];
  var tamSay = kalemler.filter(function (k) { return k.mevcut >= k.hedef; }).length;
  var ozetEl = document.getElementById('gorevOzetSay');
  var barEl = document.getElementById('gorevBarIc');
  var listEl = document.getElementById('gunlukGorevListe');
  if (ozetEl) {
    ozetEl.innerText = tamSay === 3
      ? '🎉 3/3 Tamamlandı! (+50 Bonus XP kazanıldı)'
      : (tamSay + '/3 tamamlandı (+50 Bonus XP)');
  }
  if (barEl) barEl.style.width = Math.round((tamSay / 3) * 100) + '%';
  if (listEl) {
    listEl.innerHTML = kalemler.map(function (k) {
      var bitti = k.mevcut >= k.hedef;
      return '<div class="gorev-satir' + (bitti ? ' bitti' : '') + '">' +
        '<span>' + (bitti ? '✅ ' : '⬜ ') + escHtml(k.ad) + '</span>' +
        '<b>' + k.mevcut + '/' + k.hedef + '</b>' +
        '</div>';
    }).join('');
  }
  if (typeof yolHaritasiGuncelle === 'function') yolHaritasiGuncelle();
}

// ---- Interactive Study Roadmap Guidance ----
function yolHaritasiGuncelle() {
  var oneriEl = document.getElementById('yolHaritasiOneri');
  if (!oneriEl) return;

  var g = gunlukGorevYukle();
  var tekrarVar = bugunTekrarListesi().length;
  var tTam = (testDurum[seviye] && Array.isArray(testDurum[seviye].tamamlanan)) ? testDurum[seviye].tamamlanan.length : 0;
  var aktifAdim = 2;
  var mesaj = '';

  if (tekrarVar > 0 && g.kelime === 0) {
    aktifAdim = 2;
    mesaj = '<b>🧭 Sıradaki Önerilen Adım:</b> Bugün <b>' + tekrarVar + ' adet Akıllı Tekrar</b> sorun var; ardından yeni çalışmaya <b>2-Kelime</b> ile başla (kelime olmadan gramer ve okuma zorlaşır).';
  } else if (g.kelime < 3) {
    aktifAdim = 2;
    mesaj = '<b>🧭 Sıradaki Önerilen Adım (2-Kelime):</b> Önce <b>kelimeyle başla!</b> 5–10 yeni kelime ve Eş/Zıt kartı çalış (' + Math.min(3, g.kelime || 0) + '/3 kelime ısınması).';
  } else if (tTam === 0 && g.soru < 5) {
    aktifAdim = 3;
    mesaj = '<b>🧭 Sıradaki Önerilen Adım (3-Zamanlar):</b> Kelime ısınmanı yaptın! Şimdi <b>3-Zamanlar</b> bölümünden bir zaman formülünü ve mini alıştırmayı çöz, sonra <b>5-Test</b>’e geç.';
  } else if (g.pratik < 1) {
    aktifAdim = 4;
    mesaj = '<b>🧭 Sıradaki Önerilen Adım (Deyim / Emma / Hikaye):</b> Şimdi pekiştirme zamanı! Aşağıdaki <b>Günün Deyimi</b>ni dinle, <b>4-Emma</b> ile konuş veya <b>10-Hikaye</b>den kısa bir parça oku.';
  } else {
    aktifAdim = 5;
    mesaj = '<b>🧭 Sıradaki Önerilen Adım (Test Zamanı!):</b> Kelime ve gramer pratiğin tamam! Artık <b>5-Test</b> (%70+ hedefi), <b>⚡ Hız Yarışı</b> veya 25 soruluk <b>6-YDS</b> ile seviyeni test edebilirsin.';
  }

  oneriEl.innerHTML = mesaj;
  for (var i = 1; i <= 5; i++) {
    var kart = document.getElementById('yolAdim-' + i);
    if (kart) {
      if (i === aktifAdim) kart.classList.add('aktif-adim');
      else kart.classList.remove('aktif-adim');
    }
  }
}

// ---- 2-Min Level Placement Quiz ----
var tespitSorulari = [];
var tespitIdx = 0;
var tespitDogru = 0;

function baslatSeviyeTespit() {
  var alan = document.getElementById('seviyeTespitAlani');
  if (!alan) return;
  tespitSorulari = Array.isArray(window.SEVIYE_TESPIT_SORULARI) ? window.SEVIYE_TESPIT_SORULARI.slice() : [];
  tespitIdx = 0;
  tespitDogru = 0;
  alan.style.display = 'block';
  tespitSoruCiz();
}

function kapatSeviyeTespit() {
  var alan = document.getElementById('seviyeTespitAlani');
  if (alan) alan.style.display = 'none';
}

function tespitSoruCiz() {
  var basEl = document.getElementById('tespitBaslik');
  var soruEl = document.getElementById('tespitSoruMetin');
  var secEl = document.getElementById('tespitSecenekler');
  var sonEl = document.getElementById('tespitSonucAlani');
  if (!soruEl || !secEl || !sonEl) return;
  sonEl.innerHTML = '';

  if (tespitIdx >= tespitSorulari.length) {
    var onerilen = tespitDogru <= 1 ? 'A1'
      : tespitDogru <= 3 ? 'A2'
      : tespitDogru === 4 ? 'B1'
      : tespitDogru <= 6 ? 'B2'
      : tespitDogru === 7 ? 'C1' : 'C2';
    if (basEl) basEl.innerText = '🧭 Seviye Tespit Tamamlandı!';
    soruEl.innerText = tespitSorulari.length + ' soruda ' + tespitDogru + ' doğru! Senin için önerilen seviye: ' + onerilen;
    secEl.innerHTML = '';
    puanEkle(25);
    if (tespitDogru >= 5) kutlamaKonfeti();
    sonEl.innerHTML = '<p style="font-size:13px;color:var(--muted)">+25 XP eklendi. Aşağıdaki tuşla seviyeni otomatik ayarlayabilirsin:</p>' +
      '<button type="button" class="btn g" onclick="tespitSeviyeUygula(\'' + onerilen + '\')">✅ Seviyemi ' + onerilen + ' Olarak Ayarla ve Başla</button>';
    return;
  }

  var q = tespitSorulari[tespitIdx];
  var hazir = hazirlaSecenekler(q.sec, q.dogru);
  q._hazir = hazir;
  if (basEl) basEl.innerText = '🧭 Seviye Tespit Sınavı (' + (tespitIdx + 1) + '/' + tespitSorulari.length + ' · ' + q.seviye + ')';
  soruEl.innerText = q.soru;
  secEl.innerHTML = hazir.secenekler.map(function (txt, idx) {
    return '<button type="button" class="btn" style="margin-top:6px" onclick="tespitCevapla(' + idx + ')">' + HARFLER[idx] + ') ' + escHtml(txt) + '</button>';
  }).join('');
}

function tespitCevapla(idx) {
  var q = tespitSorulari[tespitIdx];
  if (!q || !q._hazir) return;
  var dogruIdx = q._hazir.dogruIdx;
  var btns = document.querySelectorAll('#tespitSecenekler button');
  btns.forEach(function (b, i) {
    b.disabled = true;
    if (i === dogruIdx) b.style.background = '#00b894';
    else if (i === idx) b.style.background = '#ef4444';
  });
  var sonEl = document.getElementById('tespitSonucAlani');
  if (idx === dogruIdx) {
    tespitDogru++;
    if (sonEl) sonEl.innerHTML = '<div style="color:#059669;font-weight:700">✅ Doğru! ' + escHtml(q.aciklama) + '</div>';
  } else {
    if (sonEl) sonEl.innerHTML = '<div style="color:#dc2626;font-weight:700">❌ Doğrusu: ' + escHtml(q._hazir.secenekler[dogruIdx]) + ' — ' + escHtml(q.aciklama) + '</div>';
  }
  tespitIdx++;
  setTimeout(tespitSoruCiz, 950);
}

function tespitSeviyeUygula(lvl) {
  seviyeSec(lvl);
  kapatSeviyeTespit();
}

// ---- Page 13: 60-Second Speed Race ----
var hizKaynak = 'seviye';
var hizSureKalan = 60;
var hizTimer = null;
var hizSkorDeger = 0;
var hizKomboSay = 0;
var hizDogruSay = 0;
var hizSoruSay = 0;
var hizAktifSoru = null;
var hizKilitli = false;

function hizRekorAl() {
  try { return parseInt(localStorage.getItem('mrt_hiz_rekor') || '0', 10) || 0; } catch (e) { return 0; }
}

function hizYarisiHazirla() {
  var r = hizRekorAl();
  var r1 = document.getElementById('hizRekor');
  var r2 = document.getElementById('hizRekorOzet');
  var sevEl = document.getElementById('hizSeviyeLabel');
  if (r1) r1.innerText = r;
  if (r2) r2.innerText = r;
  if (sevEl) sevEl.innerText = seviye;
}

function hizKaynakSec(k) {
  hizKaynak = k === 'genel' ? 'genel' : 'seviye';
  var b1 = document.getElementById('hizKaynakBtn-seviye');
  var b2 = document.getElementById('hizKaynakBtn-genel');
  if (b1 && b2) {
    b1.style.outline = hizKaynak === 'seviye' ? '3px solid #10b981' : 'none';
    b2.style.outline = hizKaynak === 'genel' ? '3px solid #10b981' : 'none';
  }
}

function hizYarisiDurdur() {
  if (hizTimer) {
    clearInterval(hizTimer);
    hizTimer = null;
  }
}

function hizHavuzAl() {
  if (hizKaynak === 'genel') {
    var all = window.KELIMELER || window.WORDS || window.words || [];
    if (all.length >= 20) {
      return all.filter(function (w) { return w && w.en && w.tr; }).map(function (w) { return [w.en, w.tr]; });
    }
  }
  var sev = (window.KELIME_VERISI && window.KELIME_VERISI[seviye]) || [];
  return sev.map(function (k) { return [k[0], k[1]]; });
}

function hizYarisiBaslat() {
  hizYarisiDurdur();
  hizSureKalan = 60;
  hizSkorDeger = 0;
  hizKomboSay = 0;
  hizDogruSay = 0;
  hizSoruSay = 0;
  hizKilitli = false;

  document.getElementById('hizSure').innerText = '60s';
  document.getElementById('hizSkor').innerText = '0';
  document.getElementById('hizKombo').innerText = 'x1';
  document.getElementById('hizBarIc').style.width = '100%';
  document.getElementById('hizOyunAlani').style.display = 'block';
  document.getElementById('hizBitisAlani').style.display = 'none';
  document.getElementById('hizBaslatBtn').innerText = '🔄 Yarışı Sıfırla';

  hizSoruOlustur();
  hizTimer = setInterval(function () {
    hizSureKalan--;
    var sureEl = document.getElementById('hizSure');
    var barEl = document.getElementById('hizBarIc');
    if (sureEl) sureEl.innerText = Math.max(0, hizSureKalan) + 's';
    if (barEl) barEl.style.width = Math.max(0, Math.round((hizSureKalan / 60) * 100)) + '%';
    if (hizSureKalan <= 0) {
      hizYarisiBitir();
    }
  }, 1000);
}

function hizSoruOlustur() {
  var havuz = hizHavuzAl();
  if (havuz.length < 4) return;
  hizKilitli = false;
  var secilenler = karistir(havuz).slice(0, 4);
  var hedef = secilenler[0];
  var ters = Math.random() > 0.5;
  var soru = ters ? hedef[1] : hedef[0];
  var sec = secilenler.map(function (x) { return ters ? x[0] : x[1]; });
  var hazir = hazirlaSecenekler(sec, 0);
  hizAktifSoru = { hedef: hedef, secenekler: hazir.secenekler, dogruIdx: hazir.dogruIdx };

  document.getElementById('hizSoruYonu').innerText = ters ? 'Türkçe → İngilizce' : 'İngilizce → Türkçe';
  document.getElementById('hizKelime').innerText = soru;
  document.getElementById('hizGeriBildirim').innerText = '';
  document.getElementById('hizSecenekler').innerHTML = hazir.secenekler.map(function (txt, idx) {
    return '<button type="button" class="btn" style="margin:0" onclick="hizCevap(' + idx + ')">' + escHtml(txt) + '</button>';
  }).join('');
}

function hizCevap(idx) {
  if (hizKilitli || !hizAktifSoru || hizSureKalan <= 0) return;
  hizKilitli = true;
  hizSoruSay++;

  var btns = document.querySelectorAll('#hizSecenekler button');
  btns.forEach(function (b, i) {
    b.disabled = true;
    if (i === hizAktifSoru.dogruIdx) b.style.background = '#00b894';
    else if (i === idx) b.style.background = '#ef4444';
  });

  var fb = document.getElementById('hizGeriBildirim');
  if (idx === hizAktifSoru.dogruIdx) {
    hizDogruSay++;
    hizKomboSay++;
    var carpan = Math.min(4, 1 + Math.floor((hizKomboSay - 1) / 3));
    var kazanilan = 10 * carpan;
    hizSkorDeger += kazanilan;
    document.getElementById('hizSkor').innerText = hizSkorDeger;
    document.getElementById('hizKombo').innerText = 'x' + carpan;
    if (fb) {
      fb.style.color = '#059669';
      fb.innerText = '⚡ +' + kazanilan + ' puan! (Seri: ' + hizKomboSay + ')';
    }
  } else {
    hizKomboSay = 0;
    document.getElementById('hizKombo').innerText = 'x1';
    if (fb) {
      fb.style.color = '#dc2626';
      fb.innerText = '❌ Doğrusu: ' + hizAktifSoru.secenekler[hizAktifSoru.dogruIdx];
    }
  }

  setTimeout(function () {
    if (hizSureKalan > 0) hizSoruOlustur();
  }, 360);
}

function hizYarisiBitir() {
  hizYarisiDurdur();
  document.getElementById('hizOyunAlani').style.display = 'none';
  document.getElementById('hizBaslatBtn').innerText = '⚡ Tekrar Yarış (60 Saniye)';

  var eskiRekor = hizRekorAl();
  var yeniRekor = hizSkorDeger > eskiRekor;
  if (yeniRekor) {
    try { localStorage.setItem('mrt_hiz_rekor', String(hizSkorDeger)); } catch (e) {}
    kutlamaKonfeti();
  } else if (hizSkorDeger >= 120) {
    kutlamaKonfeti();
  }

  var xpKazanc = Math.max(5, Math.round(hizSkorDeger / 5));
  puanEkle(xpKazanc);
  gunlukGorevArtir('kelime', 1);
  hizYarisiHazirla();

  var bitis = document.getElementById('hizBitisAlani');
  if (bitis) {
    bitis.style.display = 'block';
    bitis.innerHTML =
      '<h3 style="margin-top:0">' + (yeniRekor ? '🏆 YENİ KİŞİSEL REKOR!' : '⏱️ Süre Doldu!') + '</h3>' +
      '<p style="font-size:18px;font-weight:800;margin:6px 0">Skor: ' + hizSkorDeger + ' · Doğru: ' + hizDogruSay + '/' + hizSoruSay + '</p>' +
      '<p style="color:#059669;font-weight:700">+' + xpKazanc + ' XP hesabına eklendi!</p>';
  }
}

// ---- Boot Initialization ----
temaBaslat();
vitrinDeyimGoster();
aktifDeyimIdx = gununDeyimiBaslangicIdx();
seriGuncelle();
gununKelimesi();
setMod(aktifMod);
mikrofonButonlariniGuncelle();
seviyeSec(seviye);
xpBarGuncelle();
gunlukGorevCiz();
yolHaritasiGuncelle();
gununDeyimiGoster();
hizYarisiHazirla();
duzensizFiilleriGoster();
ydsListele();
bilemediklerim = getBilemediklerim();
bilemediklerimiGoster();
kaldigimYeriGoster();
sertifikaGoster();
hikayeleriGoster();
sesButonlariniGuncelle();
emmaHafizaKaydet();
emmaGecmisCiz();
tekrarOzetGuncelle();
pwaBaslat();
oturumuGeriYukle();
