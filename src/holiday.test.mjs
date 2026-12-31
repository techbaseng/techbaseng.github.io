// Every Holiday Challenge robot level must be solvable by its model answer, with full stars.
import test from "node:test";
import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
// The engine is a plain browser script, so load it the way a browser would.
const mod = { exports: {} };
new Function("module", fs.readFileSync(path.join(root, "assets", "js", "holiday-engine.js"), "utf8"))(mod);
const E = mod.exports;
const data = JSON.parse(fs.readFileSync(path.join(root, "content", "holiday", "tasks.json"), "utf8"));

test("every robot level has a model answer worth three stars", () => {
  for (const [id, lv] of Object.entries(data.levels)) {
    const r = E.rate(lv, lv.solution);
    assert.ok(r.result.ok, `${id}: model answer does not reach the flag`);
    assert.strictEqual(r.result.gems, lv.stars.length, `${id}: model answer misses gems`);
    assert.strictEqual(r.stars, 3, `${id}: model answer should earn 3 stars`);
  }
});

test("a robot that hits a wall or the edge fails", () => {
  const lv = data.levels.A1;
  assert.strictEqual(E.simulate(lv, ["L", "F"]).ok, false);
  assert.strictEqual(E.simulate(lv, ["F", "F", "F", "F"]).bumped, true);
});

test("tasks point at real levels and are well formed", () => {
  const ids = new Set();
  for (const b of data.bands) {
    assert.ok(b.tasks.length >= 8 && b.missions.length >= 3, `${b.id}: too few tasks`);
    for (const t of b.tasks) {
      assert.ok(!ids.has(t.id), `duplicate id ${t.id}`); ids.add(t.id);
      assert.ok(data.tracks[t.track], `${t.id}: unknown track`);
      if (t.type === "blocks") assert.ok(data.levels[t.level], `${t.id}: unknown level`);
      if (t.type === "quiz") for (const q of t.questions) assert.ok(q.a >= 0 && q.a < q.options.length, `${t.id}: bad answer index`);
      if (t.type === "fill") {
        const n = (t.code.match(/\[\[\d+\]\]/g) || []).length;
        assert.strictEqual(n, t.blanks.length, `${t.id}: blanks do not match code`);
        for (const bl of t.blanks) assert.ok(bl.a < bl.opts.length);
      }
      if (t.type === "led") assert.ok(t.target.length === 5 && t.target.every((r) => /^[01]{5}$/.test(r)), `${t.id}: bad led pattern`);
      if (t.type === "sort") for (const it of t.items) assert.ok(it.b < t.buckets.length);
      if (t.type === "html") for (const g of t.goals) new RegExp(g.re, "i");
    }
  }
});

// ---- the other challenge types (content/holiday/arenas/*.json) ----
const arenaDir = path.join(root, "content", "holiday", "arenas");
const arenas = fs.readdirSync(arenaDir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(arenaDir, f), "utf8")));
test("every maze level in every challenge has a model answer worth three stars", () => {
  for (const ar of arenas) for (const [id, lv] of Object.entries(ar.levels || {})) {
    const r = E.rate(lv, lv.solution);
    assert.ok(r.result.ok, `${ar.id} ${id}: model answer does not reach the flag`);
    assert.strictEqual(r.stars, 3, `${ar.id} ${id}: model answer should earn 3 stars`);
  }
});
test("challenge tasks are well formed and have unique ids", () => {
  const seen = new Set(Object.values(data.bands).flatMap((b) => b.tasks.map((t) => t.id)));
  for (const ar of arenas) for (const b of ar.bands) for (const t of b.tasks) {
    assert.ok(/^[a-z0-9]{1,8}$/.test(t.id), `${t.id}: bad id`);
    assert.ok(!seen.has(t.id), `duplicate id ${t.id}`); seen.add(t.id);
    assert.ok(ar.tracks[t.track], `${t.id}: unknown track`);
    if (t.type === "blocks") assert.ok(ar.levels[t.level], `${t.id}: unknown level`);
    if (t.type === "quiz") for (const q of t.questions) assert.ok(q.a >= 0 && q.a < q.options.length, `${t.id}: bad answer index`);
    if (t.type === "fill") { assert.strictEqual((t.code.match(/\[\[\d+\]\]/g) || []).length, t.blanks.length, `${t.id}: blanks`); for (const bl of t.blanks) assert.ok(bl.a < bl.opts.length); }
    if (t.type === "sort") for (const it of t.items) assert.ok(it.b < t.buckets.length);
    if (t.type === "order") assert.ok(t.steps.length >= 3);
    if (t.type === "type") assert.ok(t.text.length > 5 && t.text.length < 400, `${t.id}: typing text length`);
    if (t.type === "html") {
      assert.ok(t.solution, `${t.id}: needs a model answer`);
      for (const g of t.goals) assert.ok((t.solution.match(new RegExp(g.re, "gi")) || []).length >= (g.min || 1), `${t.id}: model answer fails "${g.label}"`);
      for (const g of t.goals) assert.ok(!new RegExp(g.re, "i").test(t.starter) || /^<!--|^<style|^<button|^<p id/.test(t.starter), `${t.id}: starter already ticks "${g.label}"`);
    }
  }
});
