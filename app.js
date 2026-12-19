import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

const sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
const $app = document.getElementById('app');
// ---------- Iconos propios (SVG, sin emojis) ----------
const sv = (d, w = 2) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const G = {
  run: sv('<circle cx="14" cy="4.5" r="2"/><path d="M7 21l3.5-6 3 2.2V21M10.5 15l1.2-5.2 4.3 2.2 3-1M5.5 12.2l3.5-3.4 3 .9"/>'),
  bolt: sv('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
  road: sv('<path d="M4 21 9 3M20 21 15 3M12 6v2M12 11v2M12 16v2"/>'),
  wave: sv('<path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0M2 18c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/>'),
  hybrid: sv('<path d="M6.5 6.5 17.5 17.5M3 10l7-7M14 21l7-7M2 14l2 2M20 8l2 2M8 2l2 2M14 20l2 2"/>'),
  timer: sv('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>'),
  flame: sv('<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6.5-4-10-2 2-3 3.5-3 6-1.5-1-2.5-2.5-2.5-4C6.5 9.5 5 12 5 15c0 4.3 3 7 7 7z"/>'),
  dumbbell: sv('<path d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12"/>'),
  mic: sv('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>'),
  stop: sv('<rect x="6" y="6" width="12" height="12" rx="2.5"/>'),
  camera: sv('<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h2l1.5-2h6l1.5 2h2A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="3.5"/>'),
  copy: sv('<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8"/>'),
  spark: sv('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>'),
  trophy: sv('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>'),
  upload: sv('<path d="M12 16V4M7 9l5-5 5 5M4 16v2.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V16"/>'),
  check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 3),
  x: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  up: sv('<path d="M12 19V5M6 11l6-6 6 6"/>', 2.5),
  retry: sv('<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.3L3 16M3 21v-5h5"/>'),
  ruler: sv('<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>'),
  dot: '<span class="ic-dot"></span>',
};
const rpeBadge = (n) => (n ? `<span class="rpe-b" style="--p:${n * 10}%;--h:${130 - n * 13}">${n}</span>` : '');
const medalB = (n) => `<span class="md md${n <= 3 ? n : 0}">${n}</span>`;


// ---------- Estado ----------
const S = {
  session: null, me: null, tab: 'hoy',
  tests: [], profiles: [], plan: [], records: [], sessions: [], qOff: 0, run: (() => { try { return localStorage.getItem('ema-run') === '1'; } catch { return false; } })(),
  calMode: 'semana', selDay: iso(new Date()), monthRef: firstOfMonth(new Date()),
  rankTest: null, authMode: 'login',
};

