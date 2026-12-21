import type { VocabLevel } from "@/types/edu";

export const VOCAB_LEVEL_META: Record<
  VocabLevel,
  { label: string; subtitle: string; badgeClass: string; goal: string }
> = {
  "1200": {
    label: "1200 基礎必考",
    subtitle: "國中會考核心詞彙（國七～國八必熟）",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    goal: "穩拿 B++～A 的第一道防線",
  },
  "3000": {
    label: "3000 進階閱讀",
    subtitle: "會考長篇閱讀＋高一銜接高頻字",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    goal: "衝刺 A+～A++ 的關鍵字彙",
  },
  "5000": {
    label: "5000 素養拔尖",
    subtitle: "跨領域科普／新聞／高中先修挑戰",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
    goal: "讀懂長難題組、拉開頂尖差距",
  },
};
