import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

const SUBJECT_PREFIX = {
  chinese: "chi-",
  english: "eng-",
  math: "math-",
  social: "soc-",
  science: "sci-",
  writing: "wri-",
};

// 1. Collect all KnowledgeNode IDs and check curriculum integrity
const nodes = new Map();
const curriculumFiles = [
  "src/data/curriculum-math-sci.ts",
  "src/data/curriculum-lang-soc.ts",
  "src/data/curriculum-chapters.ts",
];
const edgeTargets = [];
for (const file of curriculumFiles) {
  const txt = fs.readFileSync(path.join(root, file), "utf8");
  assert(!txt.includes("「「"), `Double opening corner quote "「「" found in ${file}`);

  const re = /"?id"?:\s*"([^"]+)",\s*"?subjectId"?:\s*"([^"]+)",\s*"?semester"?:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(txt)) !== null) {
    assert(!nodes.has(m[1]), `Duplicate KnowledgeNode id: ${m[1]} in ${file}`);
    nodes.set(m[1], { subjectId: m[2], semester: m[3] });
  }

  const edgeRe = /"?targetId"?:\s*"([^"]+)"/g;
  while ((m = edgeRe.exec(txt)) !== null) {
    edgeTargets.push({ file, targetId: m[1] });
  }

  // Ensure Bio/EarthSci nodes do not contain copy-pasted physics text ("速率與加速度")
  const blocks = txt.split(/(?=\{\s*\n\s*"?id"?:\s*")/);
  for (const b of blocks) {
    const id = b.match(/"?id"?:\s*"([^"]+)"/)?.[1];
    if (!id) continue;
    const isBioOrEarth =
      id.startsWith("sci-7a-") ||
      id.startsWith("sci-7b-") ||
      id === "sci-9b-2" ||
      id === "sci-9b-3";
    if (isBioOrEarth) {
      assert(
        !b.includes("速率與加速度"),
        `Bio/EarthSci node ${id} in ${file} must not contain physics text "速率與加速度"`
      );
    }
  }
}
assert(nodes.size === 99, `Expected 99 KnowledgeNodes, got ${nodes.size}`);
for (const { file, targetId } of edgeTargets) {
  assert(nodes.has(targetId), `Broken edge targetId "${targetId}" in ${file}`);
}

// 2. Verify all 99 syllabus chapters have unique valid 1-to-1 linkedNodeIds
const seenLinks = new Set();
let chapterCount = 0;
for (const file of ["src/data/syllabus-lang-math.ts", "src/data/syllabus-soc-sci-wri.ts"]) {
  const txt = fs.readFileSync(path.join(root, file), "utf8");
  let curSub = null;
  let curSem = null;
  for (const line of txt.split("\n")) {
    const ms = line.match(/subjectId:\s*"([^"]+)"/);
    if (ms) curSub = ms[1];
    const msem = line.match(/semester:\s*"([^"]+)"/);
    if (msem) curSem = msem[1];
    const mn = line.match(/linkedNodeId:\s*"([^"]+)"/);
    if (mn) {
      chapterCount++;
      const nid = mn[1];
      assert(!seenLinks.has(nid), `Duplicate syllabus linkedNodeId: ${nid} in ${file}`);
      seenLinks.add(nid);
      const node = nodes.get(nid);
      assert(Boolean(node), `Missing KnowledgeNode for syllabus link: ${nid}`);
      if (node) {
        assert(
          node.subjectId === curSub && node.semester === curSem,
          `Mismatch for ${nid}: syllabus ${curSub}/${curSem} vs node ${node.subjectId}/${node.semester}`
        );
      }
    }
  }
}
assert(chapterCount === 99, `Expected 99 syllabus chapters, got ${chapterCount}`);