// ---------- Utilidades ----------
function iso(d) { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); }
function parseDay(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parseDay(s); d.setDate(d.getDate() + n); return iso(d); }
function firstOfMonth(d) { return iso(new Date(d.getFullYear(), d.getMonth(), 1)); }
function mondayOf(s) { const d = parseDay(s); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return iso(d); }
const DOW = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const MONTHS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function niceDate(s) {
  const d = parseDay(s); const t = iso(new Date());
  if (s === t) return 'Hoy'; if (s === addDays(t, 1)) return 'Mañana'; if (s === addDays(t, -1)) return 'Ayer';
  return d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
}
function shortDate(s) { return parseDay(s).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: '2-digit' }); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function fmtVal(v, kind) {
  v = Number(v);
  if (kind === 'time') {
    const h = Math.floor(v / 3600), m = Math.floor((v % 3600) / 60), s = Math.round(v % 60);
    return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
  }
  if (kind === 'reps') return `${v} reps`;
  if (kind === 'kg') return `${v} kg`;
  if (kind === 'distance') return v >= 1000 ? `${(v / 1000).toLocaleString('es-ES')} km` : `${v} m`;
  return String(v);
}
function parseVal(str, kind) {
  str = String(str).trim().replace(',', '.');
  if (!str) return NaN;
  if (kind === 'time') {
    const parts = str.split(/[:'´’]/).map(Number);
    if (parts.some(isNaN)) return NaN;
    if (parts.length === 1) return parts[0] * 60;            // "22" → 22 min
    return parts.reduce((acc, p) => acc * 60 + p, 0);       // "22:30" / "1:01:04"
  }
  return Number(str);
}
const better = (t, a, b) => (t.lower_is_better ? a < b : a > b);

function toast(msg) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
  document.body.appendChild(el); setTimeout(() => el.remove(), 2200);
}

// ---------- Datos ----------
async function loadAll() {
  const uid = S.session.user.id;
  const [p, t, r] = await Promise.all([
    sb.from('profiles').select('*').order('name'),
    sb.from('tests').select('*').order('name'),
    sb.from('records').select('*').order('day', { ascending: true }),
  ]);
  S.profiles = p.data || []; S.tests = t.data || []; S.records = r.data || [];
  S.me = S.profiles.find((x) => x.id === uid) || { id: uid, name: S.session.user.email, is_admin: false };
  const ses = await sb.from('sessions').select('*').eq('user_id', uid).order('day', { ascending: false }).order('id', { ascending: false }).limit(300);
  S.sessions = ses.data || [];
  await loadPlan();
  await applySeeds();
  try { localStorage.setItem('ema-snap-' + uid, JSON.stringify({ profiles: S.profiles, tests: S.tests, records: S.records, sessions: S.sessions, plan: S.plan })); } catch {}
}
// Marcas que Claude deja preparadas para cargarse solas en la cuenta correspondiente (una sola vez)
const SEEDS = [
  { email: 'preparadoreducacionfisica@gmail.com', test: 'Maratón', kind: 'time', value: 13329, day: '2025-12-07', note: 'Maratón Valencia 2025 · media en 1:46:25' },
];
async function applySeeds() {
  const mine = SEEDS.filter((x) => (S.me.email || S.session.user.email || '').toLowerCase() === x.email);
  for (const x of mine) {
    let t = S.tests.find((z) => z.name === x.test);
    if (!t) { const r = await sb.from('tests').insert({ name: x.test, kind: x.kind, lower_is_better: true, created_by: S.me.id }).select().single(); if (r.error) continue; t = r.data; S.tests.push(t); }
    if (S.records.some((r) => r.user_id === S.me.id && r.test_id === t.id && Number(r.value) === x.value)) continue;
    const r = await sb.from('records').insert({ user_id: S.me.id, test_id: t.id, value: x.value, day: x.day, note: x.note }).select().single();
    if (!r.error) { S.records.push(r.data); S.records.sort((a, b) => a.day.localeCompare(b.day)); }
  }
}
async function loadPlan() {
  const from = addDays(iso(new Date()), -62), to = addDays(iso(new Date()), 120);
  const { data } = await sb.from('plan_items').select('*').eq('user_id', S.me.id).gte('day', from).lte('day', to).order('day').order('id');
  S.plan = data || [];
}
const testById = (id) => S.tests.find((t) => t.id === id);
const nameOf = (uid) => (S.profiles.find((p) => p.id === uid)?.name) || 'Alguien';

// Mejor marca por (usuario, prueba)
function bests(uid) {
  const out = new Map();
  for (const r of S.records) {
    if (uid && r.user_id !== uid) continue;
    const t = testById(r.test_id); if (!t) continue;
    const k = `${r.user_id}|${r.test_id}`; const cur = out.get(k);
    if (!cur || better(t, Number(r.value), Number(cur.value))) out.set(k, r);
  }
  return out;
}

// ---------- Iconos ----------
const I = {
  hoy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  rec: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg>',
  ses: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="14" cy="4" r="2"/><path d="M7 21l3-6 3 2v5M10 15l1-5 4 2 3-1M6 12l3-3 3 1"/></svg>',
  rank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V12M12 20V4M20 20v-6"/></svg>',
  admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
};

// ---------- Render principal ----------
function render() {
  if (!S.session) return renderAuth();
  const tabs = [['hoy', 'Hoy', I.hoy], ['cal', 'Agenda', I.cal], ['ses', 'Entrenos', I.ses], ['rec', 'Récords', I.rec], ['rank', 'Ranking', I.rank]];
  if (S.me?.is_admin) tabs.push(['admin', 'Planes', I.admin]);
  let body = '';
  if (S.tab === 'hoy') body = viewHoy();
  if (S.tab === 'cal') body = viewCal();
  if (S.tab === 'rec') body = viewRec();
  if (S.tab === 'ses') body = viewSes();
  if (S.tab === 'rank') body = viewRank();
  if (S.tab === 'admin') body = viewAdmin();
  const modeBar = `<div class="modebar"><button data-act="set-mode" data-r="0" class="${S.run ? '' : 'on'}">Todo</button><button data-act="set-mode" data-r="1" class="${S.run ? 'on' : ''}">${G.run}Run</button></div>`;
  document.body.classList.toggle('run-mode', S.run);
  $app.innerHTML = modeBar + body + `<nav class="tabs"><div class="in">${tabs.map(([k, l, ic]) =>
    `<button data-tab="${k}" class="${S.tab === k ? 'on' : ''}">${ic}${l}</button>`).join('')}</div></nav>`
    + (S.tab === 'rec' || S.tab === 'hoy' ? `<button class="btn fab" data-act="new-record">+ Marca</button>` : '');
}

function itemCard(it) {
  return `<div class="card row ${it.done ? 'done' : ''}">
    ${it.kind === 'descanso' ? '<div style="width:30px"></div>' : `<button class="check ${it.done ? 'on' : ''}" data-act="toggle" data-id="${it.id}">${it.done ? G.check : ''}</button>`}
    <div class="grow">
      <div class="row" style="gap:8px"><span class="title" style="font-weight:700">${esc(it.title)}</span>${it.kind !== 'entreno' ? `<span class="pill ${it.kind}">${esc(it.kind)}</span>` : ''}</div>
      ${it.details ? `<div class="details">${esc(it.details)}</div>` : ''}
    </div><button class="link small" data-act="del-item" data-id="${it.id}" style="color:var(--muted);align-self:flex-start">${G.x}</button></div>`;
}

const QUOTES = [
  ['Primero tienes que ser constante para luego poder ser excepcional.', 'Alex Hormozi'],
  ['No necesitas ser listo. Necesitas ser constante.', 'Alex Hormozi'],
  ['El volumen anula la suerte.', 'Alex Hormozi'],
  ['Sin esfuerzo, el talento solo te lleva hasta cierto punto.', 'Gary Vaynerchuk'],
  ['El legado vale más que el dinero.', 'Gary Vaynerchuk'],
  ['La disciplina es libertad.', 'Jocko Willink'],
  ['¿Quién va a cargar los barcos?', 'David Goggins'],
  ['Cuando crees que has terminado, solo vas por el 40 % de lo que tu cuerpo es capaz.', 'David Goggins'],
  ['Stay hard.', 'David Goggins'],
  ['Odié cada minuto de entrenamiento, pero me dije: no abandones. Sufre ahora y vive el resto de tu vida como un campeón.', 'Muhammad Ali'],
  ['Ningún ser humano tiene límites.', 'Eliud Kipchoge'],
  ['Todos sufrimos una de dos cosas: el dolor de la disciplina o el dolor del arrepentimiento.', 'Jim Rohn'],
  ['Las últimas tres o cuatro repeticiones son las que hacen crecer el músculo.', 'Arnold Schwarzenegger'],
];
function quoteOfDay() { const d = parseDay(iso(new Date())); const n = Math.floor(d.getTime() / 864e5); const k = n + S.qOff; return QUOTES[((k % QUOTES.length) + QUOTES.length) % QUOTES.length]; }
function streak() {
  const doneDays = new Set(S.plan.filter((i) => i.done).map((i) => i.day));
  let d = iso(new Date()), n = 0; if (!doneDays.has(d)) d = addDays(d, -1);
  while (doneDays.has(d)) { n++; d = addDays(d, -1); }
  return n;
}
const RUN_TYPES = ['rodaje', 'series', 'larga', 'fartlek'];
const isRunTest = (t) => t && t.kind === 'time' && /(^|\b)(\d+([.,]\d+)?\s?k(m)?|maratón|maraton|media|milla|\d+\s?m)\b/i.test(t.name) && !/hyrox|deka|wall|skierg|remo|flexion/i.test(t.name);
const visSessions = () => (S.run ? S.sessions.filter((x) => RUN_TYPES.includes(x.type)) : S.sessions);
const testKm = (t) => {
  if (!t || t.kind !== 'time' || /hyrox|deka|wall|skierg|remo|flexion|burpee/i.test(t.name)) return 0;
  if (/marat[oó]n/i.test(t.name) && !/media/i.test(t.name)) return 42.195;
  if (/media/i.test(t.name)) return 21.0975;
  const m = t.name.match(/(\d+(?:[.,]\d+)?)\s*(k|km)\b/i); if (m) return Number(m[1].replace(',', '.'));
  const mm = t.name.match(/(\d+)\s*m\b/i); if (mm) return Number(mm[1]) / 1000;
  return 0;
};
const paceOf = (t, v) => { const k = testKm(t); return k ? `${fmtVal(v / k, 'time')}/km` : ''; };
const visTest = (t) => !S.run || isRunTest(t);
function viewHoy() {
  const today = iso(new Date());
  const items = S.plan.filter((i) => i.day === today);
  const upcoming = S.plan.filter((i) => i.day > today && (i.kind === 'carrera' || i.kind === 'test')).slice(0, 4);
  const first = (S.me?.name || '').split(' ')[0];
  const mon = mondayOf(today), sun = addDays(mon, 6);
  const wk = S.plan.filter((i) => i.day >= mon && i.day <= sun && i.kind !== 'descanso');
  const wkDone = wk.filter((i) => i.done).length;
  const pbs = bests(S.me.id).size;
  const [q, who] = quoteOfDay();
  if (S.run) {
    const runs = visSessions(); const wkR = runs.filter((x) => x.day >= mon);
    const kmW = wkR.reduce((a, x) => a + sesKm(x), 0); const last = runs[0];
    const kmM = runs.filter((x) => x.day >= addDays(today, -30)).reduce((a, x) => a + sesKm(x), 0);
    const bestRun = [...bests(S.me.id).values()].filter((r) => isRunTest(testById(r.test_id))).sort((a, b) => b.day.localeCompare(a.day))[0];
    return `<div class="run-hero"><div class="rh-k">${kmW.toLocaleString('es-ES', { maximumFractionDigits: 1 })}<small>km</small></div><div class="rh-l">esta semana · ${kmM.toLocaleString('es-ES', { maximumFractionDigits: 0 })} km en 30 días</div></div>
      ${last ? `<h2>Última salida</h2>${'<div data-act="open-session" data-id="' + last.id + '" class="s3d" style="--c:' + STYPES[last.type].color + '"><div class="s3d-ic">' + STYPES[last.type].icon + '</div><div class="grow"><div class="s3d-type">' + STYPES[last.type].label + ' · ' + esc(niceDate(last.day)) + '</div><div class="s3d-title">' + esc(sessionTitle(last)) + '</div></div></div>'}` : ''}
      ${bestRun ? `<h2>Último récord</h2><div class="card row" data-act="open-test" data-id="${bestRun.test_id}"><div class="grow"><div class="muted small">${esc(testById(bestRun.test_id).name)}</div><b style="font-size:24px">${fmtVal(bestRun.value, 'time')}</b> <span class="rpace">${paceOf(testById(bestRun.test_id), bestRun.value)}</span></div><span class="muted small">${shortDate(bestRun.day)}</span></div>` : ''}
      ${upcoming.length ? `<h2>Próximas carreras</h2>${upcoming.map((i) => `<div class="card row"><div class="grow"><b>${esc(i.title)}</b><div class="muted small">${esc(niceDate(i.day))}</div></div></div>`).join('')}` : ''}
      <button class="btn block big" data-act="new-session" style="margin-top:18px">Registrar carrera</button>`;
  }
  const pct = wk.length ? Math.round((wkDone / wk.length) * 100) : 0;
  return `<div class="hero">
      <div class="brand light">EnMovimiento<b>Aprendo</b></div>
      <h1>Hola${first ? ', ' + esc(first) : ''}</h1>
      <p class="hero-date">${parseDay(today).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <div class="stats">
        <div class="stat"><span class="tile3d t-time">${G.run}</span><div class="sv">${S.sessions.filter((x) => x.day >= mon).reduce((a, x) => a + sesKm(x), 0).toLocaleString('es-ES', { maximumFractionDigits: 1 })}<small style="font-size:13px"> km</small></div><div class="sl">Esta semana</div>${wk.length ? `<div class="bar"><i style="width:${pct}%"></i></div>` : ''}</div>
        <div class="stat"><span class="tile3d t-flame">${G.flame}</span><div class="sv">${streak()}</div><div class="sl">Racha de días</div></div>
        <div class="stat"><span class="tile3d gold">${G.trophy}</span><div class="sv">${pbs}</div><div class="sl">Récords</div></div>
      </div>
    </div>
    <div class="quote"><div class="qmark">“</div><p>${esc(q)}</p><div class="row"><span class="grow">— ${esc(who)}</span><button class="qnext" data-act="next-quote">Otra ↻</button></div></div>
    <h2>Te toca hoy</h2>
    ${items.length ? items.map(itemCard).join('') : `<div class="card empty">Hoy no tienes nada planificado. Descansa o sal a disfrutar.</div>`}
    ${upcoming.length ? `<h2>Próximas citas</h2>${upcoming.map((i) => `<div class="card row"><span class="pill ${i.kind}">${esc(i.kind)}</span><div class="grow"><b>${esc(i.title)}</b><div class="muted small">${esc(niceDate(i.day))}</div></div></div>`).join('')}` : ''}`;
}

function dotsFor(day) {
  return S.plan.filter((i) => i.day === day).slice(0, 4).map((i) => `<span class="dot ${i.kind} ${i.done ? 'ok' : ''}"></span>`).join('');
}

function viewCal() {
  const today = iso(new Date());
  let grid = '';
  if (S.calMode === 'semana') {
    const mon = mondayOf(S.selDay);
    grid = `<div class="mhead"><button data-act="wk" data-n="-7">‹</button><b>${shortDate(mon)} – ${shortDate(addDays(mon, 6))}</b><button data-act="wk" data-n="7">›</button></div>
      <div class="week">${[0,1,2,3,4,5,6].map((n) => { const d = addDays(mon, n);
        return `<div class="wday ${d === S.selDay ? 'sel' : ''} ${d === today ? 'today' : ''}" data-act="day" data-d="${d}"><div class="d">${DOW[n]}</div><div class="n">${parseDay(d).getDate()}</div><div class="dots">${dotsFor(d)}</div></div>`; }).join('')}</div>`;
  } else {
    const m0 = parseDay(S.monthRef), start = mondayOf(S.monthRef);
    let cells = DOW.map((d) => `<div class="h">${d}</div>`).join('');
    for (let n = 0; n < 42; n++) {
      const d = addDays(start, n); const dd = parseDay(d);
      if (n >= 35 && dd.getMonth() !== m0.getMonth()) break;
      cells += `<div class="mday ${dd.getMonth() !== m0.getMonth() ? 'out' : ''} ${d === today ? 'today' : ''} ${d === S.selDay ? 'sel' : ''}" data-act="day" data-d="${d}">${dd.getDate()}<div class="dots">${dotsFor(d)}</div></div>`;
    }
    grid = `<div class="mhead"><button data-act="mo" data-n="-1">‹</button><b style="text-transform:capitalize">${MONTHS[m0.getMonth()]} ${m0.getFullYear()}</b><button data-act="mo" data-n="1">›</button></div><div class="month">${cells}</div>`;
  }
  const items = S.plan.filter((i) => i.day === S.selDay);
  return `<h1>Calendario</h1>
    <div class="seg"><button data-act="mode" data-m="semana" class="${S.calMode === 'semana' ? 'on' : ''}">Semana</button><button data-act="mode" data-m="mes" class="${S.calMode === 'mes' ? 'on' : ''}">Mes</button></div>
    ${grid}
    <div class="legend"><span><i class="dot"></i>Entreno</span><span><i class="dot carrera"></i>Carrera</span><span><i class="dot test"></i>Test de récord</span><span><i class="dot descanso"></i>Descanso</span></div>
    <h2 style="text-transform:capitalize">${esc(niceDate(S.selDay))}</h2>
    ${items.length ? items.map(itemCard).join('') : `<div class="card empty">Nada planificado este día.</div>`}
    <button class="btn block ghost" data-act="new-item">+ Añadir entreno este día</button>`;
}

const ICON = { time: G.timer, reps: G.bolt, kg: G.dumbbell, distance: G.ruler };
function viewRec() {
  const mine = [...bests(S.me.id).values()].filter((r) => visTest(testById(r.test_id)));
  const cards = mine.map((r) => {
    const t = testById(r.test_id);
    const hist = S.records.filter((x) => x.user_id === S.me.id && x.test_id === r.test_id);
    const first = hist[0];
    let trend = '';
    if (hist.length > 1 && first.id !== r.id) trend = `${G.up} ${fmtVal(Math.abs(Number(r.value) - Number(first.value)), t.kind === 'time' ? 'time' : t.kind)} de mejora`;
    const rank = [...bests().values()].filter((x) => x.test_id === t.id).sort((a, b) => (t.lower_is_better ? a.value - b.value : b.value - a.value)).findIndex((x) => x.user_id === S.me.id) + 1;
    return { t, r, trend, n: hist.length, rank };
  }).sort((a, b) => b.r.day.localeCompare(a.r.day));
  const latest = cards[0];
  const rest = cards.slice(1).sort((a, b) => a.t.name.localeCompare(b.t.name, 'es'));
  const medal = (n) => medalB(n);
  return `<h1>Mis récords</h1><p class="sub">Tu sala de trofeos. Toca una marca para ver su evolución.</p>
    ${latest ? `<div class="pb-hero" data-act="open-test" data-id="${latest.t.id}">
        <div class="pb-tag">Último récord</div>
        <div class="pb-name"><span class="tile3d gold">${ICON[latest.t.kind] || ''}</span>${esc(latest.t.name)}</div>
        <div class="pb-val">${fmtVal(latest.r.value, latest.t.kind)}</div>${paceOf(latest.t, latest.r.value) ? `<div class="rpace gold">${paceOf(latest.t, latest.r.value)}</div>` : ''}
        <div class="pb-meta">${shortDate(latest.r.day)} · ${medal(latest.rank)} en el grupo${latest.trend ? ' · ' + latest.trend : ''}</div>
      </div>` : ''}
    ${rest.length ? `<div class="grid2">${rest.map(({ t, r, trend, n, rank }) => `
      <div class="rec" data-act="open-test" data-id="${t.id}">
        <div class="rec-top"><span class="name"><span class="tile3d t-${t.kind}">${ICON[t.kind] || ''}</span>${esc(t.name)}</span><span class="medal">${medal(rank)}</span></div>
        <div class="val">${fmtVal(r.value, t.kind)}</div>${paceOf(t, r.value) ? `<div class="rpace">${paceOf(t, r.value)}</div>` : ''}
        <div class="when">${shortDate(r.day)} · ${n} registro${n > 1 ? 's' : ''}</div>${trend ? `<div class="trend">${trend}</div>` : ''}
      </div>`).join('')}</div>` : ''}
    ${!cards.length ? `<div class="card empty">Aún no tienes marcas.<br>Pulsa <b>+ Marca</b> para registrar la primera.</div>` : ''}`;
}

function viewRank() {
  const used = S.tests.filter((t) => visTest(t) && S.records.some((r) => r.test_id === t.id));
  if (!used.length) return `<h1>Ranking</h1><div class="card empty">Todavía nadie ha registrado marcas.</div>`;
  if (!S.rankTest || !used.find((t) => t.id === S.rankTest)) S.rankTest = used[0].id;
  const t = testById(S.rankTest);
  const rows = [...bests().values()].filter((r) => r.test_id === t.id)
    .sort((a, b) => (t.lower_is_better ? a.value - b.value : b.value - a.value));
  const lead = rows[0];
  const ini = (uid) => esc((nameOf(uid) || '?').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase());
  const podium = [rows[1], rows[0], rows[2]].map((r, i) => r ? `<div class="pod p${[2, 1, 3][i]} ${r.user_id === S.me.id ? 'mine' : ''}">
      <div class="av">${ini(r.user_id)}</div><div class="pn">${esc(nameOf(r.user_id).split(' ')[0])}</div>
      <div class="pv">${fmtVal(r.value, t.kind)}</div>${paceOf(t, r.value) ? `<div class="ppace">${paceOf(t, r.value)}</div>` : ''}<div class="block">${medalB([2, 1, 3][i])}</div></div>` : '<div class="pod empty"></div>').join('');
  const gap = (r) => { const d = Math.abs(Number(r.value) - Number(lead.value)); return d ? `+${fmtVal(d, t.kind === 'time' ? 'time' : t.kind)}` : ''; };
  return `<h1>Ranking</h1><p class="sub">La mejor marca de cada uno. Que empiece el pique.</p>
    <div class="chips">${used.map((x) => `<button class="chip ${x.id === t.id ? 'on' : ''}" data-act="rank-pick" data-id="${x.id}">${esc(x.name)}</button>`).join('')}</div>
    <div class="podium">${podium}</div>
    ${rows.length > 3 ? `<div class="card">${rows.slice(3).map((r, i) => `
      <div class="rank-row"><div class="pos">${i + 4}</div>
        <div class="grow ${r.user_id === S.me.id ? 'me' : ''}">${esc(nameOf(r.user_id))}${r.user_id === S.me.id ? ' (tú)' : ''}<div class="muted small">${shortDate(r.day)}</div></div>
        <div style="text-align:right"><b>${fmtVal(r.value, t.kind)}</b><div class="muted small">${[paceOf(t, r.value), gap(r)].filter(Boolean).join(' · ')}</div></div></div>`).join('')}</div>` : ''}`;
}

function viewAdmin() {
  return `<h1>Cargar planes</h1><p class="sub">Pega aquí el plan que te prepara Claude y elige para quién es.</p>
    <label>Persona</label>
    <select id="adm-user">${S.profiles.map((p) => `<option value="${p.id}">${esc(p.name)} · ${esc(p.email || '')}</option>`).join('')}</select>
    <label>Plan (texto de Claude)</label>
    <textarea id="adm-json" rows="10" placeholder='[{"fecha":"2026-12-21","tipo":"entreno","titulo":"Rodaje suave","detalle":"8 km Z2"}]'></textarea>
    <label class="row" style="gap:8px;color:var(--ink);font-weight:500"><input type="checkbox" id="adm-replace" checked style="width:auto"> Sustituir lo que ya hubiera esos días</label>
    <button class="btn block" data-act="import" style="margin-top:12px">Cargar plan</button>
    <div id="adm-msg"></div>
    <h2>Personas en la app</h2>
    <div class="card">${S.profiles.map((p) => `<div class="rank-row"><div class="grow">${esc(p.name)}<div class="muted small">${esc(p.email || '')}</div></div>${p.is_admin ? '<span class="pill">admin</span>' : ''}</div>`).join('')}</div>
    <p class="muted small">Para que alguien aparezca aquí, tiene que entrar una vez en la app y crear su cuenta.</p>`;
}

// ---------- Hojas (modales) ----------
function sheet(html) {
  const bg = document.createElement('div'); bg.className = 'sheet-bg';
  bg.innerHTML = `<div class="sheet">${html}</div>`;
  bg.addEventListener('click', (e) => { if (e.target === bg) bg.remove(); });
  document.body.appendChild(bg); return bg;
}

function openRecordForm(presetTestId) {
  const opts = S.tests.map((t) => `<option value="${t.id}" ${t.id === presetTestId ? 'selected' : ''}>${esc(t.name)}</option>`).join('');
  const bg = sheet(`<h3>Nueva marca</h3><p class="muted small">Si es tu mejor marca, se destacará sola.</p>
    <label>Prueba</label><select id="f-test">${opts}<option value="new">+ Otra prueba…</option></select>
    <div id="f-new" style="display:none"><label>Nombre de la prueba</label><input id="f-name" placeholder="Ej.: Workout Murph">
      <label>Se mide en</label><select id="f-kind"><option value="time">Tiempo (menos es mejor)</option><option value="reps">Repeticiones (más es mejor)</option><option value="kg">Kilos (más es mejor)</option><option value="distance">Metros (más es mejor)</option></select></div>
    <label id="f-vlabel">Resultado</label><input id="f-val" inputmode="decimal" autocomplete="off">
    <label>Fecha</label><input id="f-day" type="date" value="${iso(new Date())}">
    <label>Nota (opcional)</label><input id="f-note" placeholder="Ej.: Hyrox Valencia, con calor">
    <div id="f-err" class="err"></div>
    <button class="btn block" id="f-save" style="margin-top:16px">Guardar</button>`);
  const $t = bg.querySelector('#f-test'), $new = bg.querySelector('#f-new'), $v = bg.querySelector('#f-val'), $k = bg.querySelector('#f-kind');
  const kindNow = () => ($t.value === 'new' ? $k.value : testById(Number($t.value))?.kind);
  const hint = () => { const k = kindNow();
    $v.placeholder = k === 'time' ? 'mm:ss o h:mm:ss (ej. 22:30)' : k === 'reps' ? 'Repeticiones (ej. 42)' : k === 'kg' ? 'Kilos (ej. 120)' : 'Metros (ej. 5000)';
    $new.style.display = $t.value === 'new' ? 'block' : 'none'; };
  $t.addEventListener('change', hint); $k.addEventListener('change', hint); hint();
  bg.querySelector('#f-save').addEventListener('click', async () => {
    const err = bg.querySelector('#f-err'); err.textContent = '';
    let test = testById(Number($t.value));
    if ($t.value === 'new') {
      const name = bg.querySelector('#f-name').value.trim(); if (!name) return (err.textContent = 'Ponle nombre a la prueba.');
      const kind = $k.value;
      const { data, error } = await sb.from('tests').insert({ name, kind, lower_is_better: kind === 'time', created_by: S.me.id }).select().single();
      if (error) return (err.textContent = error.code === '23505' ? 'Esa prueba ya existe en la lista.' : 'No se pudo crear la prueba.');
      S.tests.push(data); test = data;
    }
    const value = parseVal($v.value, test.kind);
    if (!isFinite(value) || value <= 0) return (err.textContent = 'Revisa el resultado.');
    const prevBest = bests(S.me.id).get(`${S.me.id}|${test.id}`);
    const { data, error } = await sb.from('records').insert({ user_id: S.me.id, test_id: test.id, value, day: bg.querySelector('#f-day').value, note: bg.querySelector('#f-note').value.trim() || null }).select().single();
    if (error) return (err.textContent = 'No se pudo guardar. Inténtalo de nuevo.');
    S.records.push(data); S.records.sort((a, b) => a.day.localeCompare(b.day));
    bg.remove();
    toast(!prevBest || better(test, value, Number(prevBest.value)) ? '¡Nueva mejor marca!' : 'Marca guardada');
    S.tab = 'rec'; render();
  });
}

function chartSVG(hist, t) {
  if (hist.length < 2) return '';
  const W = 320, H = 150, P = 18;
  const vals = hist.map((r) => Number(r.value));
  let min = Math.min(...vals), max = Math.max(...vals); if (min === max) { min -= 1; max += 1; }
  const x = (i) => P + (i * (W - 2 * P)) / (hist.length - 1);
  // En tiempo, mejor = abajo en valor → lo pintamos arriba para que "subir" sea mejorar
  const y = (v) => { const n = (v - min) / (max - min); return t.lower_is_better ? P + n * (H - 2 * P) : H - P - n * (H - 2 * P); };
  const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <polyline points="${pts}" fill="none" stroke="#1a5cff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    ${vals.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#fff" stroke="#1a5cff" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`).join('')}
  </svg><p class="muted small" style="margin:4px 0 0">Hacia arriba = mejor</p>`;
}

function openTest(testId) {
  const t = testById(testId);
  const hist = S.records.filter((r) => r.user_id === S.me.id && r.test_id === testId);
  const best = bests(S.me.id).get(`${S.me.id}|${testId}`);
  const bg = sheet(`<h3>${esc(t.name)}</h3><p class="muted small">Mejor marca: <b style="color:var(--ink)">${fmtVal(best.value, t.kind)}</b> · ${hist.length} registro${hist.length > 1 ? 's' : ''}</p>
    ${chartSVG(hist, t)}
    <h2>Historial</h2>
    <div class="card">${[...hist].reverse().map((r) => `<div class="rank-row"><div class="grow"><b>${fmtVal(r.value, t.kind)}</b>${paceOf(t, r.value) ? ` <span class="muted small">${paceOf(t, r.value)}</span>` : ''}${r.id === best.id ? ' <span class="pill">PB</span>' : ''}<div class="muted small">${shortDate(r.day)}${r.note ? ' · ' + esc(r.note) : ''}</div></div><button class="link" data-del="${r.id}" style="color:var(--muted)">Borrar</button></div>`).join('')}</div>
    <button class="btn block ghost" id="add-here">+ Añadir marca de ${esc(t.name)}</button>`);
  bg.querySelector('#add-here').addEventListener('click', () => { bg.remove(); openRecordForm(testId); });
  bg.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', async () => {
    if (!confirm('¿Borrar esta marca?')) return;
    const id = Number(b.dataset.del);
    const { error } = await sb.from('records').delete().eq('id', id);
    if (error) return toast('No se pudo borrar');
    S.records = S.records.filter((r) => r.id !== id); bg.remove(); render();
  }));
}

