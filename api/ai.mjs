// Función de servidor (Vercel): recibe audio, imagen o texto y devuelve los entrenos en JSON usando Gemini.
// La clave va en la variable de entorno GEMINI_API_KEY (Vercel → Settings → Environment Variables).
const SUPABASE_URL = 'https://vscbkqrzadavzjnhzgwv.supabase.co';
const SUPABASE_KEY = 'sb_publishable__qpvLM1bovHo6FKJ8R4E8Q_T9I8X7tj';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'Falta configurar la clave de Gemini.' });

  // Solo usuarios de la app
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  const u = await fetch(`${SUPABASE_URL}/auth/v1/user`, { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}` } });
  if (!token || !u.ok) return res.status(401).json({ error: 'Inicia sesión de nuevo.' });

  const { prompt, text, media, mime } = req.body || {};
  const parts = [{ text: prompt }];
  if (text) parts.push({ text });
  if (media && mime) parts.push({ inline_data: { mime_type: mime, data: media } });

  const models = [process.env.GEMINI_MODEL, 'gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.5-flash', 'gemini-flash-latest'].filter(Boolean);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const started = Date.now();
  let last = '', lastStatus = 0;
  // Varias pasadas por todos los modelos con esperas crecientes (hasta ~40 s en total)
  for (let pass = 0; pass < 3 && Date.now() - started < 40000; pass++) {
    for (const m of models) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${key}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { responseMimeType: 'application/json', temperature: 0.1 } }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok) {
        const out = j?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
        if (out) return res.status(200).json({ result: out, model: m });
      }
      last = j?.error?.message || `HTTP ${r.status}`; lastStatus = r.status;
      if (Date.now() - started > 40000) break;
    }
    await wait(2500 * (pass + 1));
  }
  const quota = /quota|exhausted|per day|rate limit/i.test(last) || lastStatus === 429;
  const busy = /demand|overload|unavailable/i.test(last) || lastStatus === 503;
  return res.status(502).json({ retry: busy || quota, error: quota ? 'Se ha alcanzado el límite gratuito de la IA por ahora.' : busy ? 'La IA de Google está saturada ahora mismo.' : 'La IA no ha podido procesarlo: ' + last });
}

