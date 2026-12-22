export type SubjectId = 'chinese' | 'english' | 'math' | 'social' | 'science' | 'writing';

export type Semester = '7A' | '7B' | '8A' | '8B' | '9A' | '9B';

export type CapLevel = 'A++' | 'A+' | 'A' | 'B++' | 'B+' | 'B' | 'C';

export type ExamDistrictId = 'jibei' | 'zhongtou' | 'kaohsiung' | 'taolian' | 'tainan';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
  accent: string;
  badgeClass: string;
  subDisciplines?: string[];
}

export type VariationType = 'original' | 'number_swap' | 'trap_reverse' | 'context_shift';

export interface PracticeQuestion {
  id: string;
  subjectId: SubjectId;
  nodeIds: string[];
  sourceType: 'practice' | 'cap_past' | 'mock';
  capYear?: number;
  capQuestionNo?: number;
  variationType?: VariationType;
  variationLabel?: string;
  parentQuestionId?: string;
  difficulty: 'A' | 'B' | 'C';
  stem: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  socraticHint: string;
  imageUrl?: string; // 歷屆會考原卷裁切題圖
  passage?: string; // 題組閱讀原文／資料文字
  passageImageUrl?: string; // 題組原卷資料／詩作／圖表裁切圖
  audioTranscript?: string; // 英聽語音模擬逐字稿
}

export interface KnowledgeEdge {
  targetId: string;
  type: 'prerequisite' | 'extension' | 'cross_subject';
  reason: string;
}

export interface RealLifeScenario {
  title: string;
  scenario: string;
  takeaway: string;
}

export interface ExampleSentence {
  en: string;
  zh: string;
  highlight: string;
}

export interface KnowledgeNode {
  id: string;
  subjectId: SubjectId;
  semester: Semester;
  subDiscipline?: string;
  unitTitle: string;
  curriculumCode: string;
  title: string;
  summary: string;
  keyPoints: string[];
  formulasOrRules?: string[];
  misconceptions: string[];
  realLifeScenarios?: RealLifeScenario[];
  exampleSentences?: ExampleSentence[];
  capFrequency: 'high' | 'medium' | 'low';
  feynmanPrompt: string;
  feynmanKeywords: string[];
  edges: KnowledgeEdge[];
}

export interface NodeMastery {
  nodeId: string;
  score: number; // 0-100
  feynmanPassed: boolean;
  reviewCount: number;
  lastStudiedAt: string;
  nextReviewAt: string;
}

export interface MistakeRecord {
  id: string;
  subjectId: SubjectId;
  nodeId?: string;
  questionId?: string;
  stem: string;
  options?: [string, string, string, string];
  correctIndex?: number;
  userWrongAnswer: string;
  correctAnswer: string;
  explanation: string;
  reflectionNote: string;
  imageUrl?: string;
  passage?: string;
  passageImageUrl?: string;
  imageDataUrl?: string;
  srsStage: number; // 0:1d, 1:3d, 2:7d, 3:14d, 4:mastered
  nextReviewAt: string;
  lastReviewedAt?: string;
  resolved: boolean;
  createdAt: string;
}

export interface ExamAttempt {
  id: string;
  subjectId: SubjectId;
  title: string;
  correctCount: number;
  totalCount: number;
  capLevel: CapLevel | string;
  weakNodeIds: string[];
  createdAt: string;
}

export interface WritingSubmission {
  id: string;
  promptTitle: string;
  mode: 'writing' | 'math_non_choice';
  content: string;
  estimatedLevel: string; // e.g. "5級分" or "2分（滿分3分）"
  feedback: {
    strengths: string[];
    improvements: string[];
    rubricScores: { label: string; score: string; comment: string }[];
    upgradedSample: string;
  };
  createdAt: string;
}

export type VocabLevel = '1200' | '3000' | '5000';

export interface VocabItem {
  id: string;
  word: string;
  phonetic: string;
  pos: string;
  level: VocabLevel;
  topic: string;
  zh: string;
  collocation: string;
  exampleEn: string;
  exampleZh: string;
}

export interface UserProfile {
  displayName: string;
  grade: '7' | '8' | '9';
  district: ExamDistrictId;
  targetSchool: string;
  capExamDate: string; // YYYY-MM-DD
  geminiApiKey: string;
  planTier: 'beta_full'; // 封閉期全開放，預留未來轉商用
}