function openItemForm(day) {
  const bg = sheet(`<h3>Nuevo entreno</h3><p class="muted small" style="text-transform:capitalize">${esc(niceDate(day))}</p>
    <label>Qué toca</label><input id="i-title" placeholder="Ej.: Rodaje suave 8 km">
    <label>Tipo</label><select id="i-kind"><option value="entreno">Entreno</option><option value="carrera">Carrera</option><option value="test">Test de récord</option><option value="descanso">Descanso</option></select>
    <label>Detalles (opcional)</label><textarea id="i-det" rows="3" placeholder="Series, ritmos, estaciones…"></textarea>
    <label>Fecha</label><input id="i-day" type="date" value="${day}">
    <div id="i-err" class="err"></div>
    <button class="btn block" id="i-save" style="margin-top:16px">Guardar</button>`);
  bg.querySelector('#i-save').addEventListener('click', async () => {
    const title = bg.querySelector('#i-title').value.trim(); const err = bg.querySelector('#i-err');
    if (!title) return (err.textContent = 'Escribe qué toca.');
    const row = { user_id: S.me.id, day: bg.querySelector('#i-day').value, kind: bg.querySelector('#i-kind').value, title, details: bg.querySelector('#i-det').value.trim() || null };
    const { data, error } = await sb.from('plan_items').insert(row).select().single();
    if (error) return (err.textContent = 'No se pudo guardar.');
    S.plan.push(data); S.plan.sort((a, b) => a.day.localeCompare(b.day) || a.id - b.id); S.selDay = data.day;
    bg.remove(); toast('Entreno añadido'); render();
  });
}

// ---------- Sesiones de entrenamiento (running, series, EMOM, AMRAP…) ----------
const STYPES = {
  rodaje: { label: 'Rodaje', icon: G.run, color: '#4f7dff' },
  series: { label: 'Series', icon: G.bolt, color: '#f43f5e' },
  larga: { label: 'Tirada larga', icon: G.road, color: '#8b5cf6' },
  fartlek: { label: 'Fartlek', icon: G.wave, color: '#06b6d4' },
  hibrido: { label: 'Híbrido', icon: G.hybrid, color: '#10b981' },
  emom: { label: 'EMOM', icon: G.timer, color: '#f59e0b' },
  amrap: { label: 'AMRAP', icon: G.flame, color: '#f97316' },
  fuerza: { label: 'Fuerza / Otro', icon: G.dumbbell, color: '#94a3b8' },
};

