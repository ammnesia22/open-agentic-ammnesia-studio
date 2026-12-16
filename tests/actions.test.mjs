import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { App } from "../script.js";

test("catalog has five priced skills", () => {
  const s = App.page.getState();
  assert.equal(s.catalog.length, 5);
  assert.ok(s.catalog.every((c) => c.priceUsd > 0));
});
test("hook scorer rewards number, brevity, question, tension", () => {
  const r = App.page.scoreHook("16 months old, alone, one hug. Which would you choose?");
  assert.equal(r.score, 100);
});
test("bug checklist validates URL", () => {
  assert.equal(App.page.bugChecklist("not a url").ok, false);
  assert.equal(App.page.bugChecklist("https://example.com").checks.length, 6);
});
test("brief creation validates skill and goal", () => {
  assert.equal(App.page.createBrief({ skillId: "nope", goal: "a long enough goal" }).ok, false);
  const r = App.page.createBrief({ skillId: "picture-book-producer", goal: "A fox collects fallen stars" });
  assert.equal(r.ok, true);
});
test("manifest and network agree", async () => {
  const manifest = JSON.parse(await readFile(new URL("../agent-manifest.json", import.meta.url)));
  const network = JSON.parse(await readFile(new URL("../ammnesia_studio.network.json", import.meta.url)));
  assert.equal(manifest.networks[0].front_man, "studio_coordinator");
  assert.ok(network.tools.some((t) => t.name === "studio_coordinator"));
  assert.equal(manifest.actions.agentTools.length, 4);
});
