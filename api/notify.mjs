// Función de servidor (Vercel): cuando alguien guarda un entreno de hoy, avisa al resto del grupo que aún no ha entrenado.
// La clave privada VAPID va en la variable de entorno VAPID_PRIVATE_KEY (Vercel → Settings → Environment Variables).
import crypto from 'node:crypto';

const SUPABASE_URL = 'https://vscbkqrzadavzjnhzgwv.supabase.co';
const SUPABASE_KEY = 'sb_publishable__qpvLM1bovHo6FKJ8R4E8Q_T9I8X7tj';
export const VAPID_PUBLIC = 'BG-2kLwXjFtyZ1rZrfTPjzDQdmXMXPbEu-zi3jmLtWGMec3EPIALSbaUMh4x-psD2oqZbsXn5qkkIwKfj8PR-cU';
const SUBJECT = 'mailto:noreply@enmovimientoaprendo.app';

const b64u = (b) => Buffer.from(b).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
const unb64u = (s) => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');

function vapidJwt(aud, privB64u) {
  const pub = unb64u(VAPID_PUBLIC);
  const key = crypto.createPrivateKey({ key: { kty: 'EC', crv: 'P-256', d: privB64u, x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33, 65)) }, format: 'jwk' });
  const head = b64u(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const body = b64u(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SUBJECT }));
  const sig = crypto.sign('sha256', Buffer.from(`${head}.${body}`), { key, dsaEncoding: 'ieee-p1363' });
  return `${head}.${body}.${b64u(sig)}`;
}

const hkdf = (salt, ikm, info, len) => Buffer.from(crypto.hkdfSync('sha256', ikm, salt, info, len));

// Cifrado aes128gcm (RFC 8291)
export function encrypt(sub, payload) {
  const uaPub = unb64u(sub.keys.p256dh), auth = unb64u(sub.keys.auth);
  const ecdh = crypto.createECDH('prime256v1'); ecdh.generateKeys();
  const asPub = ecdh.getPublicKey(), shared = ecdh.computeSecret(uaPub);
  const ikm = hkdf(auth, shared, Buffer.concat([Buffer.from('WebPush: info\0'), uaPub, asPub]), 32);
  const salt = crypto.randomBytes(16);
  const cek = hkdf(salt, ikm, Buffer.from('Content-Encoding: aes128gcm\0'), 16);
  const nonce = hkdf(salt, ikm, Buffer.from('Content-Encoding: nonce\0'), 12);
  const c = crypto.createCipheriv('aes-128-gcm', cek, nonce);
  const ct = Buffer.concat([c.update(Buffer.concat([Buffer.from(payload), Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const rs = Buffer.alloc(4); rs.writeUInt32BE(4096);
  return Buffer.concat([salt, rs, Buffer.from([asPub.length]), asPub, ct]);
}

async function send(sub, payload, priv) {
  const u = new URL(sub.endpoint);
  const r = await fetch(sub.endpoint, {
    method: 'POST',
    headers: { TTL: '43200', Urgency: 'normal', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', Authorization: `vapid t=${vapidJwt(u.origin, priv)}, k=${VAPID_PUBLIC}` },
    body: encrypt(sub, payload),
  });
  return r.status;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  const priv = process.env.VAPID_PRIVATE_KEY;
  if (!priv) return res.status(200).json({ sent: 0, note: 'Falta VAPID_PRIVATE_KEY' });
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'Inicia sesión de nuevo.' });
  const H = { apikey: SUPABASE_KEY, Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  const t = await fetch(`${SUPABASE_URL}/rest/v1/rpc/push_targets`, { method: 'POST', headers: H, body: '{}' });
  if (!t.ok) return res.status(t.status).json({ error: 'No se pudo leer a quién avisar.' });
  const targets = await t.json();
  let sent = 0;
  await Promise.all(targets.map(async (x) => {
    const payload = JSON.stringify({ title: `${x.who} ya ha entrenado 💪`, body: 'Mira su entreno. ¿Y tú, hoy no entrenas?', url: '/?ver=grupo', tag: 'grupo-hoy' });
    try {
      const st = await send(x.sub, payload, priv);
      if (st >= 200 && st < 300) sent++;
      else if (st === 404 || st === 410) await fetch(`${SUPABASE_URL}/rest/v1/rpc/push_drop`, { method: 'POST', headers: H, body: JSON.stringify({ e: x.endpoint }) });
    } catch {}
  }));
  return res.status(200).json({ sent });
}