const pace = (secs, km) => (km > 0 && secs > 0 ? `${fmtVal(secs / km, 'time')}/km` : '—');
const parseTimes = (str) => String(str || '').split(/[\s,;]+/).map((x) => parseVal(x, 'time')).filter((x) => isFinite(x) && x > 0);

function sessionMetrics(x) {
  const d = x.data || {};
  if (x.type === 'rodaje' || x.type === 'larga') return [['Distancia', `${d.km} km`], ['Tiempo', fmtVal(d.secs, 'time')], ['Ritmo', pace(d.secs, d.km)]];
  if (x.type === 'series') {
    const t = d.times || [], avg = t.length ? t.reduce((a, b) => a + b, 0) / t.length : 0;
    const best = t.length ? Math.min(...t) : 0, km = (d.dist * d.reps) / 1000;
    return [['Series', `${d.reps} × ${d.dist} m`], ['Media', avg ? fmtVal(avg, 'time') : '—'], ['Mejor', best ? fmtVal(best, 'time') : '—'],
      ['Ritmo medio', avg ? pace(avg, d.dist / 1000) : '—'], ['Volumen', `${km.toLocaleString('es-ES')} km`], ['Recuperación', d.rest || '—']];
  }
  if (x.type === 'fartlek') return [['Distancia', d.km ? `${d.km} km` : '—'], ['Tiempo', d.secs ? fmtVal(d.secs, 'time') : '—'], ['Ritmo', d.km && d.secs ? pace(d.secs, d.km) : '—'], ['Cambios', d.changes || '—'], ['Estructura', d.detail || '—']];
  if (x.type === 'hibrido') return [['Rondas', d.rounds || 1], ['Bloques', (d.blocks || []).length], ['Tiempo', d.secs ? fmtVal(d.secs, 'time') : '—'], ['Carrera', d.km ? `${d.km} km` : '—']];
  if (x.type === 'emom') { const ev = emomEvery(d); const tot = Math.floor(d.min / ev);
    return [['Cada', `${ev} min`], ['Duración', `${d.min} min`], ['Rondas', `${d.rounds ?? tot}/${tot}`], ['Trabajo', d.work || '—']]; }
  if (x.type === 'amrap') return [['Duración', `${d.min} min`], ['Resultado', `${d.rounds || 0} rondas${d.reps ? ' + ' + d.reps + ' reps' : ''}`], ['Trabajo', d.work || '—']];
  const fb = splitBlocks(d.title);
  return [fb.rounds > 1 ? ['Rondas', fb.rounds] : null, fb.blocks.length > 1 ? ['Bloques', fb.blocks.length] : null, d.min ? ['Duración', `${d.min} min`] : null].filter(Boolean);
}
function splitBlocks(text) {
  let t = String(text || '').trim(), rounds = 1;
  const m = t.match(/^(\d+)\s*(rondas?|vueltas?|rounds?|x)\s*[:\-–]?\s*(?:de\s*)?/i);
  if (m) { rounds = Number(m[1]); t = t.slice(m[0].length); }
  const blocks = t.split(/\s*(?:,|;|\n|\+)\s*|\s+y\s+(?=\d)/).map((b) => b.trim()).filter(Boolean);
  return { rounds, blocks };
}
function sessionTitle(x) {
  const d = x.data || {};
  if (x.type === 'rodaje' || x.type === 'larga') return `${d.km} km · ${pace(d.secs, d.km)}`;
  if (x.type === 'series') return `${d.reps} × ${d.dist} m`;
  if (x.type === 'emom') { const ev = emomEvery(d); return `${ev > 1 ? 'E' + ev + 'MOM' : 'EMOM'} ${d.min}' · ${d.rounds ?? Math.floor(d.min / ev)} rondas`; }
  if (x.type === 'fartlek') return d.km ? `${d.km} km${d.secs ? ' · ' + pace(d.secs, d.km) : ''}` : (d.secs ? fmtVal(d.secs, 'time') : 'Fartlek');
  if (x.type === 'hibrido') return d.name || `${d.rounds || 1} ronda${(d.rounds || 1) > 1 ? 's' : ''} · ${(d.blocks || []).length} bloques${d.secs ? ' · ' + fmtVal(d.secs, 'time') : ''}`;
  if (x.type === 'amrap') return `AMRAP ${d.min}' · ${d.rounds || 0} rondas`;
  const fb = splitBlocks(d.title);
  if (fb.blocks.length > 2) return `${fb.rounds > 1 ? fb.rounds + ' rondas · ' : ''}${fb.blocks.length} bloques`;
  const tt = d.title || 'Sesión'; return tt.length > 42 ? tt.slice(0, 40) + '…' : tt;
}

const runKm = (blocks) => blocks.filter(isRun).reduce((a, b) => { const m = b.match(/(\d+(?:[.,]\d+)?)\s*(km|m)\b/i); if (!m) return a; const v = Number(m[1].replace(',', '.')); return a + (m[2].toLowerCase() === 'km' ? v : v / 1000); }, 0);
function runTitle(x) {
  const d = x.data || {};
  if (['rodaje', 'larga', 'fartlek'].includes(x.type) && d.km) return (x.note && x.note.length < 34 ? x.note : `${d.km.toLocaleString('es-ES')} km`);
  return '';
}
function runStats(x) {
  const d = x.data || {}; let a = [];
  if (['rodaje', 'larga', 'fartlek'].includes(x.type) && d.km && d.secs) a = [[fmtVal(d.secs, 'time'), 'tiempo'], [fmtVal(d.secs / d.km, 'time'), '/km']];
  else if (x.type === 'series' && d.times?.length) { const avg = d.times.reduce((p, c) => p + c, 0) / d.times.length;
    a = [[fmtVal(d.times.reduce((p, c) => p + c, 0), 'time'), 'en series'], [fmtVal(avg / (d.dist / 1000), 'time'), '/km']]; if (d.dist !== 1000) a.push([fmtVal(avg, 'time'), 'media serie']); }
  return a.length ? `<div class="rstats">${a.map(([v, l], i) => `<span class="${i === 1 ? 'pace' : ''}"><b>${v}</b>${l}</span>`).join('')}</div>` : '';
}
const sesKm = (x) => (x.type === 'series' ? (x.data.dist * x.data.reps) / 1000 : Number(x.data.km || 0));
const sesMin = (x) => (x.data.secs ? x.data.secs / 60 : Number(x.data.min || 0));
const isRun = (b) => /\b(km|m)\b.*\b(run|carrera|correr|corriendo)\b|\b(run|carrera|correr)\b|^\s*\d+([.,]\d+)?\s*(km|m)\s*$/i.test(b);
function viewSes() {
  const today = iso(new Date()), mon = mondayOf(today);
  const SES = visSessions();
  const wk = SES.filter((x) => x.day >= mon);
  const km = wk.reduce((a, x) => a + sesKm(x), 0), mins = wk.reduce((a, x) => a + sesMin(x), 0);
  const days = [0, 1, 2, 3, 4, 5, 6].map((n) => addDays(mon, n));
  const perDay = days.map((d) => SES.filter((x) => x.day === d).reduce((a, x) => a + sesMin(x) + 1, 0));
  const max = Math.max(30, ...perDay);
  const groups = []; SES.forEach((x) => { const g = groups[groups.length - 1]; if (g && g.day === x.day) g.items.push(x); else groups.push({ day: x.day, items: [x] }); });
  const card = (x) => { const t = STYPES[x.type] || STYPES.fuerza, d = x.data || {};
    const blocksOf = x.type === 'fuerza' ? splitBlocks(d.title).blocks : d.blocks;
    const chips = (x.type === 'hibrido' || (x.type === 'fuerza' && blocksOf.length > 2)) ? (blocksOf || []).slice(0, 5).map((b) => `<span class="bk ${isRun(b) ? 'run' : ''}">${esc(b)}</span>`).join('') + ((blocksOf || []).length > 5 ? `<span class="bk">+${blocksOf.length - 5}</span>` : '') : '';
    const title = x.type === 'fuerza' && (d.title || '').length > 40 ? d.title.slice(0, 38) + '…' : sessionTitle(x);
    return `<div class="s3d" data-act="open-session" data-id="${x.id}" style="--c:${t.color}">
      <div class="s3d-ic">${t.icon}</div>
      <div class="grow" style="min-width:0"><div class="s3d-type">${esc(t.label)}</div><div class="s3d-title">${esc(runTitle(x) || title)}</div>${runStats(x)}${chips ? `<div class="bks">${chips}</div>` : ''}</div>
      <div class="s3d-side">${sesKm(x) ? `<b>${sesKm(x).toLocaleString('es-ES', { maximumFractionDigits: 1 })}</b><span>km</span>` : sesMin(x) ? `<b>${Math.round(sesMin(x))}</b><span>min</span>` : ''}${x.rpe ? `<em>${rpeBadge(x.rpe)}</em>` : ''}</div></div>`; };
  return `<h1>Entrenos</h1>
    <div class="wk3d">
      <div class="wk-top"><div><div class="sv">${km.toLocaleString('es-ES', { maximumFractionDigits: 1 })}<small> km</small></div><div class="sl">Esta semana</div></div>
        <div><div class="sv">${wk.length}</div><div class="sl">Sesiones</div></div><div><div class="sv">${Math.round(mins)}<small>'</small></div><div class="sl">Minutos</div></div></div>
      <div class="wk-bars">${days.map((d, i) => `<div class="wb ${d === today ? 'today' : ''}"><i style="height:${perDay[i] ? Math.max(12, (perDay[i] / max) * 100) : 4}%"></i><span>${DOW[i]}</span></div>`).join('')}</div>
    </div>
    <div class="row"><button class="btn big grow" data-act="new-session">+ Registrar sesión</button><button class="btn ai" data-act="ai-paste">${G.mic} IA</button></div>
    <button class="link small" data-act="strava" style="display:block;margin:10px auto 0;color:#fc4c02">${G.upload} Importar actividades (Strava o CSV)</button>
    ${groups.length ? groups.map((g) => `<h2 style="text-transform:capitalize">${esc(niceDate(g.day))}</h2>${g.items.map(card).join('')}`).join('') : `<div class="card empty" style="margin-top:16px">Aún no has registrado sesiones.</div>`}
    <p class="muted small" style="text-align:center;margin-top:24px;opacity:.6">versión 29</p>`;
}

