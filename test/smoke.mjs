// Tripwires for what a build does not catch: a figure, picture or old address that no longer matches.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
await import("../public/site/data.js");
globalThis.window = globalThis;
await import("../public/site/umbrella.js");
const S = globalThis.SITE;

test("8 projects, each with a preview picture, proof links and text in both languages", () => {
  assert.equal(S.projects.length, 8);
  for (const p of S.projects) {
    assert.ok(existsSync(`public/img/share-${p.slug}.jpg`), p.slug);
    assert.ok(p.proof[1].length, p.slug);
    for (const pair of [p.kind, p.line, p.sign, p.puddle, ...p.now, ...p.body.flat()]) assert.ok(pair.length === 2 && pair.every(Boolean), `${p.slug}: ${pair}`);
  }
  for (const pair of [S.more.h, S.more.p, ...S.more.apps.flatMap((x) => [x.alt, x.line])]) assert.ok(pair.length === 2 && pair.every(Boolean), `more: ${pair}`);
});

test("the umbrella still shows what the shipped model does: 25 of 44 caught, 37 false alarms", () => {
  assert.equal(RISK.red.length, 44);
  assert.equal(RISK.red.filter((v) => v > 100).length, 25);
  assert.equal(RISK.ok.filter((v) => v > 100).length, 37);
});

test("every local file the site names exists", () => {
  const text = ["data.js", "site.js"].map((f) => readFileSync(`public/site/${f}`, "utf-8")).join();
  const files = new Set(text.match(/\/(img|cv|paper)\/[\w-]+\.\w+/g));
  assert.ok(files.size >= 8);
  for (const f of files) assert.ok(existsSync(`public${f}`), f);
});

test("old project addresses lead to a project", async () => {
  const { moved } = await import("../next.config.ts");
  assert.equal(Object.keys(moved).length, 8);
  for (const to of Object.values(moved)) assert.ok(S.projects.some((p) => p.slug === to), to);
});
