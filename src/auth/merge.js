// Progress snapshot helpers. A snapshot is plain JSON:
//   { done: { <course>: [lesson files] }, phases: { <localStorage key>: number }, last: { s, u, t, f, n, at } | null }
// Merging never loses work: done lists are unioned, phase counters take the larger value,
// and the most recently opened lesson wins.

export const PHASE_KEY = /^techbase_[a-z0-9-]+_l\d+$/i;

export function snapshotFromStorage(store) {
  const snap = { done: {}, phases: {}, last: null };
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    if (!k) continue;
    try {
      if (k.startsWith('tb:done:')) {
        const v = JSON.parse(store.getItem(k));
        if (Array.isArray(v) && v.length) snap.done[k.slice(8)] = v.filter((x) => typeof x === 'string');
      } else if (PHASE_KEY.test(k)) {
        const n = parseInt(store.getItem(k), 10);
        if (n > 1) snap.phases[k] = n;
      } else if (k === 'tb:last') {
        const v = JSON.parse(store.getItem(k));
        if (v && typeof v.u === 'string') snap.last = { s: v.s || '', u: v.u, t: String(v.t || ''), at: v.at || 0 };
      }
    } catch (e) { /* ignore unreadable keys */ }
  }
  return snap;
}

export function mergeSnapshots(a, b) {
  const out = { done: {}, phases: {}, last: null };
  const courses = new Set([...Object.keys(a?.done || {}), ...Object.keys(b?.done || {})]);
  for (const c of courses) out.done[c] = [...new Set([...(a?.done?.[c] || []), ...(b?.done?.[c] || [])])].sort();
  const keys = new Set([...Object.keys(a?.phases || {}), ...Object.keys(b?.phases || {})]);
  for (const k of keys) out.phases[k] = Math.max(a?.phases?.[k] || 0, b?.phases?.[k] || 0);
  const la = a?.last, lb = b?.last;
  out.last = la && lb ? ((lb.at || 0) > (la.at || 0) ? lb : la) : (la || lb || null);
  return out;
}

export function sameSnapshot(a, b) {
  return JSON.stringify(mergeSnapshots(a, a)) === JSON.stringify(mergeSnapshots(b, b));
}

export function applySnapshotToStorage(store, snap) {
  for (const [c, files] of Object.entries(snap.done || {})) {
    if (!/^[a-z0-9-]+$/.test(c)) continue;
    store.setItem('tb:done:' + c, JSON.stringify(files));
  }
  for (const [k, n] of Object.entries(snap.phases || {})) {
    if (PHASE_KEY.test(k) && Number.isInteger(n)) store.setItem(k, String(n));
  }
  if (snap.last) store.setItem('tb:last', JSON.stringify(snap.last));
}

// Keep what we send to the database small and well-formed (Firestore rules re-check this).
export function sanitise(snap) {
  const out = { done: {}, phases: {}, last: null };
  for (const [c, files] of Object.entries(snap.done || {})) {
    if (/^[a-z0-9-]{1,40}$/.test(c)) out.done[c] = files.filter((f) => /^[a-z0-9_.-]{1,40}$/i.test(f)).slice(0, 600);
  }
  for (const [k, n] of Object.entries(snap.phases || {})) {
    if (PHASE_KEY.test(k) && n > 0 && n < 1000) out.phases[k] = n;
  }
  if (snap.last && /^[a-z0-9-]+\/lessons\/[a-z0-9_.-]+$/i.test(snap.last.u)) {
    out.last = { s: String(snap.last.s || '').slice(0, 40), u: snap.last.u, t: String(snap.last.t || '').slice(0, 160), at: Number(snap.last.at) || 0 };
  }
  return out;
}

// ---- Holiday Challenge progress and certificate details (stored in their own document, certs/{uid}) ----
//   { holiday: { name, done: { <task>: 1-3 }, missions: { <id>: true } }, cert: { name, dates: { "<kind>~<id>~<tier>": "YYYY-MM-DD" } } }
const HC_KEY = 'tb-holiday-v1';
const ID = /^[a-z0-9]{1,8}$/;
const DATE_KEY = /^[a-z]{1,12}~[a-z0-9-]{1,40}~[a-z]{1,16}$/;
const clean = (v, n) => String(v || '').replace(/[<>]/g, '').trim().slice(0, n);
export const emptyExtras = () => ({ holiday: { name: '', done: {}, missions: {} }, cert: { name: '', dates: {} } });