function openSessionForm() {
  let type = 'rodaje';
  const bg = sheet(`<h3>Registrar sesión</h3>
    <div class="chips" id="s-types">${Object.entries(STYPES).filter(([k]) => !S.run || RUN_TYPES.includes(k)).map(([k, t]) => `<button class="chip ${k === type ? 'on' : ''}" data-t="${k}">${t.icon} ${t.label}</button>`).join('')}</div>
    <div id="s-fields"></div>
    <div class="live" id="s-live"></div>
    <label>¿Cómo te has sentido? <b id="s-rpev">6</b>/10 <span id="s-rpee">${rpeBadge(6)}</span></label>
    <input id="s-rpe" type="range" min="1" max="10" value="6" style="padding:0">
    <label>Fecha</label><input id="s-day" type="date" value="${iso(new Date())}">
    <label>Nota (opcional)</label><input id="s-note" placeholder="Ej.: con viento, piernas cargadas…">
    <div id="s-err" class="err"></div>
    <button class="btn block big" id="s-save" style="margin-top:16px">Guardar sesión</button>`);
  const $f = bg.querySelector('#s-fields'), $live = bg.querySelector('#s-live');
  const F = {
    rodaje: `<div class="grid2"><div><label>Distancia (km)</label><input id="f-km" inputmode="decimal" placeholder="10"></div><div><label>Tiempo</label><input id="f-t" inputmode="decimal" placeholder="45:30"></div></div>`,
    larga: '',
    series: `<div class="grid2"><div><label>Nº de series</label><input id="f-reps" inputmode="numeric" placeholder="8"></div><div><label>Distancia (m)</label><input id="f-dist" inputmode="numeric" placeholder="400"></div></div>
      <label>Tiempos de cada serie</label><input id="f-times" inputmode="decimal" placeholder="1:22 1:21 1:20 1:19… (o solo la media)">
      <label>Recuperación</label><input id="f-rest" placeholder="90 s · 1' trote">`,
    emom: `<div class="grid2"><div><label>Cada (min)</label><input id="f-every" inputmode="numeric" placeholder="1" value="1"></div><div><label>Minutos totales</label><input id="f-min" inputmode="numeric" placeholder="20"></div></div>
      <label>Rondas completadas</label><input id="f-rounds" inputmode="numeric" placeholder="Si las hiciste todas, déjalo vacío">
      <label>Qué hacías cada minuto</label><input id="f-work" placeholder="12 wall balls + 10 burpees">`,
    amrap: `<div class="grid2"><div><label>Minutos</label><input id="f-min" inputmode="numeric" placeholder="15"></div><div><label>Rondas</label><input id="f-rounds" inputmode="numeric" placeholder="6"></div></div>
      <label>Reps extra</label><input id="f-reps2" inputmode="numeric" placeholder="12">
      <label>Ejercicios</label><input id="f-work" placeholder="10 KB swings + 10 box jumps + 200 m">`,
    fuerza: `<label>Qué has hecho</label><input id="f-title" placeholder="Pierna: sentadilla 5×5 a 100 kg"><label>Duración (min)</label><input id="f-min" inputmode="numeric" placeholder="60">`,
  };
  F.larga = F.rodaje;
  F.fartlek = F.rodaje + `<div class="grid2"><div><label>Nº de cambios</label><input id="f-ch" inputmode="numeric" placeholder="8"></div><div><label>Estructura</label><input id="f-det" placeholder="1' fuerte / 1' suave"></div></div>`;
  F.hibrido = `<label>Nombre (opcional)</label><input id="f-name" placeholder="Simulacro Hyrox, Murph…">
    <div class="grid2"><div><label>Rondas</label><input id="f-rounds" inputmode="numeric" placeholder="2"></div><div><label>Tiempo total</label><input id="f-t" inputmode="decimal" placeholder="38:20"></div></div>
    <label>Bloques (uno por línea)</label><textarea id="f-blocks" rows="5" placeholder="1 km run&#10;30 sentadillas&#10;500 m remo&#10;50 m burpees"></textarea>`;
  const val = (id) => bg.querySelector('#' + id)?.value?.trim() || '';
  const read = () => {
    if (type === 'rodaje' || type === 'larga') return { km: Number(val('f-km').replace(',', '.')), secs: parseVal(val('f-t'), 'time') };
    if (type === 'fartlek') return { km: Number(val('f-km').replace(',', '.')) || null, secs: parseVal(val('f-t'), 'time') || null, changes: Number(val('f-ch')) || null, detail: val('f-det') || null };
    if (type === 'hibrido') { const blocks = val('f-blocks').split('\n').map((x) => x.trim()).filter(Boolean);
      return { name: val('f-name') || null, rounds: Number(val('f-rounds')) || 1, secs: parseVal(val('f-t'), 'time') || null, blocks, km: runKm(blocks) * (Number(val('f-rounds')) || 1) || null }; }
    if (type === 'series') return { reps: Number(val('f-reps')), dist: Number(val('f-dist')), times: parseTimes(val('f-times')), rest: val('f-rest') || null };
    if (type === 'emom') { const every = Number(val('f-every')) || 1, min = Number(val('f-min'));
      return { every, min, rounds: val('f-rounds') ? Number(val('f-rounds')) : Math.floor(min / every), work: val('f-work') || null }; }
    if (type === 'amrap') return { min: Number(val('f-min')), rounds: Number(val('f-rounds')) || 0, reps: Number(val('f-reps2')) || 0, work: val('f-work') || null };
    return { title: val('f-title'), min: Number(val('f-min')) || null };
  };
  const live = () => {
    const d = read(); let h = '';
    if ((type === 'rodaje' || type === 'larga') && d.km && d.secs) h = `Ritmo: <b>${pace(d.secs, d.km)}</b>`;
    if (type === 'series' && d.reps && d.dist) {
      const t = d.times; h = `Volumen: <b>${((d.reps * d.dist) / 1000).toLocaleString('es-ES')} km</b>`;
      if (t.length) { const avg = t.reduce((a, b) => a + b, 0) / t.length; h += ` · Media <b>${fmtVal(avg, 'time')}</b> (${pace(avg, d.dist / 1000)})`; }
    }
    $live.innerHTML = h;
  };
  const paint = () => { $f.innerHTML = F[type]; bg.querySelectorAll('#s-types .chip').forEach((c) => c.classList.toggle('on', c.dataset.t === type)); live(); };
  bg.querySelector('#s-types').addEventListener('click', (e) => { const c = e.target.closest('[data-t]'); if (c) { type = c.dataset.t; paint(); } });
  $f.addEventListener('input', live);
  const $r = bg.querySelector('#s-rpe');
  $r.addEventListener('input', () => { bg.querySelector('#s-rpev').textContent = $r.value; bg.querySelector('#s-rpee').innerHTML = rpeBadge($r.value); });
  paint();
  bg.querySelector('#s-save').addEventListener('click', async () => {
    const err = bg.querySelector('#s-err'); err.textContent = '';
    const d = read();
    if ((type === 'rodaje' || type === 'larga') && !(d.km > 0 && d.secs > 0)) return (err.textContent = 'Pon distancia y tiempo.');
    if (type === 'series') {
      if (!(d.reps > 0 && d.dist > 0)) return (err.textContent = 'Pon nº de series y distancia.');
      if (d.times.length === 1 && d.reps > 1) d.times = Array(d.reps).fill(d.times[0]);
    }
    if ((type === 'emom' || type === 'amrap') && !(d.min > 0)) return (err.textContent = 'Pon los minutos.');
    if (type === 'hibrido' && !d.blocks.length) return (err.textContent = 'Añade al menos un bloque.');
    if (type === 'fartlek' && !(d.km || d.secs)) return (err.textContent = 'Pon distancia o tiempo.');
    if (type === 'fuerza' && !d.title) return (err.textContent = 'Escribe qué has hecho.');
    const row = { user_id: S.me.id, day: val('s-day'), type, data: d, rpe: Number($r.value), note: val('s-note') || null };
    const { data, error } = await sb.from('sessions').insert(row).select().single();
    if (error) return (err.textContent = 'No se pudo guardar. Inténtalo de nuevo.');
    S.sessions.unshift(data); S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id);
    bg.remove(); S.tab = 'ses'; render(); openSummary(data, true);
  });
}

