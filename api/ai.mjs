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
  let attempt = 0;
  let last = '';
  for (const m of models) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${key}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { responseMimeType: 'application/json', temperature: 0.1 } }),
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok) {
      const out = j?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
      return res.status(200).json({ result: out });
    }
    last = j?.error?.message || `HTTP ${r.status}`;
    // 404: modelo no disponible · 429/500/503: saturado → probar el siguiente tras una pausa
    // Si un modelo falla (no disponible, saturado…) probamos el siguiente
    if ([429, 500, 503].includes(r.status)) await wait(600 * ++attempt);
  }
  const busy = /demand|overload|unavailable|exhausted|quota/i.test(last);
  return res.status(502).json({ error: busy ? 'La IA de Google está saturada ahora mismo. Espera un minuto y vuelve a intentarlo.' : 'La IA no ha podido procesarlo: ' + last });
}

