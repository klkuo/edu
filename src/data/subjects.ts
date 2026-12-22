import type { CapLevel, ExamDistrictId, Semester, SubjectMeta } from "@/types/edu";

export const SEMESTERS: { id: Semester; label: string; grade: "7" | "8" | "9" }[] = [
  { id: "7A", label: "國七上", grade: "7" },
  { id: "7B", label: "國七下", grade: "7" },
  { id: "8A", label: "國八上", grade: "8" },
  { id: "8B", label: "國八下", grade: "8" },
  { id: "9A", label: "國九上", grade: "9" },
  { id: "9B", label: "國九下", grade: "9" },
];

export const SUBJECTS: SubjectMeta[] = [
  {
    id: "chinese",
    name: "國文",
    shortName: "國",
    description: "形音義、成語修辭、文言文脈絡與長文素養閱讀",
    accent: "#dc2626",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    subDisciplines: ["語文常識", "文言文", "白話閱讀"],
  },
  {
    id: "english",
    name: "英語",
    shortName: "英",
    description: "1200／2000 單字、時態句型樹、長篇閱讀與英聽模擬",
    accent: "#2563eb",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    subDisciplines: ["文法句型", "閱讀理解", "英語聽力"],
  },
  {
    id: "math",
    name: "數學",
    shortName: "數",
    description: "數與量、代數、幾何、函數機率與非選擇題論證",
    accent: "#7c3aed",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
    subDisciplines: ["數與代數", "幾何", "函數與統計"],
  },
  {
    id: "social",
    name: "社會",
    shortName: "社",
    description: "歷史時間軸、地理圖表判讀與公民生活法政經濟",
    accent: "#d97706",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    subDisciplines: ["歷史", "地理", "公民"],
  },
  {
    id: "science",
    name: "自然",
    shortName: "自",
    description: "生物、理化實驗變因計算與地球科學跨冊整合",
    accent: "#059669",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    subDisciplines: ["生物", "理化", "地球科學"],
  },
  {
    id: "writing",
    name: "寫作測驗",
    shortName: "作",
    description: "心測中心 1～6 級分規準、立意取材、結構修辭訓練",
    accent: "#db2777",
    badgeClass: "bg-pink-50 text-pink-700 border-pink-200",
    subDisciplines: ["記敘抒情", "論說思辨", "圖表引導"],
  },
];

export const CAP_LEVELS: CapLevel[] = ["A++", "A+", "A", "B++", "B+", "B", "C"];

export interface DistrictConfig {
  id: ExamDistrictId;
  name: string;
  maxScoreLabel: string;
  scoreNote: string;
  calculate: (levels: CapLevel[], writingScore: number) => { total: number; max: number; detail: string };
  benchmarks: { school: string; minScore: number; note: string }[];
}

const jibeiPoints: Record<CapLevel, number> = {
  "A++": 7,
  "A+": 6,
  A: 5,
  "B++": 4,
  "B+": 3,
  B: 2,
  C: 1,
};

const basicPoints: Record<CapLevel, number> = {
  "A++": 6,
  "A+": 6,
  A: 6,
  "B++": 4,
  "B+": 4,
  B: 4,
  C: 2,
};

const plusPoints: Record<CapLevel, number> = {
  "A++": 7,
  "A+": 6,
  A: 5,
  "B++": 4,
  "B+": 3,
  B: 2,
  C: 1,
};