function emomEvery(d) {
  let ev = d.every || 1;
  if (ev === 1 && d.rounds && d.min && d.rounds < d.min && d.min % d.rounds === 0) ev = d.min / d.rounds; // datos antiguos sin «cada»
  return ev;
}
function parseBlock(b) {
  const raw = String(b).trim(); const w = raw.match(/(?:con\s+)?(\d+\s*[x×]\s*)?(\d+(?:[.,]\d+)?)\s*kg/i);
  const m = raw.match(/^(\d+(?:[.,]\d+)?)\s*(km|m|cal|reps?|x)?\b\s*(?:de\s+)?(.*)$/i);
  let qty = null, unit = '', name = raw;
  if (m) { qty = Number(m[1].replace(',', '.')); unit = (m[2] || '').toLowerCase(); name = m[3] || raw; if (unit === 'x' || unit.startsWith('rep')) unit = ''; }
  name = name.replace(/\s*(con\s+)?(dos|2)?\s*(\d+\s*[x×]\s*)?\d+(?:[.,]\d+)?\s*kg.*$/i, '').replace(/\s+de$/i, '').trim();
  name = name.replace(/\s+con\s+(dos|2|una|1)?\s*(kettlebells?|kbs?|mancuernas?|discos?|pesas?|balón|pelota)?\s*$/i, '').trim();
  name = name.charAt(0).toUpperCase() + name.slice(1);
  const weight = w ? (w[1] ? w[1].replace(/\s/g, '').replace('x', '×') : (/dos|2 kettle|2x/i.test(raw) ? '2×' : '')) + w[2] + ' kg' : '';
  return { raw, qty, unit, name: name || raw, weight };
}
function blockIcon(name) {
  const n = name.toLowerCase();
  if (/run|carrera|correr|trote/.test(n)) return G.run;
  if (/ski|esqu|remo|row|bici|bike|assault/.test(n)) return G.wave;
  if (/burpee|salto|jump|box/.test(n)) return G.bolt;
  if (/wall|kettle|farmer|sandbag|zancada|lunge|sled|trineo|sentadilla|squat|peso|press|thruster|swing|carry/.test(n)) return G.dumbbell;
  return G.flame;
}
const fmtQty = (q, u) => (u === 'km' ? `${q.toLocaleString('es-ES')} km` : u === 'm' ? (q >= 1000 ? `${(q / 1000).toLocaleString('es-ES')} km` : `${q} m`) : u === 'cal' ? `${q} cal` : `${q}`);
function openSummary(x, fresh) {
  const t = STYPES[x.type] || STYPES.fuerza, d = x.data || {};
  const nf = (n, dec = 1) => Number(n).toLocaleString('es-ES', { maximumFractionDigits: dec });
  let head = sessionTitle(x), kpis = [], blocks = [], rounds = 1, extra = '';
  if (['rodaje', 'larga', 'fartlek'].includes(x.type)) {
    head = d.km ? `${nf(d.km, 2)} km` : t.label;
    kpis = [[d.secs ? fmtVal(d.secs, 'time') : '—', 'tiempo'], [d.km && d.secs ? fmtVal(d.secs / d.km, 'time') : '—', 'min/km'], [d.km ? nf(d.km, 2) : '—', 'km']];
    if (x.type === 'fartlek' && (d.changes || d.detail)) extra = `<div class="sx-chip">${d.changes ? d.changes + ' cambios' : ''}${d.changes && d.detail ? ' · ' : ''}${esc(d.detail || '')}</div>`;
  } else if (x.type === 'series') {
    const tt = d.times || [], avg = tt.length ? tt.reduce((p, c) => p + c, 0) / tt.length : 0;
    head = `${d.reps} × ${d.dist >= 1000 ? nf(d.dist / 1000) + ' km' : d.dist + ' m'}`;
    kpis = [[avg ? fmtVal(avg / (d.dist / 1000), 'time') : '—', 'min/km'], [tt.length ? fmtVal(Math.min(...tt), 'time') : '—', 'mejor serie'], [nf((d.dist * d.reps) / 1000), 'km de calidad']];
    if (d.rest) extra = `<div class="sx-chip">Recuperación ${esc(d.rest)}</div>`;
  } else if (x.type === 'emom') {
    const ev = emomEvery(d); rounds = d.rounds ?? Math.floor(d.min / ev);
    head = `${ev > 1 ? 'E' + ev + 'MOM' : 'EMOM'} · ${d.min}'`;
    kpis = [[rounds, 'rondas'], [`${ev}'`, 'cada'], [`${d.min}'`, 'total']];
    blocks = splitBlocks(d.work || '').blocks;
  } else if (x.type === 'amrap') {
    rounds = d.rounds || 1; head = `AMRAP · ${d.min}'`;
    kpis = [[d.rounds || 0, 'rondas'], [d.reps ? '+' + d.reps : '—', 'reps extra'], [`${d.min}'`, 'total']];
    blocks = splitBlocks(d.work || '').blocks;
  } else if (x.type === 'hibrido') {
    rounds = d.rounds || 1; blocks = d.blocks || [];
    head = d.name || `${rounds > 1 ? rounds + ' rondas' : 'Híbrido'}`;
    kpis = [[rounds, 'rondas'], [d.secs ? fmtVal(d.secs, 'time') : '—', 'tiempo'], [d.km ? nf(d.km) : '—', 'km carrera']];
  } else {
    const fb = splitBlocks(d.title); rounds = fb.rounds; blocks = fb.blocks.length > 1 ? fb.blocks : [];
    head = blocks.length ? (rounds > 1 ? `${rounds} rondas` : 'Sesión') : (d.title || 'Sesión');
    kpis = [[blocks.length || '—', 'bloques'], [rounds, 'rondas'], [d.min ? d.min + "'" : '—', 'duración']];
  }
  const pb = blocks.map(parseBlock);
  const blocksHtml = pb.length ? `<div class="sx-sec"><div class="sx-h">${rounds > 1 ? `Cada ronda <span>× ${rounds}</span>` : 'Bloques'}</div>
    ${pb.map((b, i) => `<div class="sx-b"><span class="sx-n">${i + 1}</span><span class="tile3d sx-bi">${blockIcon(b.name)}</span>
      <div class="grow"><div class="sx-bn">${esc(b.name)}</div>${b.weight ? `<div class="sx-bw">${esc(b.weight)}</div>` : ''}</div>
      ${b.qty != null ? `<div class="sx-bq"><b>${fmtQty(b.qty, b.unit)}</b>${rounds > 1 ? `<span>${fmtQty(Math.round(b.qty * rounds * 100) / 100, b.unit)} total</span>` : ''}</div>` : ''}</div>`).join('')}</div>` : '';
  let bars = '';
  if (x.type === 'series' && d.times?.length) {
    const max = Math.max(...d.times), min = Math.min(...d.times);
    bars = `<div class="sx-sec"><div class="sx-h">Serie a serie</div><div class="bars">${d.times.map((v, i) => `<div class="b ${v === min ? 'best' : ''}">
      <span class="bt">${fmtVal(v, 'time')}</span><i style="height:${Math.round(35 + 65 * (1 - (v - min) / ((max - min) || 1)))}%"></i><span class="bn">${i + 1}</span></div>`).join('')}</div></div>`;
  }
  const vol = pb.filter((b) => b.qty && (b.unit === 'm' || b.unit === 'km')).reduce((a, b) => a + (b.unit === 'km' ? b.qty * 1000 : b.qty) * rounds, 0);
  const reps = pb.filter((b) => b.qty && !b.unit).reduce((a, b) => a + b.qty * rounds, 0);
  const motiv = x.rpe >= 9 ? 'Has ido al límite. Así se construye un atleta.' : x.rpe >= 7 ? 'Sesión dura y bien hecha. Suma.' : vol || reps ? 'Trabajo hecho. Constancia > intensidad.' : 'Un día más en la cuenta. Sigue.';
  const bg = sheet(`<div class="sx-hero" style="--c:${t.color}">
      <div class="sx-top"><span class="s3d-ic sx-ic">${t.icon}</span><div class="grow"><div class="sx-type">${esc(t.label)}</div><div class="sx-date">${fresh ? '¡Registrado!' : esc(niceDate(x.day))}</div></div>
        ${x.rpe ? `<div class="sx-rpe">${rpeBadge(x.rpe)}<span>esfuerzo</span></div>` : ''}</div>
      <div class="sx-title">${esc(head)}</div>
      <div class="sx-kpis">${kpis.map(([v, l]) => `<div><b>${esc(String(v))}</b><span>${esc(l)}</span></div>`).join('')}</div>
      ${vol || reps ? `<div class="sx-vol">Volumen total: ${vol ? `<b>${vol >= 1000 ? nf(vol / 1000, 2) + ' km' : vol + ' m'}</b>` : ''}${vol && reps ? ' · ' : ''}${reps ? `<b>${reps} reps</b>` : ''}</div>` : ''}
      ${extra}
      <div class="sx-motiv">${motiv}</div>
    </div>
    ${blocksHtml}${bars}
    ${x.note ? `<div class="sx-sec"><div class="sx-h">Notas</div><div class="sx-note">${esc(x.note)}</div></div>` : ''}
    <div class="sx-fix" hidden><textarea id="sum-fixtxt" rows="3" placeholder="Cuéntalo bien: «E4MOM 32 minutos, 8 rondas: 500 m SkiErg, 12 wall balls 12 kg, 40 m farmer 2×32 kg»"></textarea>
      <button class="btn block big" id="sum-ai" style="margin-top:8px">${G.spark} Corregir con IA</button></div>
    <div class="sx-actions"><button class="btn ghost" id="sum-edit">${G.spark} Corregir</button><button class="btn ghost grow" id="sum-ok">Cerrar</button><button class="btn ghost sx-del" id="sum-del" aria-label="Borrar">${G.x}</button></div>`);
  bg.querySelector('#sum-edit').onclick = () => { const f = bg.querySelector('.sx-fix'); f.hidden = !f.hidden; if (!f.hidden) { bg.querySelector('#sum-fixtxt').value = x.type === 'fuerza' ? d.title || '' : ''; bg.querySelector('#sum-fixtxt').focus(); } };
  bg.querySelector('#sum-ok').onclick = () => bg.remove();
  const $ai = bg.querySelector('#sum-ai');
  if ($ai) $ai.onclick = async () => {
    $ai.disabled = true; $ai.innerHTML = 'Corrigiendo…';
    try {
      const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${S.session.access_token}` },
        body: JSON.stringify({ prompt: AI_PROMPT + `\n\nHoy es ${iso(new Date())}.`, text: `Fecha: ${x.day}. ${(bg.querySelector('#sum-fixtxt')?.value || '').trim() || d.title || ''}${x.note ? '. ' + x.note : ''}` }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error);
      const raw = j.result; let arr = JSON.parse(raw.slice(raw.search(/[\[{]/), Math.max(raw.lastIndexOf(']'), raw.lastIndexOf('}')) + 1));
      if (!Array.isArray(arr)) arr = [arr];
      const ses = arr.map(aiToSession).find(Boolean); if (!ses) throw new Error('No lo he podido ordenar.');
      ses.day = x.day; ses.rpe = ses.rpe || x.rpe; ses.note = ses.note || x.note;
      const ins = await sb.from('sessions').insert(ses).select().single(); if (ins.error) throw new Error('No se pudo guardar.');
      await sb.from('sessions').delete().eq('id', x.id);
      S.sessions = S.sessions.filter((z) => z.id !== x.id); S.sessions.unshift(ins.data); S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id);
      bg.remove(); render(); openSummary(ins.data);
    } catch (e) { $ai.disabled = false; $ai.innerHTML = G.spark + ' Corregir con IA'; toast(e.message || 'No se pudo'); }
  };
  bg.querySelector('#sum-del').onclick = async () => {
    if (!confirm('¿Borrar esta sesión?')) return;
    const { error } = await sb.from('sessions').delete().eq('id', x.id);
    if (error) return toast('No se pudo borrar');
    S.sessions = S.sessions.filter((z) => z.id !== x.id); bg.remove(); render();
  };
}

// ---------- Pegar desde IA ----------
const AI_PROMPT = `Eres mi asistente de entrenamiento. Cuando te mande un audio, un texto o una captura (Strava, reloj, resultados de una carrera, foto de la pizarra del box…) con lo que he entrenado o una marca, saca tú los datos y respóndeme SOLO con un bloque JSON (sin explicaciones) con este formato: una lista de objetos.

Tipos posibles y campos:
- Rodaje o tirada larga: {"tipo":"rodaje" o "larga","fecha":"AAAA-MM-DD","km":10,"tiempo":"45:30"}
- Series: {"tipo":"series","fecha":"AAAA-MM-DD","series":8,"metros":400,"tiempos":["1:22","1:21"],"recuperacion":"90 s"}
- Fartlek: {"tipo":"fartlek","fecha":"AAAA-MM-DD","km":8,"tiempo":"40:00","cambios":8,"estructura":"1' fuerte / 1' suave"}
- Entreno híbrido o circuito (estilo Hyrox: carrera + estaciones): {"tipo":"hibrido","fecha":"AAAA-MM-DD","nombre":"Simulacro","rondas":2,"bloques":["1 km run","30 sentadillas","500 m remo"],"tiempo":"38:20","km_carrera":3}
- EMOM: {"tipo":"emom","fecha":"AAAA-MM-DD","cada":1,"minutos":20,"rondas":20,"trabajo":"12 wall balls + 10 burpees"}  ("cada" = cada cuántos minutos empieza una ronda; "minutos" = duración total; "rondas" = minutos ÷ cada, salvo que diga que hizo menos)
- AMRAP: {"tipo":"amrap","fecha":"AAAA-MM-DD","minutos":15,"rondas":6,"reps":12,"trabajo":"..."}
- Fuerza u otro: {"tipo":"fuerza","fecha":"AAAA-MM-DD","titulo":"Sentadilla 5x5 a 100 kg","minutos":60}
- Marca o récord: {"tipo":"marca","fecha":"AAAA-MM-DD","prueba":"5K","resultado":"18:13"}

Opcional en todos: "sensacion" (1 a 10) y "nota". Si no digo la fecha, usa la de hoy. Tiempos siempre como "mm:ss" o "h:mm:ss". Si solo digo la media de las series, pon un único tiempo.

JERGA (el audio puede venir mal transcrito, interprétalo):
- «EMOM», «emon», «e-mom», «em-om», «cada minuto» → tipo emom con cada=1. «E2MOM», «E3MOM», «cada 2/3/4 minutos» → emom con cada=2/3/4. Ej.: «EMOM cada 4 minutos durante 32 minutos» → cada 4, minutos 32, rondas 8. «8 rondas cada 4 minutos» → cada 4, rondas 8, minutos 32.
- «AMRAP», «amrap», «an rap», «a.m.rap», «todas las rondas que puedas en X minutos» → amrap.
- «For time», «por tiempo», «RFT», «X rondas por tiempo», «chipper» → hibrido con su "tiempo" total y sus bloques.
- «Tabata» → emom con nota "Tabata 20/10" (8 rondas de 20 s trabajo y 10 s descanso por ejercicio).
- «Fartlek», «fartle», «farlek», «cambios de ritmo» → fartlek. «Rodaje», «trote», «Z2», «suave», «regenerativo», «tempo», «umbral», «progresivo» → rodaje (pon el matiz en la nota); a partir de 18 km o si dice «tirada larga», «long run», «largo» → larga.
- «Series», «repeticiones», «4 por 1000», «4x1000», «10 de 400», «rectas», «cuestas», «400s», «milas» → series (series = el primer número, metros = la distancia). «Recu», «recuperación», «trote de X», «parado X» → recuperacion.
- «Km», «kas», «kilómetros»; «a 4 y 10», «a 4:10», «a cuatro diez» → tiempos o ritmos mm:ss. Si da ritmo por km en un rodaje y la distancia, calcula el tiempo total.
- Hyrox: SkiErg, sled push, sled pull, burpee broad jump, remo/row, farmers carry, sandbag lunges/zancadas, wall balls; «compromised running», «simulacro», «estaciones» → hibrido con cada estación como bloque.

MUY IMPORTANTE: usa solo los datos que yo diga o que salgan en la imagen; no inventes ni redondees nada. Si cuento varias cosas (por ejemplo calentamiento + series + un récord), crea un objeto para cada una. "Fartlek" siempre es tipo fartlek. Si mezcla carrera con ejercicios o estaciones, es "hibrido" y cada ejercicio va como un bloque corto («1 km run», «30 sentadillas», «30 m zancadas 20 kg»), sin repetir los bloques de cada ronda. Si algo no encaja en ningún tipo, usa "fuerza" con un "titulo" que lo resuma con mis palabras. Escribe la "nota" con mis palabras.

Ejemplo: «hoy 10 minutos de calentamiento y luego 6 por 1000 a 3:45, 3:43, 3:44, 3:40, 3:41 y 3:38 con 2 minutos de descanso, muy cansado» →
[{"tipo":"series","series":6,"metros":1000,"tiempos":["3:45","3:43","3:44","3:40","3:41","3:38"],"recuperacion":"2 min","sensacion":8,"nota":"10 min de calentamiento, muy cansado"}]`;

function aiToSession(o) {
  const t = String(o.tipo || '').toLowerCase();
  const day = o.fecha || iso(new Date());
  const base = { user_id: S.me.id, day, rpe: o.sensacion ? Math.min(10, Math.max(1, Number(o.sensacion))) : null, note: o.nota || null };
  if (t === 'rodaje' || t === 'larga' || t === 'tirada larga') return { ...base, type: t === 'rodaje' ? 'rodaje' : 'larga', data: { km: Number(String(o.km).replace(',', '.')), secs: parseVal(o.tiempo, 'time') } };
  if (t === 'series') {
    const reps = Number(o.series), times = (Array.isArray(o.tiempos) ? o.tiempos : [o.tiempos]).map((x) => parseVal(x, 'time')).filter((x) => x > 0);
    return { ...base, type: 'series', data: { reps, dist: Number(o.metros), times: times.length === 1 && reps > 1 ? Array(reps).fill(times[0]) : times, rest: o.recuperacion || null } };
  }
  if (t === 'fartlek') return { ...base, type: 'fartlek', data: { km: Number(String(o.km || '').replace(',', '.')) || null, secs: parseVal(o.tiempo, 'time') || null, changes: Number(o.cambios) || null, detail: o.estructura || null } };
  if (t === 'hibrido' || t === 'híbrido' || t === 'circuito') { const blocks = (o.bloques || []).map(String); const rounds = Number(o.rondas) || 1;
    return { ...base, type: 'hibrido', data: { name: o.nombre || null, rounds, secs: parseVal(o.tiempo, 'time') || null, blocks, km: Number(o.km_carrera) || runKm(blocks) * rounds || null } }; }
  if (t === 'emom') { const every = Number(o.cada) || 1, min = Number(o.minutos) || every * (Number(o.rondas) || 0);
    return { ...base, type: 'emom', data: { every, min, rounds: Number(o.rondas) || Math.floor(min / every), work: o.trabajo || null } }; }
  if (t === 'amrap') return { ...base, type: 'amrap', data: { min: Number(o.minutos), rounds: Number(o.rondas) || 0, reps: Number(o.reps) || 0, work: o.trabajo || null } };
  if (t === 'fuerza' || t === 'otro') return { ...base, type: 'fuerza', data: { title: o.titulo || 'Sesión', min: Number(o.minutos) || null } };
  return null;
}

function openAIPaste() {
  const bg = sheet(`<h3>Registrar con IA</h3>
    <p class="muted small">Graba un audio contando lo que has hecho o sube una captura (Strava, reloj, resultados, pizarra del box…).</p>
    <div class="ai-btns"><button class="ai-big" id="ai-rec"><span>${G.mic}</span>Grabar audio</button>
      <label class="ai-big" for="ai-file"><span>${G.camera}</span>Subir foto</label><input type="file" id="ai-file" accept="image/*" hidden></div>
    <div id="ai-status" class="live"></div>
    <details class="muted small" style="margin-top:12px"><summary>O pegar texto de ChatGPT/Claude</summary>
      <button class="btn block ghost" id="ai-copy" style="margin-top:8px">${G.copy} Copiar instrucciones para la IA</button>
      <textarea id="ai-txt" rows="5" style="margin-top:8px" placeholder='[{"tipo":"series","series":8,"metros":400,"tiempos":["1:22"]}]'></textarea></details>
    <div id="ai-prev"></div><div id="ai-err" class="err"></div>
    <button class="btn block big" id="ai-go" style="margin-top:12px">Revisar</button>`);
  const $st = bg.querySelector('#ai-status');
  const askAI = async (payload, tries = 0) => {
    bg.querySelector('#ai-err').textContent = '';
    const t0 = Date.now(); let stage = tries ? `Reintento ${tries} · la IA está analizando` : 'La IA está analizando';
    const tick = setInterval(() => { $st.innerHTML = `${stage}… ${Math.round((Date.now() - t0) / 1000)} s`; }, 500);
    const done = () => clearInterval(tick);
    try {
      const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 75000);
      const r = await fetch('/api/ai', { method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${S.session.access_token}` },
        body: JSON.stringify({ prompt: AI_PROMPT + `\n\nHoy es ${iso(new Date())}.`, ...payload }) });
      clearTimeout(timer);
      const j = await r.json().catch(() => ({ error: r.status === 413 ? 'El archivo es demasiado grande. Prueba con un audio más corto.' : 'Error del servidor (' + r.status + ')' }));
      if (!r.ok) { const e = new Error(j.error || 'Error'); e.retry = j.retry; throw e; }
      done(); $st.innerHTML = ' Listo, revisa y guarda'; bg.querySelector('#ai-txt').value = j.result; items = null; bg.querySelector('#ai-go').click();
    } catch (e) {
      done();
      if ((e.retry || e.name === 'AbortError') && tries < 3 && document.body.contains(bg)) {
        // Guardamos el audio y lo reintentamos solos con cuenta atrás
        let n = 20; const cd = setInterval(() => { $st.innerHTML = `${esc(e.message || 'La IA va lenta')} Reintento automático en ${n--} s… (tu audio está guardado)`; if (n < 0) { clearInterval(cd); askAI(payload, tries + 1); } }, 1000);
        return;
      }
      $st.innerHTML = ''; bg.querySelector('#ai-err').textContent = e.name === 'AbortError' ? 'Ha tardado demasiado. Inténtalo otra vez.' : (e.message || 'No se pudo analizar.') + (e.retry ? ' Prueba en unos minutos.' : '');
    }
  };
  const toB64 = (blob) => new Promise((ok) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(',')[1]); fr.readAsDataURL(blob); });
  let rec = null, chunks = [];
  bg.querySelector('#ai-rec').onclick = async (e) => {
    const btn = e.currentTarget;
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec = new MediaRecorder(stream); chunks = [];
      rec.ondataavailable = (ev) => ev.data.size && chunks.push(ev.data);
      rec.onstop = async () => { stream.getTracks().forEach((t) => t.stop()); btn.classList.remove('on'); btn.innerHTML = `<span>${G.mic}</span>Grabar audio`;
        const blob = new Blob(chunks, { type: rec.mimeType || 'audio/mp4' }); askAI({ media: await toB64(blob), mime: (rec.mimeType || 'audio/mp4').split(';')[0] }); };
      rec.start(); btn.classList.add('on'); btn.innerHTML = `<span>${G.stop}</span>Parar y enviar`;
    } catch { bg.querySelector('#ai-err').textContent = 'No tengo acceso al micrófono. Revisa los permisos.'; }
  };
  bg.querySelector('#ai-file').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    const img = await createImageBitmap(f); const k = Math.min(1, 1600 / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.82)); askAI({ media: await toB64(blob), mime: 'image/jpeg' });
  };
  let items = null;
  bg.querySelector('#ai-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(AI_PROMPT); toast('Instrucciones copiadas'); }
    catch { bg.querySelector('#ai-txt').value = AI_PROMPT; toast('Cópialas del cuadro de texto'); }
  };
  bg.querySelector('#ai-txt').addEventListener('input', () => { items = null; bg.querySelector('#ai-go').textContent = 'Revisar'; bg.querySelector('#ai-prev').innerHTML = ''; });
  bg.querySelector('#ai-go').onclick = async () => {
    const err = bg.querySelector('#ai-err'); err.textContent = '';
    if (!items) {
      let raw = bg.querySelector('#ai-txt').value; const a = raw.search(/[\[{]/), b = Math.max(raw.lastIndexOf(']'), raw.lastIndexOf('}'));
      let arr; try { arr = JSON.parse(raw.slice(a, b + 1)); } catch { return (err.textContent = 'No entiendo el texto. Pega la respuesta de la IA tal cual.'); }
      if (!Array.isArray(arr)) arr = [arr];
      items = arr.map((o) => {
        if (String(o.tipo).toLowerCase() === 'marca') {
          let test = S.tests.find((x) => x.name.toLowerCase() === String(o.prueba || '').toLowerCase());
          return { kind: 'marca', o, test, label: ` ${o.prueba}: ${o.resultado}${test ? '' : ' (prueba nueva)'}` };
        }
        const ses = aiToSession(o); if (!ses) return null;
        return { kind: 'ses', ses, label: `${(STYPES[ses.type] || {}).icon || ''} ${sessionTitle(ses)} · ${niceDate(ses.day)}` };
      }).filter(Boolean);
      if (!items.length) return (err.textContent = 'No he encontrado entrenos ni marcas.');
      bg.querySelector('#ai-prev').innerHTML = `<div class="card" style="margin-top:12px">${items.map((i) => `<div class="rank-row">${esc(i.label)}</div>`).join('')}</div>`;
      bg.querySelector('#ai-go').textContent = `Guardar ${items.length}`; return;
    }
    let ok = 0, lastSes = null;
    for (const i of items) {
      if (i.kind === 'ses') { const { data, error } = await sb.from('sessions').insert(i.ses).select().single(); if (!error) { S.sessions.unshift(data); lastSes = data; ok++; } }
      else {
        let test = i.test;
        const kind = /^\d+([.,]\d+)?$/.test(String(i.o.resultado).trim()) ? (/kg/i.test(i.o.prueba) || /rm/i.test(i.o.prueba) ? 'kg' : 'reps') : 'time';
        if (!test) { const r = await sb.from('tests').insert({ name: i.o.prueba, kind, lower_is_better: kind === 'time', created_by: S.me.id }).select().single(); if (r.error) continue; test = r.data; S.tests.push(test); }
        const value = parseVal(i.o.resultado, test.kind); if (!(value > 0)) continue;
        const { data, error } = await sb.from('records').insert({ user_id: S.me.id, test_id: test.id, value, day: i.o.fecha || iso(new Date()), note: i.o.nota || null }).select().single();
        if (!error) { S.records.push(data); ok++; }
      }
    }
    S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id); S.records.sort((a, b) => a.day.localeCompare(b.day));
    bg.remove(); toast(` ${ok} guardado${ok === 1 ? '' : 's'}`); render();
    if (lastSes && ok === 1) openSummary(lastSes, true);
  };
}