export function extrasFromStorage(store) {
  const x = emptyExtras();
  try {
    const h = JSON.parse(store.getItem(HC_KEY) || 'null');
    if (h && typeof h === 'object') {
      x.holiday.name = clean(h.name, 40);
      for (const [k, v] of Object.entries(h.done || {})) if (ID.test(k) && v >= 1 && v <= 3) x.holiday.done[k] = Math.round(v);
      for (const [k, v] of Object.entries(h.missions || {})) if (ID.test(k) && v) x.holiday.missions[k] = true;
    }
  } catch (e) { /* unreadable */ }
  x.cert.name = clean(store.getItem('tb:certname'), 40);
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    if (k && k.startsWith('tb:certdate:')) {
      const dk = k.slice(12).replace(/\//g, '~').replace(/:/g, '~');
      const v = store.getItem(k);
      if (DATE_KEY.test(dk) && /^\d{4}-\d{2}-\d{2}$/.test(v || '')) x.cert.dates[dk] = v;
    }
  }
  return x;
}

export function mergeExtras(a, b) {
  const out = emptyExtras(), A = a || emptyExtras(), B = b || emptyExtras();
  out.holiday.name = A.holiday?.name || B.holiday?.name || '';
  for (const k of new Set([...Object.keys(A.holiday?.done || {}), ...Object.keys(B.holiday?.done || {})])) out.holiday.done[k] = Math.max(A.holiday?.done?.[k] || 0, B.holiday?.done?.[k] || 0);
  for (const k of new Set([...Object.keys(A.holiday?.missions || {}), ...Object.keys(B.holiday?.missions || {})])) out.holiday.missions[k] = true;
  out.cert.name = A.cert?.name || B.cert?.name || '';
  for (const k of new Set([...Object.keys(A.cert?.dates || {}), ...Object.keys(B.cert?.dates || {})])) {
    const d = [A.cert?.dates?.[k], B.cert?.dates?.[k]].filter(Boolean).sort();
    out.cert.dates[k] = d[0];                       // the first day it was issued wins
  }
  return out;
}

export function sameExtras(a, b) { return JSON.stringify(mergeExtras(a, a)) === JSON.stringify(mergeExtras(b, b)); }

export function sanitiseExtras(x) {
  const out = emptyExtras(), m = mergeExtras(x, null);
  out.holiday.name = clean(m.holiday.name, 40);
  for (const [k, v] of Object.entries(m.holiday.done).slice(0, 80)) if (ID.test(k) && v >= 1 && v <= 3) out.holiday.done[k] = v;
  for (const k of Object.keys(m.holiday.missions).slice(0, 80)) if (ID.test(k)) out.holiday.missions[k] = true;
  out.cert.name = clean(m.cert.name, 40);
  for (const [k, v] of Object.entries(m.cert.dates).slice(0, 80)) if (DATE_KEY.test(k) && /^\d{4}-\d{2}-\d{2}$/.test(v)) out.cert.dates[k] = v;
  return out;
}

export function applyExtrasToStorage(store, x) {
  try {
    const h = JSON.parse(store.getItem(HC_KEY) || 'null') || {};
    const merged = { sound: false, last: '', ...h, name: x.holiday.name || h.name || '', done: { ...(h.done || {}), ...x.holiday.done }, missions: { ...(h.missions || {}), ...x.holiday.missions } };
    store.setItem(HC_KEY, JSON.stringify(merged));
  } catch (e) { /* ignore */ }
  if (x.cert.name && !store.getItem('tb:certname')) store.setItem('tb:certname', x.cert.name);
  for (const [dk, v] of Object.entries(x.cert.dates)) {
    const [kind, id, tier] = dk.split('~');
    store.setItem('tb:certdate:' + kind + '/' + id + ':' + tier, v);
  }
}
