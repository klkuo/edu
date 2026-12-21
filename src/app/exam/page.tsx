"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Calculator,
  ClipboardCheck,
  PenTool,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { getNodeById, getNodesBySubject } from "@/data/curriculum";
import { PRACTICE_QUESTIONS } from "@/data/questions";
import { EXAM_DISTRICTS, SUBJECTS, scoreToCapLevel } from "@/data/subjects";
import { loadFullSubjectQuestions } from "@/lib/capBank";
import { speakDialogue } from "@/lib/tts";
import { MathText } from "@/components/MathText";
import { PlacementTab } from "@/components/exam/PlacementTab";
import { WritingTab } from "@/components/exam/WritingTab";
import { useEdu } from "@/lib/storage";
import type { CapLevel, ExamDistrictId, PracticeQuestion, SubjectId } from "@/types/edu";

type ExamTab = "mock" | "placement" | "writing";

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

  // --- Tab 1: Mock Exam State ---
  const [examSourceFilter, setExamSourceFilter] = useState<"all" | "original" | "variation" | "listening">("all");
  const [bankBySubject, setBankBySubject] = useState<Partial<Record<SubjectId, PracticeQuestion[]>>>({});
  const loadedBank = useMemo(
    () => bankBySubject[examSubject] ?? PRACTICE_QUESTIONS.filter((q) => q.subjectId === examSubject),
    [bankBySubject, examSubject]
  );
  const bankLoading = !bankBySubject[examSubject];
  const [examPage, setExamPage] = useState(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [speechRate, setSpeechRate] = useState(0.92);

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
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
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
  const pagedExamQuestions = useMemo(() => {
    const start = (Math.min(examPage, totalExamPages) - 1) * EXAM_PAGE_SIZE;
    return examQuestions.slice(start, start + EXAM_PAGE_SIZE);
  }, [examQuestions, examPage, totalExamPages, EXAM_PAGE_SIZE]);

  const examResult = useMemo(() => {
    if (!submitted) return null;
    let correct = 0;
    const weakNodes = new Set<string>();
    examQuestions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correct++;
      } else {
        q.nodeIds.forEach((nid) => weakNodes.add(nid));
      }
    });
    const ratio = examQuestions.length ? correct / examQuestions.length : 0;
    return {
      correct,
      total: examQuestions.length,
      level: scoreToCapLevel(ratio),
      weakNodeIds: Array.from(weakNodes),
    };
  }, [submitted, examQuestions, answers]);

  const handleSubmitExam = () => {
    if (examQuestions.length === 0) return;
    setSubmitted(true);
    let correct = 0;
    const weakNodes = new Set<string>();
    examQuestions.forEach((q) => {
      const chosen = answers[q.id];
      if (chosen === q.correctIndex) {
        correct++;
        q.nodeIds.forEach((nid) => recordNodeProgress(nid, 10));
      } else {
        q.nodeIds.forEach((nid) => weakNodes.add(nid));
        addMistake({
          subjectId: q.subjectId,
          nodeId: q.nodeIds[0],
          questionId: q.id,
          stem: q.stem,
          options: q.options,
          userWrongAnswer: chosen !== undefined ? q.options[chosen] : "未作答",
          correctAnswer: q.options[q.correctIndex],
          explanation: q.explanation,
          reflectionNote: "會考模擬實戰答錯，建議點選關聯知識點回顧前置觀念。",
        });
      }
    });
    const ratio = examQuestions.length ? correct / examQuestions.length : 0;
    const level = scoreToCapLevel(ratio);
    const title = `${examYear === "all" ? "歷屆" : `${examYear} 年`}${
      SUBJECTS.find((s) => s.id === examSubject)?.name ?? ""
    }會考實戰`;
    addExamAttempt({
      subjectId: examSubject,
      title,
      correctCount: correct,
      totalCount: examQuestions.length,
      capLevel: level,
      weakNodeIds: Array.from(weakNodes),
    });
  };

  const updateExamParams = (updates: {
    tab?: ExamTab;
    subject?: SubjectId;
    year?: number | "all";
    unit?: string;
  }) => {
    const nextTab = updates.tab ?? activeTab;
    const nextSub = updates.subject ?? examSubject;
    const nextYear = updates.year ?? examYear;
    const nextUnit = updates.unit ?? examUnitId;
    const params = new URLSearchParams();
    if (nextTab !== "mock") params.set("tab", nextTab);
    if (nextSub !== "math") params.set("subject", nextSub);
    if (nextYear !== 115) params.set("year", String(nextYear));
    if (nextUnit !== "all") params.set("unit", nextUnit);
    const qs = params.toString();
    router.replace(qs ? `/exam?${qs}` : "/exam", { scroll: false });
  };

  const setActiveTab = (t: ExamTab) => updateExamParams({ tab: t });
  const setExamYear = (y: number | "all") => updateExamParams({ year: y });
  const setExamUnitId = (u: string) => updateExamParams({ unit: u });

  const resetExam = (nextSub?: SubjectId) => {
    if (nextSub) {
      updateExamParams({ subject: nextSub, unit: "all" });
      if (nextSub !== "english" && examSourceFilter === "listening") {
        setExamSourceFilter("all");
      }
    }
    setExamPage(1);
    setAnswers({});
    setSubmitted(false);
  };

  const speakAudio = (text: string) => {
    speakDialogue(text, speechRate);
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
          全科歷屆概念測驗（含英聽語音模擬）、各就學區積分落點、以及 1～6 級分作文與數學非選批改一次整合。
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
                📚 已完整掛載 <strong>112～115 年全四屆、五科共 856 題官方會考真題</strong>（每題皆對照官方解答並自動匹配國七～九 108 課綱單元，含原卷圖表裁切圖）！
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
                      setSubmitted(false);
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
                    setSubmitted(false);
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
                      setSubmitted(false);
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
            </div>

            {/* Result Banner */}
            {examResult && (
              <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-blue-700">本次實戰即時換算等級</div>
                    <div className="mt-1 flex items-baseline gap-3">
                      <span className="text-3xl font-extrabold text-blue-900">{examResult.level}</span>
                      <span className="text-sm font-medium text-blue-800">
                        答對 {examResult.correct} / {examResult.total} 題（錯題已自動收入錯題本）
                      </span>
                    </div>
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
                    {totalExamPages > 1 && `（第 ${Math.min(examPage, totalExamPages)} / ${totalExamPages} 頁）`}
                  </span>
                  {totalExamPages > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={examPage <= 1}
                        onClick={() => setExamPage((p) => Math.max(1, p - 1))}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 disabled:opacity-40"
                      >
                        上一頁
                      </button>
                      <button
                        type="button"
                        disabled={examPage >= totalExamPages}
                        onClick={() => setExamPage((p) => Math.min(totalExamPages, p + 1))}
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
                    return (
                      <div key={q.id} className="rounded-xl border border-slate-200 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-slate-900">
                              第 {(Math.min(examPage, totalExamPages) - 1) * EXAM_PAGE_SIZE + idx + 1} 題
                            </span>
                            <span className={`rounded border px-1.5 py-0.5 font-semibold ${sub?.badgeClass}`}>
                              {sub?.name}
                            </span>
                            {q.capYear && (
                              <span className="rounded bg-blue-50 px-1.5 py-0.5 font-semibold text-blue-700">
                                {q.capQuestionNo
                                  ? `${q.capYear} 會考 第 ${q.capQuestionNo} 題`
                                  : `${q.capYear} 變化延伸`}
                              </span>
                            )}
                            {q.variationType && q.variationType !== "original" && (
                              <span className="rounded bg-violet-50 px-1.5 py-0.5 font-semibold text-violet-700">
                                {q.variationType === "number_swap"
                                  ? "🔄 數據變換"
                                  : q.variationType === "trap_reverse"
                                  ? "⚠️ 反向陷阱"
                                  : "🌟 情境延伸"}
                              </span>
                            )}
                            {matchedNode && (
                              <Link
                                href={`/study?node=${matchedNode.id}`}
                                className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                              >
                                🔗 {matchedNode.semester}・{matchedNode.unitTitle}
                              </Link>
                            )}
                          </div>
                          <span className="text-slate-500">難度 {q.difficulty}</span>
                        </div>

                        {q.audioTranscript && (
                          <div className="mt-2.5 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => speakAudio(q.audioTranscript!)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                            >
                              <Volume2 className="h-4 w-4" aria-hidden="true" />
                              播放英聽對話
                            </button>
                            <span className="text-[11px] text-slate-500">
                              （使用瀏覽器語音引擎模擬考場英聽）
                            </span>
                          </div>
                        )}

                        {(q.passageImageUrl || q.passage) && (
                          <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50/50 p-3">
                            <div className="mb-1.5 text-[11px] font-bold text-amber-900">
                              📖 題組閱讀資料
                            </div>
                            {q.passageImageUrl && (
                              <div className="overflow-hidden rounded-lg border border-amber-200/80 bg-white p-1.5">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={q.passageImageUrl}
                                  alt={`${q.capYear ?? ""} 年會考題組原卷閱讀資料`}
                                  loading="lazy"
                                  className="max-h-96 w-auto rounded object-contain"
                                />
                              </div>
                            )}
                            {q.passage &&
                              (q.passageImageUrl ? (
                                <details className="mt-2 text-xs text-slate-700">
                                  <summary className="cursor-pointer font-semibold text-amber-800 hover:underline">
                                    展開純文字版原文（方便選取／複製）
                                  </summary>
                                  <p className="mt-1.5 whitespace-pre-line leading-relaxed text-slate-800">
                                    {q.passage}
                                  </p>
                                </details>
                              ) : (
                                <p className="whitespace-pre-line text-xs leading-relaxed text-slate-800">
                                  {q.passage}
                                </p>
                              ))}
                          </div>
                        )}

                        <p className="mt-2.5 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900">
                          <MathText text={q.stem} />
                        </p>

                        {q.imageUrl && (
                          <div className="mt-2.5 overflow-hidden rounded-lg border border-slate-200 bg-white p-1.5">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={q.imageUrl}
                              alt={`${q.capYear ?? ""} 年會考第 ${q.capQuestionNo ?? ""} 題原卷題圖`}
                              loading="lazy"
                              className="max-h-80 w-auto rounded object-contain"
                            />
                          </div>
                        )}

                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt, oi) => {
                        const selected = chosen === oi;
                        let style = "border-slate-200 hover:bg-slate-50";
                        if (submitted) {
                          if (oi === q.correctIndex) {
                            style = "border-emerald-500 bg-emerald-50 font-semibold text-emerald-900";
                          } else if (selected) {
                            style = "border-rose-400 bg-rose-50 text-rose-900";
                          }
                        } else if (selected) {
                          style = "border-blue-500 bg-blue-50 font-medium text-blue-900";
                        }
                        return (
                          <button
                            key={oi}
                            type="button"
                            disabled={submitted}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                            className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-left text-sm transition ${style}`}
                          >
                            <span className="font-bold">{String.fromCharCode(65 + oi)}.</span>
                            <span>
                              <MathText text={opt} />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                        <strong className="text-slate-900">詳解：</strong>
                        <MathText text={q.explanation} />
                        {q.audioTranscript && (
                          <div className="mt-1.5 text-slate-500">
                            <strong>英聽原文：</strong>
                            {q.audioTranscript}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
                )}
              </>
            )}

            {!submitted && !bankLoading && examQuestions.length > 0 && (
              <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 p-4">
                <span className="text-xs text-slate-600">
                  已作答 {Object.keys(answers).length} / {examQuestions.length} 題
                </span>
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700"
                >
                  交卷並換算會考等級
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