// ---------- Importar desde Strava (activities.csv del archivo de exportación) ----------
function parseCSV(text, sep = ',') {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === sep) { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows.filter((r) => r.length > 1);
}
function hmsToSecs(v) { const p = String(v || '').trim().split(':').map(Number); if (p.some(isNaN) || !p.length) return 0; return p.reduce((a, b) => a * 60 + b, 0); }
function genericToSessions(rows) {
  // Formato tipo «Fecha;Hora;Distancia (km);Tiempo total (hh:mm:ss);Ritmo medio;Pulsaciones»
  const h = rows.shift().map((x) => x.trim().toLowerCase());
  const iD = h.findIndex((x) => /^fecha|^date/.test(x)), iK = h.findIndex((x) => /distancia|distance/.test(x)), iT = h.findIndex((x) => /tiempo|time|duraci/.test(x));
  if (iD < 0 || iK < 0 || iT < 0) throw new Error('No reconozco las columnas del archivo (necesito fecha, distancia y tiempo).');
  const inMeters = /\(m\)|metros|meters/.test(h[iK]);
  return rows.map((r) => {
    const raw = (r[iD] || '').trim(); let day = '';
    if (/^\d{4}-\d{2}-\d{2}/.test(raw)) day = raw.slice(0, 10);
    else if (/^\d{1,2}\/\d{1,2}\/\d{4}/.test(raw)) { const [d, m, y] = raw.split('/'); day = `${y.slice(0, 4)}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`; }
    else { const dt = new Date(raw); if (!isNaN(dt)) day = iso(dt); }
    let km = Number(String(r[iK] || '').replace(',', '.')) || 0; if (inMeters) km /= 1000; km = Math.round(km * 100) / 100;
    const secs = /:/.test(r[iT] || '') ? hmsToSecs(r[iT]) : Math.round(Number(r[iT]) || 0);
    if (!day || km < 1 || !secs || secs / km > 540) return null; // fuera tramos sueltos, caminatas y pausas
    return { user_id: S.me.id, day, type: km >= 18 ? 'larga' : 'rodaje', data: { km, secs }, note: null };
  }).filter(Boolean);
}
function stravaToSessions(text) {
  const first = text.split(/\r?\n/)[0] || '';
  if ((first.match(/;/g) || []).length > (first.match(/,/g) || []).length) return genericToSessions(parseCSV(text, ';'));
  const rows = parseCSV(text);
  if (!rows[0].some((x) => /activity date|fecha de la actividad/i.test(x))) return genericToSessions(rows); const h = rows.shift().map((x) => x.trim().toLowerCase());
  const col = (names) => h.findIndex((x) => names.includes(x));
  const iDate = col(['activity date', 'fecha de la actividad']), iName = col(['activity name', 'nombre de la actividad']), iType = col(['activity type', 'tipo de actividad']);
  const iTime = col(['moving time', 'tiempo en movimiento']), iEl = col(['elapsed time', 'tiempo transcurrido']), iDist = col(['distance', 'distancia']);
  if (iDate < 0 || iType < 0) throw new Error('Este archivo no parece el activities.csv de Strava.');
  const runTypes = /run|carrera|correr|trail/i;
  return rows.map((r) => {
    const d = new Date(r[iDate]); if (isNaN(d)) return null;
    const day = iso(d), type = r[iType] || '', name = r[iName] || type;
    const secs = Math.round(Number(r[iTime]) || Number(r[iEl]) || 0);
    let km = Number(String(r[iDist] || '').replace(',', '.')) || 0; if (km > 300) km = km / 1000;
    km = Math.round(km * 100) / 100;
    if (runTypes.test(type) && km > 0) {
      if (km < 1 || (secs && secs / km > 540)) return null;
      const t = /fartlek/i.test(name) ? 'fartlek' : km >= 18 ? 'larga' : 'rodaje';
      return { user_id: S.me.id, day, type: t, data: { km, secs }, note: name || null };
    }
    return { user_id: S.me.id, day, type: 'fuerza', data: { title: `${type}${name && name !== type ? ' · ' + name : ''}${km ? ` · ${km} km` : ''}`, min: secs ? Math.round(secs / 60) : null }, note: null };
  }).filter(Boolean);
}
function openStravaImport() {
  const bg = sheet(`<h3>Importar actividades</h3>
    <p class="muted small">Sube el <b>activities.csv</b> de Strava o cualquier CSV de tu reloj o app con <b>fecha, distancia y tiempo</b>. No se duplica lo que ya tengas.</p>
    <label class="ai-big" for="st-file" style="margin-top:14px"><span>${G.upload}</span>Elegir archivo CSV</label><input type="file" id="st-file" accept=".csv,text/csv" hidden>
    <div id="st-msg" class="live"></div>`);
  bg.querySelector('#st-file').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return; const $m = bg.querySelector('#st-msg');
    try {
      const all = stravaToSessions(await f.text());
      const have = S.sessions.map((z) => [z.day, Number(z.data?.km || 0), z.data?.title || '']);
      const rows = all.filter((x) => !have.some(([d, k, t]) => d === x.day && (x.data.km ? Math.abs(k - x.data.km) < 0.3 : t === x.data.title)));
      // Si ese día ya tiene la carrera guardada como récord (p. ej. un maratón mal registrado por el reloj), no se duplica
      const raceDays = S.records.filter((r) => r.user_id === S.me.id).map((r) => [r.day, testKm(testById(r.test_id))]).filter(([, k]) => k);
      const rows2 = rows.filter((x) => !(x.data.km && raceDays.some(([d, k]) => d === x.day && x.data.km >= k * 0.8)));
      rows.length = 0; rows.push(...rows2);
      if (!rows.length) { $m.innerHTML = 'No hay actividades nuevas que importar.'; return; }
      let ok = 0;
      for (let i = 0; i < rows.length; i += 200) {
        $m.innerHTML = `Importando ${Math.min(i + 200, rows.length)} de ${rows.length}…`;
        const { data, error } = await sb.from('sessions').insert(rows.slice(i, i + 200)).select();
        if (error) throw new Error('Error al guardar: ' + error.message);
        S.sessions.push(...data); ok += data.length;
      }
      S.sessions.sort((a, b) => b.day.localeCompare(a.day) || b.id - a.id);
      bg.remove(); toast(` ${ok} actividades importadas`); render();
    } catch (err) { $m.innerHTML = `<span class="err">${esc(err.message)}</span>`; }
  };
}

