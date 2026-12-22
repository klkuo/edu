"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Calculator,
  ClipboardCheck,
  Clock,
  LayoutGrid,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  X,
} from "lucide-react";
import { getNodeById, getNodesBySubject } from "@/data/curriculum";
import { PRACTICE_QUESTIONS } from "@/data/questions";
import { EXAM_DISTRICTS, SUBJECTS, scoreToCapLevel } from "@/data/subjects";
import { MathText } from "@/components/MathText";
import { ExamQuestionCard } from "@/components/exam/ExamQuestionCard";
import { PlacementTab } from "@/components/exam/PlacementTab";
import { WritingTab } from "@/components/exam/WritingTab";
import { loadFullSubjectQuestions } from "@/lib/capBank";
import { useEdu } from "@/lib/storage";
import { speakDialogue, stopSpeaking } from "@/lib/tts";
import type { CapLevel, ExamDistrictId, PracticeQuestion, SubjectId } from "@/types/edu";

type ExamTab = "mock" | "placement" | "writing";
type SourceFilter = "all" | "original" | "variation" | "listening";

function getExamDurationSeconds(subject: SubjectId, sourceFilter: SourceFilter): number {
  if (sourceFilter === "listening") return 25 * 60;
  if (subject === "math") return 80 * 60;
  if (subject === "english") return 60 * 60;
  return 70 * 60;
}

