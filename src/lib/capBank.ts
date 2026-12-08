import { getNodeById } from "@/data/curriculum";
import { PRACTICE_QUESTIONS } from "@/data/questions";
import type { PracticeQuestion, SubjectId } from "@/types/edu";

interface RawCapItem {
  id: string;
  s: SubjectId;
  y: number;
  n: number;
  nid: string;
  stem: string;
  opts: [string, string, string, string];
  ans: number;
  img?: string;
  p?: string;
  pimg?: string;
  exp?: string;
}

const subjectCache: Partial<Record<SubjectId, PracticeQuestion[]>> = {};

export async function loadFullSubjectQuestions(subjectId: SubjectId): Promise<PracticeQuestion[]> {
  if (subjectId === "writing") {
    return PRACTICE_QUESTIONS.filter((q) => q.subjectId === "writing");
  }
  if (subjectCache[subjectId]) {
    return subjectCache[subjectId]!;
  }

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const curated = PRACTICE_QUESTIONS.filter((q) => q.subjectId === subjectId);

  try {
    const res = await fetch(`${basePath}/data/cap-${subjectId}.json`);
    if (!res.ok) throw new Error("Failed to load cap json");
    const rawList: RawCapItem[] = await res.json();

    // Index curated official questions by "year-qno" so we keep our rich KaTeX + detailed explanation version
    const curatedKeys = new Set(
      curated
        .filter((q) => q.sourceType === "cap_past" && q.capYear && q.capQuestionNo)
        .map((q) => `${q.capYear}-${q.capQuestionNo}`)
    );

    const officialConverted: PracticeQuestion[] = rawList
      .filter((r) => !curatedKeys.has(`${r.y}-${r.n}`))
      .map((r) => {
        const node = getNodeById(r.nid);
        const ansLetter = String.fromCharCode(65 + r.ans);
        return {
          id: r.id,
          subjectId: r.s,
          nodeIds: [r.nid],
          sourceType: "cap_past",
          capYear: r.y,
          capQuestionNo: r.n,
          variationType: "original",
          difficulty: r.n <= 12 ? "C" : r.n <= 30 ? "B" : "A",
          stem: r.stem,
          options: r.opts,
          correctIndex: r.ans,
          imageUrl: r.img ? `${basePath}${r.img}` : undefined,
          passage: r.p || undefined,
          passageImageUrl: r.pimg ? `${basePath}${r.pimg}` : undefined,
          explanation:
            r.exp ||
            `【${r.y} 年國中教育會考官方參考答案：(${ansLetter})】本題對應 108 課綱「${node ? `${node.semester} ${node.title}` : r.nid}」，可點擊上方課綱標籤回學習室複習核心觀念或向 AI 家教提問細節。`,
          socraticHint: node
            ? `提示：本題考的是「${node.unitTitle}」的核心概念——${node.keyPoints[0]}`
            : "仔細閱讀題幹關鍵詞與選項差異，先排除明顯與事實不符的選項！",
        };
      });

    // Put curated questions (with variations & rich KaTeX) first, then all remaining official CAP questions sorted by year desc & qno asc
    officialConverted.sort((a, b) => (b.capYear ?? 0) - (a.capYear ?? 0) || (a.capQuestionNo ?? 0) - (b.capQuestionNo ?? 0));
    const merged = [...curated, ...officialConverted];
    subjectCache[subjectId] = merged;
    return merged;
  } catch {
    return curated;
  }
}