// ---------- Importar plan (admin) ----------
const KIND_MAP = { entreno: 'entreno', entrenamiento: 'entreno', carrera: 'carrera', competicion: 'carrera', 'competición': 'carrera', test: 'test', record: 'test', 'récord': 'test', descanso: 'descanso' };
async function importPlan() {
  const msg = document.getElementById('adm-msg'); msg.innerHTML = '';
  const uid = document.getElementById('adm-user').value;
  let raw = document.getElementById('adm-json').value.trim();
  raw = raw.replace(/^```(json)?/i, '').replace(/```$/, '').trim();
  let arr; try { arr = JSON.parse(raw); } catch { msg.innerHTML = '<p class="err">El texto no tiene el formato correcto. Cópialo entero tal cual te lo pasa Claude.</p>'; return; }
  if (!Array.isArray(arr)) arr = arr.plan || arr.items || [];
  const rows = arr.map((x) => ({ user_id: uid, day: x.fecha || x.day, kind: KIND_MAP[String(x.tipo || x.kind || 'entreno').toLowerCase()] || 'entreno',
    title: x.titulo || x.title, details: x.detalle || x.details || null })).filter((r) => r.day && r.title);
  if (!rows.length) { msg.innerHTML = '<p class="err">No he encontrado entrenos en el texto.</p>'; return; }
  if (document.getElementById('adm-replace').checked) {
    const days = [...new Set(rows.map((r) => r.day))];
    const { error } = await sb.from('plan_items').delete().eq('user_id', uid).in('day', days);
    if (error) { msg.innerHTML = '<p class="err">No se pudo sustituir el plan anterior.</p>'; return; }
  }
  const { error } = await sb.from('plan_items').insert(rows);
  if (error) { msg.innerHTML = `<p class="err">Error al cargar: ${esc(error.message)}</p>`; return; }
  document.getElementById('adm-json').value = '';
  msg.innerHTML = `<p style="color:var(--green);font-weight:600"> ${rows.length} entrenos cargados para ${esc(nameOf(uid))}.</p>`;
  if (uid === S.me.id) await loadPlan();
}

// ---------- Acceso ----------
function renderAuth() {
  const signup = S.authMode === 'signup';
  $app.innerHTML = `<div style="padding-top:8vh">
    <div class="brand" style="font-size:26px">EnMovimiento<b>Aprendo</b></div>
    <p class="sub">Tus entrenos, tu calendario y tus récords.</p>
    <div class="card">
      ${signup ? '<label>Tu nombre</label><input id="a-name" autocomplete="name" placeholder="Ej.: Diego">' : ''}
      <label>Correo</label><input id="a-email" type="email" autocomplete="email" inputmode="email">
      <label>Contraseña</label><input id="a-pass" type="password" autocomplete="${signup ? 'new-password' : 'current-password'}" placeholder="${signup ? 'Mínimo 6 caracteres' : ''}">
      <div id="a-err" class="err"></div>
      <button class="btn block" id="a-go" style="margin-top:16px">${signup ? 'Crear cuenta' : 'Entrar'}</button>
    </div>
    <p class="muted" style="text-align:center">${signup ? '¿Ya tienes cuenta?' : '¿Primera vez?'} <button class="link" id="a-switch">${signup ? 'Entrar' : 'Crear cuenta'}</button></p>
  </div>`;
  document.getElementById('a-switch').onclick = () => { S.authMode = signup ? 'login' : 'signup'; renderAuth(); };
  document.getElementById('a-go').onclick = async () => {
    const email = document.getElementById('a-email').value.trim(), password = document.getElementById('a-pass').value;
    const err = document.getElementById('a-err'); err.textContent = '';
    if (!email || password.length < 6) return (err.textContent = 'Revisa el correo y la contraseña (mínimo 6 caracteres).');
    const res = signup
      ? await sb.auth.signUp({ email, password, options: { data: { name: document.getElementById('a-name').value.trim() } } })
      : await sb.auth.signInWithPassword({ email, password });
    if (res.error) return (err.textContent = signup ? 'No se pudo crear la cuenta: ' + res.error.message : 'Correo o contraseña incorrectos.');
    if (signup && !res.data.session) err.innerHTML = '<span style="color:var(--green)">Cuenta creada. Revisa tu correo para confirmarla y luego entra.</span>';
  };
}

// ---------- Eventos ----------
$app.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-tab],[data-act]'); if (!el) return;
  if (el.dataset.tab) { S.tab = el.dataset.tab; render(); window.scrollTo(0, 0); return; }
  const a = el.dataset.act;
  if (a === 'toggle') {
    const it = S.plan.find((i) => i.id === Number(el.dataset.id)); if (!it) return;
    it.done = !it.done; render();
    const { error } = await sb.from('plan_items').update({ done: it.done, done_at: it.done ? new Date().toISOString() : null }).eq('id', it.id);
    if (error) { it.done = !it.done; render(); toast('No se pudo guardar'); } else if (it.done) toast('¡Entreno hecho!');
  }
  if (a === 'set-mode') { S.run = el.dataset.r === '1'; try { localStorage.setItem('ema-run', S.run ? '1' : '0'); } catch {} render(); window.scrollTo(0, 0); return; }
  if (a === 'new-session') openSessionForm();
  if (a === 'ai-paste') openAIPaste();
  if (a === 'strava') openStravaImport();
  if (a === 'open-session') { const x = S.sessions.find((z) => z.id === Number(el.dataset.id)); if (x) openSummary(x); }
  if (a === 'next-quote') { S.qOff++; render(); }
  if (a === 'rank-pick') { S.rankTest = Number(el.dataset.id); render(); }
  if (a === 'new-item') openItemForm(S.selDay);
  if (a === 'del-item') {
    if (!confirm('¿Quitar este entreno del calendario?')) return;
    const id = Number(el.dataset.id); const { error } = await sb.from('plan_items').delete().eq('id', id);
    if (error) return toast('No se pudo borrar');
    S.plan = S.plan.filter((i) => i.id !== id); render();
  }
  if (a === 'mode') { S.calMode = el.dataset.m; render(); }
  if (a === 'day') { S.selDay = el.dataset.d; render(); }
  if (a === 'wk') { S.selDay = addDays(S.selDay, Number(el.dataset.n)); render(); }
  if (a === 'mo') { const d = parseDay(S.monthRef); d.setMonth(d.getMonth() + Number(el.dataset.n)); S.monthRef = iso(d); render(); }
  if (a === 'new-record') openRecordForm();
  if (a === 'open-test') openTest(Number(el.dataset.id));
  if (a === 'import') importPlan();
});
$app.addEventListener('change', (e) => { if (e.target.dataset.act === 'rank-test') { S.rankTest = Number(e.target.value); render(); } });

// ---------- Arranque ----------
async function start(session) {
  S.session = session;
  if (!session) return render();
  let snap = null; try { snap = JSON.parse(localStorage.getItem('ema-snap-' + session.user.id) || 'null'); } catch {}
  if (snap) {
    Object.assign(S, snap); S.me = S.profiles.find((x) => x.id === session.user.id) || { id: session.user.id, name: '', is_admin: false };
    render();
  } else $app.innerHTML = '<div class="boot"><div class="boot-dot"></div></div>';
  try { await loadAll(); } catch (e) { console.error(e); }
  if (!document.querySelector('.sheet-bg')) render();
}
sb.auth.getSession().then(({ data }) => start(data.session));
sb.auth.onAuthStateChange((ev, session) => { if (ev === 'SIGNED_IN' && !S.session) start(session); else if (session) S.session = session; if (ev === 'SIGNED_OUT') start(null); });

// Actualizaciones automáticas: al volver a la app busca versión nueva y recarga sola
// Bloquear zoom con dos dedos (iOS ignora user-scalable)
['gesturestart', 'gesturechange'].forEach((ev) => document.addEventListener(ev, (e) => e.preventDefault(), { passive: false }));
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
if ('serviceWorker' in navigator) {
  let reloading = false;
  navigator.serviceWorker.register('/sw.js').then((reg) => {
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
  }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloading) return; reloading = true; location.reload(); });
}
// Al volver a la app, refresca datos (marcas de los demás, planes nuevos…)
let lastLoad = Date.now();
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'visible' && S.session && Date.now() - lastLoad > 60 * 1000) {
    lastLoad = Date.now(); try { await loadAll(); render(); } catch {}
  }
});