export const EXAM_DISTRICTS: DistrictConfig[] = [
  {
    id: "jibei",
    name: "基北區（36 積分制）",
    maxScoreLabel: "36 分",
    scoreNote: "五科各 1~7 分（A++=7, A+=6, A=5, B++=4, B+=3, B=2, C=1）＋ 作文最高 1 分（5級分0.8、6級分1.0）",
    calculate: (levels, writingScore) => {
      const subjectSum = levels.reduce((acc, lv) => acc + jibeiPoints[lv], 0);
      const writingBonus =
        writingScore >= 6 ? 1 : writingScore === 5 ? 0.8 : writingScore === 4 ? 0.6 : writingScore === 3 ? 0.4 : writingScore === 2 ? 0.2 : 0.1;
      const total = Number((subjectSum + writingBonus).toFixed(1));
      return { total, max: 36, detail: `五科 ${subjectSum} 分 ＋ 作文 ${writingBonus} 分` };
    },
    benchmarks: [
      { school: "建國中學 / 北一女中", minScore: 33.8, note: "通常需 5A 含 6 個以上 +" },
      { school: "師大附中", minScore: 32.8, note: "5A 約 5 個 +" },
      { school: "成功高中 / 中山女高", minScore: 30.8, note: "5A 基礎門檻" },
      { school: "松山高中", minScore: 29.8, note: "約 4A1B++ ~ 5A" },
      { school: "大同高中 / 政大附中", minScore: 28.6, note: "約 4A1B+" },
      { school: "板橋高中 / 中崙高中", minScore: 26.8, note: "約 3A2B++" },
      { school: "公立社區高中參考線", minScore: 18.0, note: "穩住 5B 以上即可上多數公立" },
    ],
  },
  {
    id: "zhongtou",
    name: "中投區（積分＋積點）",
    maxScoreLabel: "30 積分 / 111 積點",
    scoreNote: "五科 A=6、B=4、C=2（滿分30積分）；同分再比 111 積點（含標示與作文）",
    calculate: (levels, writingScore) => {
      const score = levels.reduce((acc, lv) => acc + basicPoints[lv], 0);
      const pts = levels.reduce((acc, lv) => acc + plusPoints[lv] * 3, 0) + writingScore;
      return { total: pts, max: 111, detail: `會考積分 ${score}/30，轉換積點 ${pts}/111` };
    },
    benchmarks: [
      { school: "台中一中 / 台中女中", minScore: 97, note: "5A 含 5 個以上 +" },
      { school: "興大附中", minScore: 91, note: "約 5A" },
      { school: "文華高中", minScore: 86, note: "約 4A1B++" },
      { school: "台中二中", minScore: 80, note: "約 3A2B++" },
      { school: "公立高中參考線", minScore: 60, note: "穩住 5B 區間" },
    ],
  },
  {
    id: "kaohsiung",
    name: "高雄區（30 積分＋35 積點）",
    maxScoreLabel: "35 積點",
    scoreNote: "先比五科 30 積分（A=6, B=4, C=2），再比五科標示積點（滿分 35 點）與作文",
    calculate: (levels, writingScore) => {
      const score = levels.reduce((acc, lv) => acc + basicPoints[lv], 0);
      const pts = levels.reduce((acc, lv) => acc + plusPoints[lv], 0);
      return { total: pts, max: 35, detail: `積分 ${score}/30，積點 ${pts}/35（作文 ${writingScore} 級分）` };
    },
    benchmarks: [
      { school: "高雄中學 / 高雄女中", minScore: 30, note: "5A 含 5 個以上 +" },
      { school: "高師大附中", minScore: 28, note: "約 5A" },
      { school: "鳳山高中", minScore: 25, note: "約 4A1B++" },
      { school: "瑞祥高中 / 新莊高中", minScore: 22, note: "約 3A2B+" },
    ],
  },
  {
    id: "taolian",
    name: "桃連區（33 積分制）",
    maxScoreLabel: "33 分",
    scoreNote: "五科各 6 分（精熟6/基礎4/待加強2）＋ 作文 3 分（5~6級分3分、4級分2分）",
    calculate: (levels, writingScore) => {
      const score = levels.reduce((acc, lv) => acc + basicPoints[lv], 0);
      const writing = writingScore >= 5 ? 3 : writingScore === 4 ? 2 : writingScore >= 2 ? 1 : 0;
      const plusCount = levels.reduce((acc, lv) => acc + (lv.endsWith("++") ? 2 : lv.endsWith("+") ? 1 : 0), 0);
      return { total: score + writing, max: 33, detail: `總積分 ${score + writing}/33（標示總計 ${plusCount} 個 +）` };
    },
    benchmarks: [
      { school: "武陵高中", minScore: 33, note: "5A 含 7~8 個以上 +" },
      { school: "中壢高中", minScore: 32, note: "5A 含 3~4 個 +" },
      { school: "桃園高中 / 內壢高中", minScore: 30, note: "約 4A1B ~ 5A" },
    ],
  },
  {
    id: "tainan",
    name: "台南區（30 積分＋標示）",
    maxScoreLabel: "35 積點",
    scoreNote: "五科積分（A=6, B=4, C=2）搭配標示精熟度比較",
    calculate: (levels, writingScore) => {
      const score = levels.reduce((acc, lv) => acc + basicPoints[lv], 0);
      const pts = levels.reduce((acc, lv) => acc + plusPoints[lv], 0);
      return { total: pts, max: 35, detail: `積分 ${score}/30，積點 ${pts}/35（作文 ${writingScore} 級分）` };
    },
    benchmarks: [
      { school: "台南一中 / 台南女中", minScore: 30, note: "5A 含 5 個以上 +" },
      { school: "家齊高中 / 台南二中", minScore: 25, note: "約 3A2B ~ 4A1B" },
      { school: "大灣高中 / 新化高中", minScore: 20, note: "約 1A4B ~ 2A3B" },
    ],
  },
];

export function scoreToCapLevel(ratio: number, subjectId?: string): CapLevel {
  const cutoffs: Record<string, [number, number, number, number, number, number]> = {
    chinese: [0.93, 0.88, 0.81, 0.69, 0.55, 0.4],
    english: [0.95, 0.91, 0.84, 0.72, 0.56, 0.35],
    math: [0.92, 0.84, 0.76, 0.64, 0.52, 0.36],
    social: [0.94, 0.89, 0.83, 0.72, 0.57, 0.41],
    science: [0.94, 0.88, 0.8, 0.68, 0.54, 0.38],
  };
  const [app, ap, a, bpp, bp, b] = (subjectId && cutoffs[subjectId]) || [
    0.93, 0.87, 0.8, 0.68, 0.56, 0.42,
  ];
  if (ratio >= app) return "A++";
  if (ratio >= ap) return "A+";
  if (ratio >= a) return "A";
  if (ratio >= bpp) return "B++";
  if (ratio >= bp) return "B+";
  if (ratio >= b) return "B";
  return "C";
}