// 3. Verify all 856 CAP questions + images on disk + clean Unicode
const badUnicodeRe = /[\u1000-\u109f\ue000-\uf8ff\ufffd]/;
let totalCap = 0;
for (const subj of ["chinese", "english", "math", "social", "science"]) {
  const p = path.join(root, "public", "data", `cap-${subj}.json`);
  const qs = JSON.parse(fs.readFileSync(p, "utf8"));
  totalCap += qs.length;
  for (const q of qs) {
    assert(Array.isArray(q.opts) && q.opts.length === 4, `${q.id} must have 4 options`);
    assert(q.opts.every((o) => typeof o === "string" && o.trim().length > 0), `${q.id} has empty option`);
    if (Array.isArray(q.opts)) {
      const uniq = new Set(q.opts.map((o) => (typeof o === "string" ? o.trim() : "")));
      assert(uniq.size === 4, `${q.id} has duplicate options`);
    }
    assert(Number.isInteger(q.ans) && q.ans >= 0 && q.ans <= 3, `${q.id} invalid ans=${q.ans}`);
    assert(typeof q.exp === "string" && q.exp.trim().length > 0, `${q.id} missing exp`);
    assert(nodes.has(q.nid), `${q.id} references unknown nid=${q.nid}`);
    if (typeof q.nid === "string") {
      assert(
        q.nid.startsWith(SUBJECT_PREFIX[subj]),
        `${q.id} nid=${q.nid} does not match subject ${subj}`
      );
    }
    for (const [field, val] of [
      ["stem", q.stem],
      ["p", q.p],
      ["exp", q.exp],
      ...(Array.isArray(q.opts) ? q.opts.map((o, i) => [`opts[${i}]`, o]) : []),
    ]) {
      if (typeof val === "string") {
        assert(!badUnicodeRe.test(val), `${q.id} ${field} contains stray PUA/Myanmar/replacement Unicode`);
      }
    }
    if (q.img) {
      assert(fs.existsSync(path.join(root, "public", q.img)), `${q.id} missing img file: ${q.img}`);
    }
    if (q.pimg) {
      assert(fs.existsSync(path.join(root, "public", q.pimg)), `${q.id} missing pimg file: ${q.pimg}`);
    }
  }
}
assert(totalCap === 856, `Expected 856 CAP questions, got ${totalCap}`);

// 4. Verify all 5,000 vocab entries
let totalVocab = 0;
for (const lv of ["1200", "3000", "5000"]) {
  const p = path.join(root, "public", "data", `vocab-${lv}.json`);
  const vs = JSON.parse(fs.readFileSync(p, "utf8"));
  totalVocab += vs.length;
  const seen = new Set();
  for (const v of vs) {
    assert(typeof v.w === "string" && v.w.trim().length > 0, `vocab-${lv} empty word`);
    assert(!seen.has(v.w.toLowerCase()), `vocab-${lv} duplicate word: ${v.w}`);
    seen.add(v.w.toLowerCase());
    assert(typeof v.zh === "string" && v.zh.trim().length > 0, `vocab-${lv} ${v.w} empty zh`);
    assert(v.zh.length <= 60, `vocab-${lv} ${v.w} zh too long (${v.zh.length})`);
    assert(typeof v.p === "string" && v.p.trim().length > 0, `vocab-${lv} ${v.w} empty phonetic`);
  }
}
assert(totalVocab === 5000, `Expected 5000 vocab entries, got ${totalVocab}`);

// 5. Study Enrichment (99/99), Deep-Dive (99/99), and Diagrams (>= 50)
const subjectModules = ["math", "science", "social", "chinese", "english", "writing"];

