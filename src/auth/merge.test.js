import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeSnapshots, sanitise, snapshotFromStorage, applySnapshotToStorage, sameSnapshot } from './merge.js';

class Store {
  constructor() { this.m = new Map(); }
  get length() { return this.m.size; }
  key(i) { return [...this.m.keys()][i] ?? null; }
  getItem(k) { return this.m.has(k) ? this.m.get(k) : null; }
  setItem(k, v) { this.m.set(k, String(v)); }
}

test('done lists are unioned and phases take the larger value', () => {
  const a = { done: { 'techbase-css': ['lesson_01.html'] }, phases: { techbase_css_l02: 3 }, last: { u: 'techbase-css/lessons/lesson_02.html', t: 'A', at: 5 } };
  const b = { done: { 'techbase-css': ['lesson_02.html'], 'techbase-html': ['lesson_01.html'] }, phases: { techbase_css_l02: 2, techbase_css_l03: 4 }, last: { u: 'techbase-html/lessons/lesson_01.html', t: 'B', at: 9 } };
  const m = mergeSnapshots(a, b);
  assert.deepEqual(m.done['techbase-css'], ['lesson_01.html', 'lesson_02.html']);
  assert.deepEqual(m.done['techbase-html'], ['lesson_01.html']);
  assert.equal(m.phases.techbase_css_l02, 3);
  assert.equal(m.phases.techbase_css_l03, 4);
  assert.equal(m.last.t, 'B');
});

test('merging with nothing changes nothing', () => {
  const a = { done: { x: ['a'] }, phases: {}, last: null };
  assert.ok(sameSnapshot(mergeSnapshots(a, null), a));
});

test('storage round trip', () => {
  const s = new Store();
  s.setItem('tb:done:techbase-css', JSON.stringify(['lesson_01.html']));
  s.setItem('techbase_css_l05', '4');
  s.setItem('tb:last', JSON.stringify({ s: 'techbase-css', u: 'techbase-css/lessons/lesson_01.html', t: 'T', at: 1 }));
  s.setItem('unrelated', 'x');
  const snap = snapshotFromStorage(s);
  assert.deepEqual(snap.done, { 'techbase-css': ['lesson_01.html'] });
  assert.equal(snap.phases.techbase_css_l05, 4);
  const t = new Store();
  applySnapshotToStorage(t, snap);
  assert.equal(t.getItem('techbase_css_l05'), '4');
  assert.equal(t.getItem('unrelated'), null);
});

test('sanitise drops malformed entries', () => {
  const out = sanitise({ done: { 'bad key!': ['a'], ok: ['x.html', '<script>'] }, phases: { evil: 5, techbase_css_l01: 2 }, last: { u: 'http://evil', t: 'x' } });
  assert.deepEqual(Object.keys(out.done), ['ok']);
  assert.deepEqual(out.done.ok, ['x.html']);
  assert.deepEqual(Object.keys(out.phases), ['techbase_css_l01']);
  assert.equal(out.last, null);
});

import { extrasFromStorage, mergeExtras, sanitiseExtras, applyExtrasToStorage, sameExtras } from './merge.js';

test('holiday progress and certificate dates follow the learner across devices', () => {
  const phone = new Store();
  phone.setItem('tb-holiday-v1', JSON.stringify({ name: 'Ada', done: { e1: 2, e2: 3 }, missions: { eo1: true }, sound: true, last: 'explorers' }));
  phone.setItem('tb:certname', 'Ada Obi');
  phone.setItem('tb:certdate:course/techbase-python:completion', '2026-12-20');
  const laptop = new Store();
  laptop.setItem('tb-holiday-v1', JSON.stringify({ name: '', done: { e1: 3, e3: 1 }, missions: {}, sound: false, last: 'builders' }));
  laptop.setItem('tb:certdate:course/techbase-python:completion', '2026-12-18');

  const merged = mergeExtras(extrasFromStorage(laptop), sanitiseExtras(extrasFromStorage(phone)));
  assert.deepEqual(merged.holiday.done, { e1: 3, e2: 3, e3: 1 });          // best stars win
  assert.equal(merged.holiday.missions.eo1, true);
  assert.equal(merged.cert.name, 'Ada Obi');
  assert.equal(merged.cert.dates['course~techbase-python~completion'], '2026-12-18'); // earliest date wins

  applyExtrasToStorage(laptop, merged);
  const h = JSON.parse(laptop.getItem('tb-holiday-v1'));
  assert.equal(h.done.e2, 3);
  assert.equal(h.last, 'builders');                                          // device-only settings are kept
  assert.equal(laptop.getItem('tb:certname'), 'Ada Obi');
  assert.ok(sameExtras(extrasFromStorage(laptop), merged));
});

test('extras are cleaned before they are sent', () => {
  const x = sanitiseExtras({ holiday: { name: '<b>Ada</b>', done: { e1: 9, '../x': 2, e2: 2 }, missions: { 'bad id': true } }, cert: { name: 'A'.repeat(90), dates: { nope: '2026-01-01' } } });
  assert.deepEqual(x.holiday.done, { e2: 2 });
  assert.deepEqual(x.holiday.missions, {});
  assert.equal(x.cert.name.length, 40);
  assert.deepEqual(x.cert.dates, {});
  assert.ok(!x.holiday.name.includes('<'));
});
