export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const { sifre } = req.body || {};
  const dogru = process.env.ADMIN_SIFRE || '';
  if (sifre && dogru && sifre === dogru) {
    return res.status(200).json({ ok: true });
  }
  return res.status(401).json({ ok: false });
}
