import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';

const sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
const $app = document.getElementById('app');

// ---------- Estado ----------
const S = {
  session: null, me: null, tab: 'hoy',
  tests: [], profiles: [], plan: [], records: [],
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
  await loadPlan();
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
  rank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V12M12 20V4M20 20v-6"/></svg>',
  admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
};

// ---------- Render principal ----------
function render() {
  if (!S.session) return renderAuth();
  const tabs = [['hoy', 'Hoy', I.hoy], ['cal', 'Calendario', I.cal], ['rec', 'Récords', I.rec], ['rank', 'Ranking', I.rank]];
  if (S.me?.is_admin) tabs.push(['admin', 'Planes', I.admin]);
  let body = '';
  if (S.tab === 'hoy') body = viewHoy();
  if (S.tab === 'cal') body = viewCal();
  if (S.tab === 'rec') body = viewRec();
  if (S.tab === 'rank') body = viewRank();
  if (S.tab === 'admin') body = viewAdmin();
  $app.innerHTML = body + `<nav class="tabs"><div class="in">${tabs.map(([k, l, ic]) =>
    `<button data-tab="${k}" class="${S.tab === k ? 'on' : ''}">${ic}${l}</button>`).join('')}</div></nav>`
    + (S.tab === 'rec' || S.tab === 'hoy' ? `<button class="btn fab" data-act="new-record">+ Marca</button>` : '');
}

function itemCard(it) {
  return `<div class="card row ${it.done ? 'done' : ''}">
    ${it.kind === 'descanso' ? '<div style="width:30px"></div>' : `<button class="check ${it.done ? 'on' : ''}" data-act="toggle" data-id="${it.id}">${it.done ? '✓' : ''}</button>`}
    <div class="grow">
      <div class="row" style="gap:8px"><span class="title" style="font-weight:700">${esc(it.title)}</span>${it.kind !== 'entreno' ? `<span class="pill ${it.kind}">${esc(it.kind)}</span>` : ''}</div>
      ${it.details ? `<div class="details">${esc(it.details)}</div>` : ''}
    </div><button class="link small" data-act="del-item" data-id="${it.id}" style="color:var(--muted);align-self:flex-start">✕</button></div>`;
}

const QUOTES = [
  ['Primero tienes que ser constante para luego poder ser excepcional.', 'Alex Hormozi'],
  ['No necesitas ser listo. Necesitas ser constante.', 'Alex Hormozi'],
  ['Sin esfuerzo, el talento solo te lleva hasta cierto punto.', 'Gary Vaynerchuk'],
  ['La disciplina es libertad.', 'Jocko Willink'],
  ['Odié cada minuto de entrenamiento, pero me dije: no abandones. Sufre ahora y vive el resto de tu vida como un campeón.', 'Muhammad Ali'],
  ['¿Quién va a cargar los barcos?', 'David Goggins'],
];
function quoteOfDay() { const d = parseDay(iso(new Date())); const n = Math.floor(d.getTime() / 864e5); return QUOTES[((n % QUOTES.length) + QUOTES.length) % QUOTES.length]; }
function streak() {
  const doneDays = new Set(S.plan.filter((i) => i.done).map((i) => i.day));
  let d = iso(new Date()), n = 0; if (!doneDays.has(d)) d = addDays(d, -1);
  while (doneDays.has(d)) { n++; d = addDays(d, -1); }
  return n;
}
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
  const pct = wk.length ? Math.round((wkDone / wk.length) * 100) : 0;
  return `<div class="hero">
      <div class="brand light">EnMovimiento<b>Aprendo</b></div>
      <h1>Hola${first ? ', ' + esc(first) : ''} 👋</h1>
      <p class="hero-date">${parseDay(today).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <div class="stats">
        <div class="stat"><div class="sv">${wkDone}/${wk.length}</div><div class="sl">Semana</div><div class="bar"><i style="width:${pct}%"></i></div></div>
        <div class="stat"><div class="sv">🔥 ${streak()}</div><div class="sl">Racha de días</div></div>
        <div class="stat"><div class="sv">🏆 ${pbs}</div><div class="sl">Récords</div></div>
      </div>
    </div>
    <div class="quote"><div class="qmark">“</div><p>${esc(q)}</p><span>— ${esc(who)}</span></div>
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

const ICON = { time: '⏱', reps: '💪', kg: '🏋️', distance: '📏' };
function viewRec() {
  const mine = [...bests(S.me.id).values()];
  const cards = mine.map((r) => {
    const t = testById(r.test_id);
    const hist = S.records.filter((x) => x.user_id === S.me.id && x.test_id === r.test_id);
    const first = hist[0];
    let trend = '';
    if (hist.length > 1 && first.id !== r.id) trend = `▲ ${fmtVal(Math.abs(Number(r.value) - Number(first.value)), t.kind === 'time' ? 'time' : t.kind)} de mejora`;
    const rank = [...bests().values()].filter((x) => x.test_id === t.id).sort((a, b) => (t.lower_is_better ? a.value - b.value : b.value - a.value)).findIndex((x) => x.user_id === S.me.id) + 1;
    return { t, r, trend, n: hist.length, rank };
  }).sort((a, b) => b.r.day.localeCompare(a.r.day));
  const latest = cards[0];
  const rest = cards.slice(1).sort((a, b) => a.t.name.localeCompare(b.t.name, 'es'));
  const medal = (n) => (n === 1 ? '🥇' : n === 2 ? '🥈' : n === 3 ? '🥉' : `#${n}`);
  return `<h1>Mis récords</h1><p class="sub">Tu sala de trofeos. Toca una marca para ver su evolución.</p>
    ${latest ? `<div class="pb-hero" data-act="open-test" data-id="${latest.t.id}">
        <div class="pb-tag">Último récord</div>
        <div class="pb-name">${ICON[latest.t.kind] || ''} ${esc(latest.t.name)}</div>
        <div class="pb-val">${fmtVal(latest.r.value, latest.t.kind)}</div>
        <div class="pb-meta">${shortDate(latest.r.day)} · ${medal(latest.rank)} en el grupo${latest.trend ? ' · ' + latest.trend : ''}</div>
      </div>` : ''}
    ${rest.length ? `<div class="grid2">${rest.map(({ t, r, trend, n, rank }) => `
      <div class="rec" data-act="open-test" data-id="${t.id}">
        <div class="rec-top"><span class="name">${ICON[t.kind] || ''} ${esc(t.name)}</span><span class="medal">${medal(rank)}</span></div>
        <div class="val">${fmtVal(r.value, t.kind)}</div>
        <div class="when">${shortDate(r.day)} · ${n} registro${n > 1 ? 's' : ''}</div>${trend ? `<div class="trend">${trend}</div>` : ''}
      </div>`).join('')}</div>` : ''}
    ${!cards.length ? `<div class="card empty">Aún no tienes marcas.<br>Pulsa <b>+ Marca</b> para registrar la primera.</div>` : ''}`;
}

