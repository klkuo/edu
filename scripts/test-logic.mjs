import assert from "node:assert/strict";
import { EXAM_DISTRICTS, scoreToCapLevel } from "../src/data/subjects.ts";
import { getEndOfLocalDayTs, getLocalDateKey } from "../src/lib/date.ts";
import { isSafeAssetPath, isSafeImageDataUrl } from "../src/lib/imageUpload.ts";
import { parseDialogueTurns } from "../src/lib/tts.ts";

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
}

// 1. scoreToCapLevel default & subject-specific boundaries
test("scoreToCapLevel default boundaries", () => {
  assert.equal(scoreToCapLevel(1.0), "A++");
  assert.equal(scoreToCapLevel(0.93), "A++");
  assert.equal(scoreToCapLevel(0.92), "A+");
  assert.equal(scoreToCapLevel(0.87), "A+");
  assert.equal(scoreToCapLevel(0.85), "A");
  assert.equal(scoreToCapLevel(0.8), "A");
  assert.equal(scoreToCapLevel(0.75), "B++");
  assert.equal(scoreToCapLevel(0.68), "B++");
  assert.equal(scoreToCapLevel(0.65), "B+");
  assert.equal(scoreToCapLevel(0.56), "B+");
  assert.equal(scoreToCapLevel(0.45), "B");
  assert.equal(scoreToCapLevel(0.42), "B");
  assert.equal(scoreToCapLevel(0.2), "C");
  assert.equal(scoreToCapLevel(0), "C");
});

test("scoreToCapLevel subject-specific cutoffs", () => {
  assert.equal(scoreToCapLevel(0.92, "math"), "A++");
  assert.equal(scoreToCapLevel(0.92, "english"), "A+");
  assert.equal(scoreToCapLevel(0.84, "math"), "A+");
  assert.equal(scoreToCapLevel(0.84, "english"), "A");
  assert.equal(scoreToCapLevel(0.36, "math"), "B");
  assert.equal(scoreToCapLevel(0.36, "chinese"), "C");
});

// 2. EXAM_DISTRICTS calculation invariants
test("EXAM_DISTRICTS contains all 5 supported districts", () => {
  const ids = EXAM_DISTRICTS.map((d) => d.id);
  assert.deepEqual(ids, ["jibei", "zhongtou", "kaohsiung", "taolian", "tainan"]);
});

test("EXAM_DISTRICTS max/min bounds", () => {
  const allApp = ["A++", "A++", "A++", "A++", "A++"];
  const allC = ["C", "C", "C", "C", "C"];
  for (const district of EXAM_DISTRICTS) {
    const best = district.calculate(allApp, 6);
    assert.equal(best.total, best.max, `${district.id} all-A++ + writing 6 should equal max`);
    const worst = district.calculate(allC, 1);
    assert.ok(worst.total >= 0 && worst.total < best.max, `${district.id} all-C should stay within valid bounds`);
    assert.ok(worst.detail.length > 0, `${district.id} detail should be non-empty`);
  }
});

test("jibei exact scoring examples", () => {
  const jibei = EXAM_DISTRICTS.find((d) => d.id === "jibei");
  assert.ok(jibei);
  assert.equal(jibei.calculate(["A++", "A+", "A", "B++", "B+"], 5).total, 25.8);
  assert.equal(jibei.calculate(["A++", "A++", "A++", "A++", "A++"], 6).total, 36);
});

// 3. isSafeImageDataUrl & isSafeAssetPath security checks
test("isSafeImageDataUrl accepts valid raster data URLs", () => {
  assert.equal(isSafeImageDataUrl("data:image/jpeg;base64,/9j/4AAQSkZJRg=="), true);
  assert.equal(isSafeImageDataUrl("data:image/png;base64,iVBORw0KGgo="), true);
  assert.equal(isSafeImageDataUrl("data:image/webp;base64,UklGRh4AAABXRUJQ"), true);
});

test("isSafeImageDataUrl rejects unsafe or oversized inputs", () => {
  assert.equal(isSafeImageDataUrl("data:image/svg+xml;base64,PHN2Zz4="), false);
  assert.equal(isSafeImageDataUrl("javascript:alert(1)"), false);
  assert.equal(isSafeImageDataUrl(""), false);
  assert.equal(isSafeImageDataUrl(null), false);
  assert.equal(isSafeImageDataUrl("data:image/jpeg;base64," + "A".repeat(800_000)), false);
});

test("isSafeAssetPath restricts to /cap-imgs raster files", () => {
  assert.equal(isSafeAssetPath("/cap-imgs/115-math-q1.webp"), true);
  assert.equal(isSafeAssetPath("/edu/cap-imgs/114-sci-q2.png"), true);
  assert.equal(isSafeAssetPath("/cap-imgs/../secret.webp"), false);
  assert.equal(isSafeAssetPath("https://evil.example/a.png"), false);
  assert.equal(isSafeAssetPath("/cap-imgs/xss.svg"), false);
});

// 4. Local date helpers
test("getLocalDateKey formats YYYY-MM-DD in local time", () => {
  const d = new Date(2026, 0, 5, 1, 30, 0); // Jan 5, 2026 01:30 local
  assert.equal(getLocalDateKey(d), "2026-01-05");
  const d2 = new Date(2026, 11, 22, 23, 59, 59); // Dec 22, 2026
  assert.equal(getLocalDateKey(d2), "2026-12-22");
});

test("getEndOfLocalDayTs returns 23:59:59.999 local", () => {
  const d = new Date(2026, 4, 16, 8, 15, 0);
  const end = new Date(getEndOfLocalDayTs(d));
  assert.equal(end.getFullYear(), 2026);
  assert.equal(end.getMonth(), 4);
  assert.equal(end.getDate(), 16);
  assert.equal(end.getHours(), 23);
  assert.equal(end.getMinutes(), 59);
  assert.equal(end.getSeconds(), 59);
  assert.equal(end.getMilliseconds(), 999);
});

// 5. parseDialogueTurns speaker role parsing
test("parseDialogueTurns assigns male/female/narrator roles", () => {
  const turns = parseDialogueTurns(
    "Man: Excuse me, where is the bank? Woman: Go straight and turn left. Question: What is the man looking for?"
  );
  assert.deepEqual(turns, [
    { role: "male", text: "Excuse me, where is the bank?" },
    { role: "female", text: "Go straight and turn left." },
    { role: "narrator", text: "What is the man looking for?" },
  ]);
});

test("parseDialogueTurns handles Boy/Girl and plain narration", () => {
  assert.deepEqual(parseDialogueTurns("Boy: Hi! Girl: Hello!"), [
    { role: "male", text: "Hi!" },
    { role: "female", text: "Hello!" },
  ]);
  assert.deepEqual(parseDialogueTurns("  A simple announcement.  "), [
    { role: "narrator", text: "A simple announcement." },
  ]);
});

console.log(`PASS: ${passed} pure-logic unit tests OK.`);