function formatTimer(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function ExamCenterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { profile, addExamAttempt, addMistake, recordNodeProgress, addWritingSubmission, writingSubmissions } =
    useEdu();

  const rawTab = searchParams.get("tab");
  const activeTab: ExamTab =
    rawTab === "placement" || rawTab === "writing" ? rawTab : "mock";
  const rawSub = searchParams.get("subject");
  const examSubject: SubjectId =
    rawSub && SUBJECTS.some((s) => s.id === rawSub && s.id !== "writing")
      ? (rawSub as SubjectId)
      : "math";
  const rawYear = searchParams.get("year");
  const examYear: number | "all" =
    rawYear === "all"
      ? "all"
      : rawYear && [112, 113, 114, 115].includes(Number(rawYear))
      ? Number(rawYear)
      : 115;
  const examUnitId = searchParams.get("unit") || "all";
  const rawSource = searchParams.get("source");
  const examSourceFilter: SourceFilter =
    rawSource === "original" || rawSource === "variation" || (rawSource === "listening" && examSubject === "english")
      ? rawSource
      : "all";

  // --- Tab 1: Mock Exam State ---
  const [bankBySubject, setBankBySubject] = useState<Partial<Record<SubjectId, PracticeQuestion[]>>>({});
  const loadedBank = useMemo(
    () => bankBySubject[examSubject] ?? PRACTICE_QUESTIONS.filter((q) => q.subjectId === examSubject),
    [bankBySubject, examSubject]
  );
  const bankLoading = !bankBySubject[examSubject];
  const [examPage, setExamPage] = useState(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedScopeIds, setSubmittedScopeIds] = useState<string[] | null>(null);
  const [showAnswerSheet, setShowAnswerSheet] = useState(true);
  const [speechRate, setSpeechRate] = useState(0.92);
  const [speakingQid, setSpeakingQid] = useState<string | null>(null);

  // Countdown timer
  const defaultDuration = getExamDurationSeconds(examSubject, examSourceFilter);
  const [timerKey, setTimerKey] = useState(`${examSubject}-${examSourceFilter}-${examYear}`);
  const [secondsLeft, setSecondsLeft] = useState(defaultDuration);
  const [timerRunning, setTimerRunning] = useState(false);

  const desiredTimerKey = `${examSubject}-${examSourceFilter}-${examYear}`;
  if (desiredTimerKey !== timerKey) {
    setTimerKey(desiredTimerKey);
    setSecondsLeft(defaultDuration);
    setTimerRunning(false);
  }

  useEffect(() => {
    if (!timerRunning || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, submitted]);

  // Confirm unanswered dialog
  const confirmDialogRef = useRef<HTMLDialogElement>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    const dialog = confirmDialogRef.current;
    if (!dialog) return;
    if (confirmOpen && !dialog.open) dialog.showModal();
    else if (!confirmOpen && dialog.open) dialog.close();
  }, [confirmOpen]);

  useEffect(() => {
    if (bankBySubject[examSubject]) return;
    let cancelled = false;
    loadFullSubjectQuestions(examSubject).then((list) => {
      if (!cancelled) {
        setBankBySubject((prev) => ({ ...prev, [examSubject]: list }));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [examSubject, bankBySubject]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const subjectUnits = useMemo(() => getNodesBySubject(examSubject), [examSubject]);

  const examQuestions = useMemo(() => {
    let pool = loadedBank;
    if (examSourceFilter === "listening") {
      return loadedBank.filter((q) => Boolean(q.audioTranscript));
    }
    if (examUnitId !== "all") {
      const direct = loadedBank.filter((q) => q.nodeIds.includes(examUnitId));
      if (direct.length > 0) {
        pool = direct;
      } else {
        const selectedNode = getNodeById(examUnitId);
        if (selectedNode) {
          const siblingIds = new Set(selectedNode.edges.map((e) => e.targetId));
          const kws = selectedNode.feynmanKeywords.filter((k) => k.length >= 2).map((k) => k.toLowerCase());
          const kwMatched = loadedBank.filter((q) => {
            const hay = `${q.stem} ${q.options.join(" ")} ${q.explanation}`.toLowerCase();
            return kws.some((kw) => hay.includes(kw));
          });
          pool =
            kwMatched.length > 0
              ? kwMatched
              : loadedBank.filter((q) => q.nodeIds.some((nid) => siblingIds.has(nid)));
        } else {
          pool = [];
        }
      }
    }
    return pool.filter((q) => {
      if (examYear !== "all" && q.capYear !== examYear) return false;
      if (examSourceFilter === "original" && q.sourceType !== "cap_past") return false;
      if (examSourceFilter === "variation" && (!q.variationType || q.variationType === "original"))
        return false;
      return true;
    });
  }, [loadedBank, examYear, examUnitId, examSourceFilter]);

  const EXAM_PAGE_SIZE = examYear === "all" ? 15 : 60;
  const totalExamPages = Math.max(1, Math.ceil(examQuestions.length / EXAM_PAGE_SIZE));
  const safeExamPage = Math.min(examPage, totalExamPages);
  const pagedExamQuestions = useMemo(() => {
    const start = (safeExamPage - 1) * EXAM_PAGE_SIZE;
    return examQuestions.slice(start, start + EXAM_PAGE_SIZE);
  }, [examQuestions, safeExamPage, EXAM_PAGE_SIZE]);

  // Scope of grading: single page when browsing "全部 4 屆" to avoid grading unvisited pages!
  const activeGradingQuestions = examYear === "all" ? pagedExamQuestions : examQuestions;
  const answeredInScopeCount = activeGradingQuestions.filter((q) => answers[q.id] !== undefined).length;
  const unansweredCount = activeGradingQuestions.length - answeredInScopeCount;

  const examResult = useMemo(() => {
    if (!submitted) return null;
    const scope = submittedScopeIds
      ? activeGradingQuestions.filter((q) => submittedScopeIds.includes(q.id))
      : activeGradingQuestions;
    let correct = 0;
    const weakNodes = new Set<string>();
    scope.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correct++;
      } else {
        q.nodeIds.forEach((nid) => weakNodes.add(nid));
      }
    });
    const ratio = scope.length ? correct / scope.length : 0;
    return {
      correct,
      total: scope.length,
      level: scoreToCapLevel(ratio, examSubject),
      weakNodeIds: Array.from(weakNodes),
    };
  }, [submitted, submittedScopeIds, activeGradingQuestions, answers, examSubject]);

  const finalizeSubmitExam = (includeUnansweredInMistakes: boolean) => {
    if (activeGradingQuestions.length === 0) return;
    setConfirmOpen(false);
    setTimerRunning(false);
    setSubmitted(true);
    setSubmittedScopeIds(activeGradingQuestions.map((q) => q.id));

    let correct = 0;
    const weakNodes = new Set<string>();
    activeGradingQuestions.forEach((q) => {
      const chosen = answers[q.id];
      if (chosen === q.correctIndex) {
        correct++;
        q.nodeIds.forEach((nid) => recordNodeProgress(nid, 10));
      } else {
        if (chosen !== undefined || includeUnansweredInMistakes) {
          q.nodeIds.forEach((nid) => weakNodes.add(nid));
          addMistake({
            subjectId: q.subjectId,
            nodeId: q.nodeIds[0],
            questionId: q.id,
            stem: q.stem,
            options: q.options,
            correctIndex: q.correctIndex,
            userWrongAnswer: chosen !== undefined ? q.options[chosen] : "未作答",
            correctAnswer: q.options[q.correctIndex],
            explanation: q.explanation,
            imageUrl: q.imageUrl,
            passage: q.passage,
            passageImageUrl: q.passageImageUrl,
            reflectionNote: "會考模擬實戰答錯，建議點選關聯知識點回顧前置觀念。",
          });
        }
      }
    });
    const ratio = activeGradingQuestions.length ? correct / activeGradingQuestions.length : 0;
    const level = scoreToCapLevel(ratio, examSubject);
    const title = `${
      examYear === "all" ? `歷屆（第 ${safeExamPage} 頁）` : `${examYear} 年`
    }${SUBJECTS.find((s) => s.id === examSubject)?.name ?? ""}會考實戰`;
    addExamAttempt({
      subjectId: examSubject,
      title,
      correctCount: correct,
      totalCount: activeGradingQuestions.length,
      capLevel: level,
      weakNodeIds: Array.from(weakNodes),
    });
  };

  const handleSubmitClick = () => {
    if (activeGradingQuestions.length === 0) return;
    if (unansweredCount > 0) {
      setConfirmOpen(true);
    } else {
      finalizeSubmitExam(false);
    }
  };

  const updateExamParams = (updates: {
    tab?: ExamTab;
    subject?: SubjectId;
    year?: number | "all";
    unit?: string;
    source?: SourceFilter;
  }) => {
    const nextTab = updates.tab ?? activeTab;
    const nextSub = updates.subject ?? examSubject;
    const nextYear = updates.year ?? examYear;
    const nextUnit = updates.unit ?? examUnitId;
    let nextSource = updates.source ?? examSourceFilter;
    if (nextSub !== "english" && nextSource === "listening") {
      nextSource = "all";
    }
    const params = new URLSearchParams();
    if (nextTab !== "mock") params.set("tab", nextTab);
    if (nextSub !== "math") params.set("subject", nextSub);
    if (nextYear !== 115) params.set("year", String(nextYear));
    if (nextUnit !== "all") params.set("unit", nextUnit);
    if (nextSource !== "all") params.set("source", nextSource);
    const qs = params.toString();
    router.replace(qs ? `/exam?${qs}` : "/exam", { scroll: false });
  };

  const setActiveTab = (t: ExamTab) => updateExamParams({ tab: t });
  const setExamYear = (y: number | "all") => updateExamParams({ year: y });
  const setExamUnitId = (u: string) => updateExamParams({ unit: u });
  const setExamSourceFilter = (s: SourceFilter) => updateExamParams({ source: s });

  const resetExam = (nextSub?: SubjectId) => {
    if (nextSub) {
      updateExamParams({ subject: nextSub, unit: "all" });
    }
    setExamPage(1);
    setAnswers({});
    setFlaggedIds({});
    setSubmitted(false);
    setSubmittedScopeIds(null);
    setSecondsLeft(getExamDurationSeconds(nextSub ?? examSubject, examSourceFilter));
    setTimerRunning(false);
  };

  const speakAudio = (qId: string, text: string) => {
    setSpeakingQid(qId);
    speakDialogue(text, speechRate, {
      onEnd: () => setSpeakingQid((cur) => (cur === qId ? null : cur)),
    });
  };

  const stopAudio = () => {
    stopSpeaking();
    setSpeakingQid(null);
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const scrollToQuestion = (qId: string) => {
    const el = document.getElementById(`exam-q-${qId}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // --- Tab 2: Placement Calculator State ---
  const [customDistrictId, setCustomDistrictId] = useState<ExamDistrictId | null>(null);
  const districtId = customDistrictId ?? profile.district;
  const setDistrictId = (id: ExamDistrictId) => setCustomDistrictId(id);
  const [subjectLevels, setSubjectLevels] = useState<Record<string, CapLevel>>({
    chinese: "A",
    english: "A",
    math: "B++",
    social: "A+",
    science: "A",
  });
  const [writingGrade, setWritingGrade] = useState<number>(5);

  const districtCfg = EXAM_DISTRICTS.find((d) => d.id === districtId) ?? EXAM_DISTRICTS[0];
  const calcOutput = districtCfg.calculate(
    [
      subjectLevels.chinese,
      subjectLevels.english,
      subjectLevels.math,
      subjectLevels.social,
      subjectLevels.science,
    ],
    writingGrade
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">會考實戰考場、落點換算與 AI 批改</h1>
        <p className="mt-1 text-sm text-slate-600">
          全科歷屆概念測驗（含計時器、答題卡、標記不確定題與英聽男女分聲）、各就學區積分落點與 AI 作文／數學非選批改。
        </p>
      </div>

      {/* Main Tabs */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div
          role="tablist"
          aria-label="會考實戰功能分頁"
          className="flex overflow-x-auto border-b border-slate-200 px-4"
        >
          {[
            { id: "mock" as const, label: "歷屆全科實戰（含英聽）", icon: ClipboardCheck },
            { id: "placement" as const, label: "各就學區落點＆積分計算", icon: Calculator },
            { id: "writing" as const, label: "AI 作文 6 級分＆數學非選批改", icon: PenTool },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`exam-tab-${id}`}
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`flex shrink-0 items-center gap-1.5 px-4 py-3.5 text-sm font-semibold ${
                activeTab === id ? "text-blue-700" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        <div className="p-5 sm:p-6">
          {/* TAB 1: MOCK EXAM */}
          <div role="tabpanel" aria-labelledby="exam-tab-mock" hidden={activeTab !== "mock"}>
            <div className="mb-5 space-y-3">
              <div className="rounded-xl bg-blue-50 px-3.5 py-2 text-xs text-blue-900">
                📚 已完整掛載 <strong>112～115 年全四屆、五科共 856 題官方會考真題</strong>（每題皆修正選項格式並精準匹配 108 課綱單元，圖表支援點擊全螢幕放大）！
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {SUBJECTS.filter((s) => s.id !== "writing").map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => resetExam(sub.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        examSubject === sub.id
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span>英聽語速：</span>
                  {[0.8, 0.92, 1.1].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setSpeechRate(r)}
                      className={`rounded px-2 py-1 font-medium ${
                        speechRate === r ? "bg-blue-100 text-blue-800" : "bg-slate-100"
                      }`}
                    >
                      {r}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-xs">
                <span className="font-semibold text-slate-500">年份：</span>
                {(["all", 115, 114, 113, 112] as const).map((yr) => (
                  <button
                    key={String(yr)}
                    type="button"
                    onClick={() => {
                      setExamYear(yr);
                      setExamPage(1);
                      setAnswers({});
                      setFlaggedIds({});
                      setSubmitted(false);
                      setSubmittedScopeIds(null);
                    }}
                    className={`rounded-lg px-2.5 py-1 font-medium ${
                      examYear === yr
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {yr === "all" ? "全部 4 屆" : `${yr} 年整卷`}
                  </button>
                ))}

                <span className="ml-1 font-semibold text-slate-500">108 課綱單元：</span>
                <select
                  aria-label="篩選 108 課綱單元"
                  value={examUnitId}
                  onChange={(e) => {
                    setExamUnitId(e.target.value);
                    setExamPage(1);
                    setAnswers({});
                    setFlaggedIds({});
                    setSubmitted(false);
                    setSubmittedScopeIds(null);
                  }}
                  className="max-w-xs rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  <option value="all">全部單元（共 {loadedBank.length} 題）</option>
                  {subjectUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.semester}｜{u.unitTitle}
                    </option>
                  ))}
                </select>

                <span className="ml-1 font-semibold text-slate-500">題型：</span>
                {[
                  { id: "all" as const, label: "真題＋變化題" },
                  { id: "original" as const, label: "🏷️ 僅官方真題" },
                  { id: "variation" as const, label: "🔄 僅變化類似題" },
                  ...(examSubject === "english"
                    ? [{ id: "listening" as const, label: "🎧 英聽整卷 (21 題)" }]
                    : []),
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setExamSourceFilter(f.id);
                      setExamPage(1);
                      setAnswers({});
                      setFlaggedIds({});
                      setSubmitted(false);
                      setSubmittedScopeIds(null);
                    }}
                    className={`rounded-lg px-2.5 py-1 font-medium ${
                      examSourceFilter === f.id
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Sticky Timer & Answer Sheet Toolbar */}
              {!bankLoading && activeGradingQuestions.length > 0 && (
                <div className="sticky top-16 z-20 rounded-xl border border-slate-200 bg-white/95 p-3 shadow-xs backdrop-blur">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono font-bold ${
                          secondsLeft <= 300
                            ? "bg-rose-100 text-rose-800"
                            : "bg-slate-100 text-slate-800"
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatTimer(secondsLeft)}
                      </span>
                      <button
                        type="button"
                        disabled={submitted || secondsLeft === 0}
                        onClick={() => setTimerRunning((r) => !r)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                      >
                        {timerRunning ? <Pause className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
                        {timerRunning ? "暫停" : "開始計時"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTimerRunning(false);
                          setSecondsLeft(defaultDuration);
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 font-medium text-slate-600 hover:bg-slate-50"
                      >
                        重設
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-slate-500">
                        已答 <strong className="text-slate-900">{answeredInScopeCount}</strong> / {activeGradingQuestions.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowAnswerSheet((v) => !v)}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-200"
                      >
                        <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                        {showAnswerSheet ? "隱藏答題卡" : "展開答題卡"}
                      </button>
                    </div>
                  </div>

                  {showAnswerSheet && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-2.5">
                      {activeGradingQuestions.map((q, idx) => {
                        const qNo =
                          examYear === "all" ? (safeExamPage - 1) * EXAM_PAGE_SIZE + idx + 1 : idx + 1;
                        const answered = answers[q.id] !== undefined;
                        const flagged = Boolean(flaggedIds[q.id]);
                        let cellCls = "border-slate-200 bg-white text-slate-600 hover:bg-slate-50";
                        if (submitted) {
                          cellCls =
                            answers[q.id] === q.correctIndex
                              ? "border-emerald-500 bg-emerald-500 text-white"
                              : "border-rose-500 bg-rose-500 text-white";
                        } else if (answered) {
                          cellCls = "border-blue-600 bg-blue-600 text-white";
                        }
                        if (flagged && !submitted) {
                          cellCls += " ring-2 ring-amber-400";
                        }
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => scrollToQuestion(q.id)}
                            aria-label={`跳至第 ${qNo} 題${flagged ? "（已標記不確定）" : ""}`}
                            className={`h-7 min-w-7 rounded-md border px-1 text-[11px] font-bold transition ${cellCls}`}
                          >
                            {qNo}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Result Banner */}
            {examResult && (
              <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-blue-700">本次實戰即時換算等級（依{SUBJECTS.find((s) => s.id === examSubject)?.name}科近年標準）</div>
                    <div className="mt-1 flex items-baseline gap-3">
                      <span className="text-3xl font-extrabold text-blue-900">{examResult.level}</span>
                      <span className="text-sm font-medium text-blue-800">
                        答對 {examResult.correct} / {examResult.total} 題
                      </span>
                    </div>
                    {(examSubject === "math" || examSubject === "english") && (
                      <p className="mt-1 text-[11px] text-blue-700">
                        註：正式會考{examSubject === "math" ? "數學另含非選擇題（占 15%）" : "英語另含聽力測驗（占 20%）"}，本等級為純選擇題答對率換算之參考值。
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => resetExam()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 shadow-xs hover:bg-blue-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    重新作答
                  </button>
                </div>

                {examResult.weakNodeIds.length > 0 && (
                  <div className="mt-4 border-t border-blue-200/70 pt-3">
                    <div className="text-xs font-bold text-rose-800">
                      🎯 系統自動反推國七～國九弱點段落（點選立刻補洞）：
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {examResult.weakNodeIds.map((nid) => {
                        const n = getNodeById(nid);
                        if (!n) return null;
                        return (
                          <Link
                            key={nid}
                            href={`/study?node=${nid}`}
                            className="rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                          >
                            {n.semester}｜<MathText text={n.title} /> →
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Questions List */}
            {bankLoading ? (
              <div className="py-12 text-center text-sm text-slate-500">
                正在載入 112～115 年完整官方會考題庫…
              </div>
            ) : (
              <>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    目前篩選共 <strong>{examQuestions.length}</strong> 題
                    {totalExamPages > 1 && `（第 ${safeExamPage} / ${totalExamPages} 頁）`}
                  </span>
                  {totalExamPages > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={safeExamPage <= 1}
                        onClick={() => {
                          setExamPage((p) => Math.max(1, p - 1));
                          setSubmitted(false);
                          setSubmittedScopeIds(null);
                        }}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 disabled:opacity-40"
                      >
                        上一頁
                      </button>
                      <button
                        type="button"
                        disabled={safeExamPage >= totalExamPages}
                        onClick={() => {
                          setExamPage((p) => Math.min(totalExamPages, p + 1));
                          setSubmitted(false);
                          setSubmittedScopeIds(null);
                        }}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 disabled:opacity-40"
                      >
                        下一頁
                      </button>
                    </div>
                  )}
                </div>

                {examQuestions.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
                    此篩選條件下尚無符合的題目，請切換年份、108 課綱單元或題型篩選！
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pagedExamQuestions.map((q, idx) => {
                      const sub = SUBJECTS.find((s) => s.id === q.subjectId);
                      const matchedNode = q.nodeIds[0] ? getNodeById(q.nodeIds[0]) : undefined;
                      const chosen = answers[q.id];
                      const flagged = Boolean(flaggedIds[q.id]);
                      return (
                        <ExamQuestionCard
                          key={q.id}
                          q={q}
                          displayNo={(safeExamPage - 1) * EXAM_PAGE_SIZE + idx + 1}
                          sub={sub}
                          matchedNode={matchedNode}
                          chosen={chosen}
                          flagged={flagged}
                          submitted={submitted}
                          isSpeaking={speakingQid === q.id}
                          onSelectOption={(qid, oi) => setAnswers((prev) => ({ ...prev, [qid]: oi }))}
                          onToggleFlag={toggleFlag}
                          onSpeakAudio={speakAudio}
                          onStopAudio={stopAudio}
                        />
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {!submitted && !bankLoading && activeGradingQuestions.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4">
                <span className="text-xs text-slate-600">
                  {examYear === "all" ? `本頁（第 ${safeExamPage} 頁）` : "整卷"}已作答{" "}
                  <strong>{answeredInScopeCount}</strong> / {activeGradingQuestions.length} 題
                  {unansweredCount > 0 && `（尚有 ${unansweredCount} 題未作答）`}
                </span>
                <button
                  type="button"
                  onClick={handleSubmitClick}
                  className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700"
                >
                  {examYear === "all"
                    ? `批改本頁（${activeGradingQuestions.length} 題）並換算等級`
                    : "交卷並換算會考等級"}
                </button>
              </div>
            )}
          </div>

          {/* TAB 2: PLACEMENT CALCULATOR */}
          <div role="tabpanel" aria-labelledby="exam-tab-placement" hidden={activeTab !== "placement"}>
            <PlacementTab
              districtId={districtId}
              setDistrictId={setDistrictId}
              subjectLevels={subjectLevels}
              setSubjectLevels={setSubjectLevels}
              writingGrade={writingGrade}
              setWritingGrade={setWritingGrade}
              calcOutput={calcOutput}
              districtCfg={districtCfg}
            />
          </div>

          {/* TAB 3: AI WRITING & MATH NON-CHOICE */}
          <div role="tabpanel" aria-labelledby="exam-tab-writing" hidden={activeTab !== "writing"}>
            <WritingTab
              geminiApiKey={profile.geminiApiKey}
              writingSubmissions={writingSubmissions}
              onAddSubmission={addWritingSubmission}
            />
          </div>
        </div>
      </div>

      {/* Unanswered confirmation native dialog */}
      <dialog
        ref={confirmDialogRef}
        aria-labelledby="exam-confirm-title"
        onClose={() => setConfirmOpen(false)}
        className="m-auto w-[min(92vw,28rem)] rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 id="exam-confirm-title" className="text-base font-bold">
            尚有 {unansweredCount} 題未作答
          </h2>
          <button
            type="button"
            onClick={() => confirmDialogRef.current?.close()}
            aria-label="關閉確認視窗"
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-4 px-5 py-4 text-sm text-slate-600">
          <p>
            目前計分範圍共 {activeGradingQuestions.length} 題，你已作答 {answeredInScopeCount} 題。請問要如何處理未作答的題目？
          </p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => finalizeSubmitExam(false)}
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
            >
              直接交卷（僅收錄已作答的錯題）
            </button>
            <button
              type="button"
              onClick={() => finalizeSubmitExam(true)}
              className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100"
            >
              直接交卷（未作答也收入錯題本）
            </button>
            <button
              type="button"
              onClick={() => confirmDialogRef.current?.close()}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              返回繼續作答
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default function ExamCenterPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">載入歷屆會考中心中…</div>}>
      <ExamCenterContent />
    </Suspense>
  );
}