function viewRank() {
  const used = S.tests.filter((t) => S.records.some((r) => r.test_id === t.id));
  if (!used.length) return `<h1>Ranking</h1><div class="card empty">Todavía nadie ha registrado marcas.</div>`;
  if (!S.rankTest || !used.find((t) => t.id === S.rankTest)) S.rankTest = used[0].id;
  const t = testById(S.rankTest);
  const rows = [...bests().values()].filter((r) => r.test_id === t.id)
    .sort((a, b) => (t.lower_is_better ? a.value - b.value : b.value - a.value));
  const lead = rows[0];
  const ini = (uid) => esc((nameOf(uid) || '?').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase());
  const podium = [rows[1], rows[0], rows[2]].map((r, i) => r ? `<div class="pod p${[2, 1, 3][i]} ${r.user_id === S.me.id ? 'mine' : ''}">
      <div class="av">${ini(r.user_id)}</div><div class="pn">${esc(nameOf(r.user_id).split(' ')[0])}</div>
      <div class="pv">${fmtVal(r.value, t.kind)}</div><div class="block">${['🥈', '🥇', '🥉'][i]}</div></div>` : '<div class="pod empty"></div>').join('');
  const gap = (r) => { const d = Math.abs(Number(r.value) - Number(lead.value)); return d ? `+${fmtVal(d, t.kind === 'time' ? 'time' : t.kind)}` : ''; };
  return `<h1>Ranking</h1><p class="sub">La mejor marca de cada uno. Que empiece el pique.</p>
    <div class="chips">${used.map((x) => `<button class="chip ${x.id === t.id ? 'on' : ''}" data-act="rank-pick" data-id="${x.id}">${esc(x.name)}</button>`).join('')}</div>
    <div class="podium">${podium}</div>
    ${rows.length > 3 ? `<div class="card">${rows.slice(3).map((r, i) => `
      <div class="rank-row"><div class="pos">${i + 4}</div>
        <div class="grow ${r.user_id === S.me.id ? 'me' : ''}">${esc(nameOf(r.user_id))}${r.user_id === S.me.id ? ' (tú)' : ''}<div class="muted small">${shortDate(r.day)}</div></div>
        <div style="text-align:right"><b>${fmtVal(r.value, t.kind)}</b><div class="muted small">${gap(r)}</div></div></div>`).join('')}</div>` : ''}`;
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
    toast(!prevBest || better(test, value, Number(prevBest.value)) ? '¡Nueva mejor marca! 🔥' : 'Marca guardada');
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
    <div class="card">${[...hist].reverse().map((r) => `<div class="rank-row"><div class="grow"><b>${fmtVal(r.value, t.kind)}</b>${r.id === best.id ? ' <span class="pill">PB</span>' : ''}<div class="muted small">${shortDate(r.day)}${r.note ? ' · ' + esc(r.note) : ''}</div></div><button class="link" data-del="${r.id}" style="color:var(--muted)">Borrar</button></div>`).join('')}</div>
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
  msg.innerHTML = `<p style="color:var(--green);font-weight:600">✓ ${rows.length} entrenos cargados para ${esc(nameOf(uid))}.</p>`;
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
    if (error) { it.done = !it.done; render(); toast('No se pudo guardar'); } else if (it.done) toast('¡Entreno hecho! 💪');
  }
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
  $app.innerHTML = '<p class="muted" style="padding-top:30vh;text-align:center">Cargando…</p>';
  try { await loadAll(); } catch (e) { console.error(e); }
  render();
}
sb.auth.getSession().then(({ data }) => start(data.session));
sb.auth.onAuthStateChange((ev, session) => { if (ev === 'SIGNED_IN' && !S.session) start(session); if (ev === 'SIGNED_OUT') start(null); });

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