const enrichKeys = new Set();
for (const subj of subjectModules) {
  const file = `src/data/enrichment/${subj}.ts`;
  const txt = fs.readFileSync(path.join(root, file), "utf8");
  const re = /^\s*"((?:math|sci|chi|eng|soc|wri)-[a-z0-9-]+)":\s*\{/gm;
  let m;
  while ((m = re.exec(txt)) !== null) {
    assert(nodes.has(m[1]), `StudyEnrichment references unknown nodeId: ${m[1]} in ${file}`);
    assert(!enrichKeys.has(m[1]), `Duplicate StudyEnrichment nodeId: ${m[1]} in ${file}`);
    enrichKeys.add(m[1]);
  }
}
assert(enrichKeys.size === 99, `Expected 99 StudyEnrichment entries, got ${enrichKeys.size}`);

const deepDiveKeys = new Set();
for (const subj of subjectModules) {
  const file = `src/data/deep-dive/${subj}.ts`;
  const txt = fs.readFileSync(path.join(root, file), "utf8");
  const re = /^\s*"((?:math|sci|chi|eng|soc|wri)-[a-z0-9-]+)":\s*\{/gm;
  let m;
  while ((m = re.exec(txt)) !== null) {
    assert(nodes.has(m[1]), `UnitDeepDive references unknown nodeId: ${m[1]} in ${file}`);
    assert(!deepDiveKeys.has(m[1]), `Duplicate UnitDeepDive nodeId: ${m[1]} in ${file}`);
    deepDiveKeys.add(m[1]);
  }
}
assert(deepDiveKeys.size === 99, `Expected 99 UnitDeepDive entries, got ${deepDiveKeys.size}`);

const diagramKeys = new Set();
for (const subj of subjectModules) {
  const file = `src/components/diagrams/${subj}.tsx`;
  const txt = fs.readFileSync(path.join(root, file), "utf8");
  const re = /case\s+"((?:math|sci|chi|eng|soc|wri)-[a-z0-9-]+)":/g;
  let m;
  while ((m = re.exec(txt)) !== null) {
    assert(nodes.has(m[1]), `Diagram references unknown nodeId: ${m[1]} in ${file}`);
    assert(!diagramKeys.has(m[1]), `Duplicate Diagram nodeId: ${m[1]} in ${file}`);
    diagramKeys.add(m[1]);
  }
}
assert(diagramKeys.size >= 50, `Expected >= 50 Diagram entries, got ${diagramKeys.size}`);

// 6. Security invariants & P0 math-nc-3 sanity check
const aiSrc = fs.readFileSync(path.join(root, "src/lib/ai.ts"), "utf8");
assert(!aiSrc.includes("?key="), "Security: src/lib/ai.ts must not send Gemini API key in URL query string");
assert(aiSrc.includes("x-goog-api-key"), "Security: src/lib/ai.ts should use x-goog-api-key header");
assert(aiSrc.includes("8/3"), "P0 regression: src/lib/ai.ts math-nc-3 rubric should contain 8/3");
assert(!aiSrc.includes("10/3"), "P0 regression: src/lib/ai.ts math-nc-3 rubric must not contain 10/3");

const questionsSrc = fs.readFileSync(path.join(root, "src/data/questions.ts"), "utf8");
assert(questionsSrc.includes("AB = 10"), "P0 regression: src/data/questions.ts math-nc-3 should contain AB = 10");
assert(
  !questionsSrc.includes("AB = 6，BC = 10"),
  "P0 regression: src/data/questions.ts math-nc-3 must not contain AB = 6，BC = 10"
);

const schemaSql = fs.readFileSync(path.join(root, "supabase/schema.sql"), "utf8");
const rlsCount = (schemaSql.match(/enable row level security/gi) || []).length;
assert(rlsCount >= 10, `Security: supabase/schema.sql should enable RLS on all 10 tables (found ${rlsCount})`);

if (errors.length > 0) {
  console.error(`FAIL (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error("  -", e);
  process.exit(1);
}

console.log(
  `PASS: ${nodes.size} nodes, ${chapterCount} 1-to-1 syllabus links, ${enrichKeys.size} enrichment, ${deepDiveKeys.size} deep-dive, ${diagramKeys.size} diagrams, ${totalCap} CAP Qs, ${totalVocab} vocab words, P0 & security invariants OK.`
);
