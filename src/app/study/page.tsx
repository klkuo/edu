"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Bot,
  CheckCircle2,
  Compass,
  GitBranch,
  HelpCircle,
  Lightbulb,
  Square,
  Volume2,
} from "lucide-react";
import { ALL_KNOWLEDGE_NODES, getNodeById } from "@/data/curriculum";
import { getMnemonicsByNodeId } from "@/data/mnemonics";
import { PRACTICE_QUESTIONS } from "@/data/questions";
import { SUBJECTS } from "@/data/subjects";
import { loadUnitDeepDive, type UnitDeepDive } from "@/data/unit-deep-dive";
import { loadFullSubjectQuestions } from "@/lib/capBank";
import { speakDialogue, stopSpeaking } from "@/lib/tts";
import { ZoomableImage } from "@/components/ImageLightbox";
import { MathText } from "@/components/MathText";
import { StudyDiagram } from "@/components/StudyDiagram";
import { StudyEnrichmentCards } from "@/components/study/StudyEnrichmentCards";
import { StudyTutorPanel } from "@/components/study/StudyTutorPanel";
import { useEdu } from "@/lib/storage";
import type { KnowledgeNode, PracticeQuestion } from "@/types/edu";

type StudyTab = "quiz" | "tutor" | "feynman";

function StudyRoomContent() {
  const searchParams = useSearchParams();
  const nodeId = searchParams.get("node") || "math-9a-1";
  const node = getNodeById(nodeId) ?? ALL_KNOWLEDGE_NODES[0];
  return <StudyRoomInner key={node.id} node={node} />;
}

function StudyRoomInner({ node }: { node: KnowledgeNode }) {
  const router = useRouter();
  const subject = SUBJECTS.find((s) => s.id === node.subjectId);
  const sameSubjectNodes = useMemo(
    () => ALL_KNOWLEDGE_NODES.filter((n) => n.subjectId === node.subjectId),
    [node.subjectId]
  );

  const handleGoBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      const ref = document.referrer;
      const isSameOrigin = !ref || ref.startsWith(window.location.origin);
      if (isSameOrigin) {
        router.back();
        return;
      }
    }
    router.push(`/map?subject=${node.subjectId}`);
  };
  const [deepDive, setDeepDive] = useState<UnitDeepDive | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const nodeMnemonics = useMemo(() => getMnemonicsByNodeId(node.id), [node.id]);
  const combinedKeyPoints = useMemo(
    () => [...node.keyPoints, ...(deepDive?.extraKeyPoints ?? [])],
    [node.keyPoints, deepDive]
  );

  const { profile, masteryMap, recordNodeProgress, addMistake } = useEdu();
  const mastery = masteryMap[node.id];

  const [activeTab, setActiveTab] = useState<StudyTab>("quiz");
  const [quizFilter, setQuizFilter] = useState<"all" | "original" | "variation">("all");
  const [quizPage, setQuizPage] = useState(1);
  const [subjectBank, setSubjectBank] = useState<PracticeQuestion[]>(() =>
    PRACTICE_QUESTIONS.filter((q) => q.subjectId === node.subjectId)
  );

  useEffect(() => {
    let cancelled = false;
    loadUnitDeepDive(node.subjectId, node.id).then((data) => {
      if (!cancelled) setDeepDive(data);
    });
    return () => {
      cancelled = true;
    };
  }, [node.subjectId, node.id]);

  useEffect(() => {
    let cancelled = false;
    loadFullSubjectQuestions(node.subjectId).then((list) => {
      if (!cancelled) setSubjectBank(list);
    });
    return () => {
      cancelled = true;
      stopSpeaking();
    };
  }, [node.subjectId]);

  // Related practice questions (matching this node, chapter keywords, or linked sibling unit)
  const allRelatedQuestions = useMemo(() => {
    const exact = subjectBank.filter((q) => q.nodeIds.includes(node.id));
    if (exact.length >= 3) return exact;
    const kwMatched = subjectBank.filter((q) => {
      if (exact.some((e) => e.id === q.id)) return false;
      const hay = `${q.stem} ${q.options.join(" ")} ${q.explanation}`.toLowerCase();
      return node.feynmanKeywords.some((kw) => kw.length >= 2 && hay.includes(kw.toLowerCase()));
    });
    const merged = [...exact, ...kwMatched];
    if (merged.length >= 3) return merged;
    const siblingIds = new Set(node.edges.map((e) => e.targetId));
    const siblingMatched = subjectBank.filter(
      (q) => !merged.some((m) => m.id === q.id) && q.nodeIds.some((nid) => siblingIds.has(nid))
    );
    const finalList = [...merged, ...siblingMatched];
    return finalList.length > 0 ? finalList : subjectBank.slice(0, 6);
  }, [subjectBank, node.id, node.feynmanKeywords, node.edges]);

  const relatedQuestions = useMemo(() => {
    if (quizFilter === "original") {
      return allRelatedQuestions.filter((q) => q.sourceType === "cap_past");
    }
    if (quizFilter === "variation") {
      return allRelatedQuestions.filter(
        (q) => q.variationType && q.variationType !== "original"
      );
    }
    return allRelatedQuestions;
  }, [allRelatedQuestions, quizFilter]);

  const QUIZ_PAGE_SIZE = 6;
  const totalQuizPages = Math.max(1, Math.ceil(relatedQuestions.length / QUIZ_PAGE_SIZE));
  const pagedQuestions = useMemo(() => {
    const start = (Math.min(quizPage, totalQuizPages) - 1) * QUIZ_PAGE_SIZE;
    return relatedQuestions.slice(start, start + QUIZ_PAGE_SIZE);
  }, [relatedQuestions, quizPage, totalQuizPages]);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});

  const handleCheckAnswer = (qId: string) => {
    const q = relatedQuestions.find((item) => item.id === qId);
    const chosen = selectedAnswers[qId];
    if (!q || chosen === undefined) return;
    setCheckedQuestions((prev) => ({ ...prev, [qId]: true }));

    if (chosen === q.correctIndex) {
      recordNodeProgress(node.id, 15);
    } else {
      recordNodeProgress(node.id, -5);
      addMistake({
        subjectId: q.subjectId,
        nodeId: node.id,
        questionId: q.id,
        stem: q.stem,
        options: q.options,
        correctIndex: q.correctIndex,
        userWrongAnswer: q.options[chosen],
        correctAnswer: q.options[q.correctIndex],
        explanation: q.explanation,
        imageUrl: q.imageUrl,
        passage: q.passage,
        passageImageUrl: q.passageImageUrl,
        reflectionNote: `在「${node.semester} ${node.title}」隨堂檢核答錯，需複習核心觀念。`,
      });
    }
  };

  const speakEnglish = (text: string, id?: string) => {
    const key = id ?? text;
    setSpeakingId(key);
    speakDialogue(text, 0.92, {
      onEnd: () => setSpeakingId((cur) => (cur === key ? null : cur)),
    });
  };

  return (
    <div className="space-y-5">
      {/* Top Breadcrumb + Back Button + Quick Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-2xs transition hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            回上一頁
          </button>
          <Link
            href={`/map?subject=${node.subjectId}`}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-blue-700"
          >
            {subject?.name}知識地圖
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            aria-label="快速切換科目"
            value={node.subjectId}
            onChange={(e) => {
              const firstOfSub = ALL_KNOWLEDGE_NODES.find((n) => n.subjectId === e.target.value);
              if (firstOfSub) router.push(`/study?node=${firstOfSub.id}`);
            }}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
          >
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <select
            aria-label="快速切換單元"
            value={node.id}
            onChange={(e) => router.push(`/study?node=${e.target.value}`)}
            className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700"
          >
            {sameSubjectNodes.map((n) => (
              <option key={n.id} value={n.id}>
                {n.semester}｜{n.unitTitle}
              </option>
            ))}
          </select>
          <span className="text-slate-500">熟練度：</span>
          <span className="rounded-full bg-blue-100 px-2.5 py-0.5 font-bold text-blue-800">
            {mastery?.score ?? 0}%
          </span>
          {mastery?.feynmanPassed && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              費曼已通關
            </span>
          )}
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Core Concept Card + Knowledge Edges */}
        <article className="space-y-5 lg:col-span-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`rounded-md border px-2 py-0.5 font-bold ${subject?.badgeClass}`}>
                {subject?.name}
                {node.subDiscipline ? `・${node.subDiscipline}` : ""}
              </span>
              <span className="rounded-md bg-slate-900 px-2 py-0.5 font-semibold text-white">
                {node.semester}
              </span>
              <span className="text-slate-500">
                {node.unitTitle}｜{node.curriculumCode}
              </span>
            </div>

            <h1 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
              <MathText text={node.title} />
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              <MathText text={node.summary} />
            </p>

            {/* ⚡ 一句秒記黃金口訣 */}
            {nodeMnemonics.length > 0 && (
              <div className="mt-4 space-y-2.5">
                {nodeMnemonics.map((mn) => (
                  <div
                    key={mn.id}
                    className="rounded-xl border border-amber-300 bg-gradient-to-r from-amber-50 to-yellow-50/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-amber-900">
                        ⚡ 一句秒記黃金口訣｜{mn.title}
                      </span>
                      <Link
                        href="/mnemonics"
                        className="text-[11px] font-semibold text-amber-800 hover:underline"
                      >
                        看全科口訣速記館 →
                      </Link>
                    </div>
                    <p className="mt-1.5 text-base font-extrabold tracking-wide text-slate-900">
                      「{mn.chant}」
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      <MathText text={mn.decode} />
                    </p>
                    <p className="mt-1.5 text-[11px] font-semibold text-amber-900">
                      🎯 考場秒殺：{mn.capTip}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Visual Learning Diagram (全科視覺圖解：歷史時間軸／地理剖面圖／數理模型／英文時態) */}
            <StudyDiagram nodeId={node.id} subjectId={node.subjectId} />

            {/* 趣味開場故事、互動直覺真偽挑戰、多維度深度延伸 */}
            <StudyEnrichmentCards node={node} />

            {/* Key Points (核心觀念 + 112~115 真題反推細項) */}
            <div className="mt-5">
              <h2 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <BookOpen className="h-4 w-4 text-blue-600" aria-hidden="true" />
                核心觀念精要（共 {combinedKeyPoints.length} 項重點）
              </h2>
              <ul className="mt-2.5 space-y-2">
                {combinedKeyPoints.map((kp, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                      {i + 1}
                    </span>
                    <span>
                      <MathText text={kp} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 112~115 CAP Reverse-Engineered Exam Insights */}
            {deepDive && deepDive.capInsights.length > 0 && (
              <div className="mt-5 rounded-xl border border-sky-200 bg-sky-50/70 p-4">
                <h2 className="text-xs font-bold text-sky-900">
                  🎯 112～115 會考真題反推考點（近 4 屆實際這樣考！）
                </h2>
                <ul className="mt-2.5 space-y-2">
                  {deepDive.capInsights.map((ins, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-slate-800">
                      <span className="shrink-0 rounded bg-sky-600 px-1.5 py-0.5 font-bold text-white">
                        {ins.yearRef}
                      </span>
                      <span>
                        <MathText text={ins.point} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Confusing Concepts Comparison Table */}
            {deepDive?.comparisons && deepDive.comparisons.length > 0 && (
              <div className="mt-5 rounded-xl border border-violet-200 bg-violet-50/60 p-4">
                <h2 className="text-xs font-bold text-violet-900">⚡ 會考易混淆概念對照速記</h2>
                <div className="mt-2.5 space-y-2">
                  {deepDive.comparisons.map((cmp, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-violet-200/80 bg-white p-2.5 text-xs leading-relaxed"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 font-bold text-slate-900">
                        <span className="rounded bg-blue-50 px-2 py-0.5 text-blue-800">
                          <MathText text={cmp.left} />
                        </span>
                        <span className="text-slate-400">vs</span>
                        <span className="rounded bg-rose-50 px-2 py-0.5 text-rose-800">
                          <MathText text={cmp.right} />
                        </span>
                      </div>
                      <p className="mt-1 text-slate-600">
                        <MathText text={cmp.diff} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Formulas / Rules */}
            {node.formulasOrRules && node.formulasOrRules.length > 0 && (
              <div className="mt-5 rounded-xl bg-indigo-50/70 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-800">
                  必背公式與解題口訣
                </h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {node.formulasOrRules.map((f, i) => (
                    <span
                      key={i}
                      className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-indigo-900"
                    >
                      <MathText text={f} />
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Misconceptions */}
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <h2 className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                會考高頻迷思與陷阱提醒
              </h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-amber-950">
                {node.misconceptions.map((m, i) => (
                  <li key={i}>
                    <MathText text={m} />
                  </li>
                ))}
              </ul>
            </div>

            {/* Real-life Scenarios (數學 / 理化 / 生物 / 地科生活應用) */}
            {node.realLifeScenarios && node.realLifeScenarios.length > 0 && (
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <h2 className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                  <Compass className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  生活使用情境（為什麼要學這個？）
                </h2>
                <div className="mt-2.5 space-y-3">
                  {node.realLifeScenarios.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-emerald-200/80 bg-white/90 p-3 text-xs leading-relaxed"
                    >
                      <div className="font-bold text-emerald-950">🌟 {item.title}</div>
                      <p className="mt-1 text-slate-700">
                        <MathText text={item.scenario} />
                      </p>
                      <div className="mt-1.5 rounded bg-emerald-50 px-2 py-1 font-medium text-emerald-800">
                        💡 記憶關鍵：<MathText text={item.takeaway} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* English Example Sentences with Audio Playback */}
            {node.exampleSentences && node.exampleSentences.length > 0 && (
              <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/60 p-4">
                <h2 className="flex items-center gap-1.5 text-xs font-bold text-blue-900">
                  <Volume2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  精選實用例句（點擊喇叭可聽英文發音）
                </h2>
                <div className="mt-2.5 space-y-2.5">
                  {node.exampleSentences.map((ex, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-blue-200/80 bg-white p-3 text-xs leading-relaxed"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900">{ex.en}</p>
                        <button
                          type="button"
                          onClick={() => speakEnglish(ex.en)}
                          aria-label={`朗讀例句：${ex.en}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          聽發音
                        </button>
                      </div>
                      <p className="mt-1 text-slate-600">{ex.zh}</p>
                      <div className="mt-1.5 rounded bg-blue-50/80 px-2 py-1 font-medium text-blue-900">
                        📌 考點解析：{ex.highlight}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Knowledge Graph Connections (融會貫通核心) */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
              <GitBranch className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              前後冊溯源與跨科串聯（融會貫通）
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              如果這段覺得卡關，先點「前置基礎」回去補地基；學會後點「延伸／跨科」看會考怎麼整合考。
            </p>
            <div className="mt-3 space-y-2.5">
              {node.edges.map((edge, idx) => {
                const target = getNodeById(edge.targetId);
                if (!target) return null;
                const badge =
                  edge.type === "prerequisite"
                    ? { text: "前置基礎溯源", cls: "bg-rose-50 text-rose-700 border-rose-200" }
                    : edge.type === "cross_subject"
                    ? { text: "跨科素養串聯", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" }
                    : { text: "進階單元延伸", cls: "bg-indigo-50 text-indigo-700 border-indigo-200" };
                return (
                  <Link
                    key={`${edge.targetId}-${idx}`}
                    href={`/study?node=${target.id}`}
                    className="block rounded-xl border border-slate-200 p-3.5 transition hover:border-blue-400 hover:bg-blue-50/30"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded border px-2 py-0.5 text-[11px] font-bold ${badge.cls}`}>
                        {badge.text}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">{target.semester}</span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-slate-900">
                      <MathText text={target.title} />
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">
                      <MathText text={edge.reason} />
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        </article>

        {/* Right: Interactive 3-in-1 Panel */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-xs lg:col-span-6">
          {/* Accessible Tabs */}
          <div
            role="tablist"
            aria-label="段落互動學習工具"
            className="flex overflow-x-auto border-b border-slate-200 px-4"
          >
            {[
              { id: "quiz" as const, label: "隨堂檢核測驗", icon: HelpCircle },
              { id: "tutor" as const, label: "AI 蘇格拉底家教", icon: Bot },
              { id: "feynman" as const, label: "費曼檢核（教會 AI）", icon: Lightbulb },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`flex shrink-0 items-center gap-1.5 px-4 py-3.5 text-sm font-semibold transition ${
                  activeTab === id ? "text-blue-700" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>

          <div className="p-5">
            {/* Tab 1: Quiz */}
            <div role="tabpanel" aria-labelledby="tab-quiz" hidden={activeTab !== "quiz"}>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "all" as const, label: `全部 (${allRelatedQuestions.length})` },
                    {
                      id: "original" as const,
                      label: `🏷️ 歷屆真題 (${allRelatedQuestions.filter((q) => q.sourceType === "cap_past").length})`,
                    },
                    {
                      id: "variation" as const,
                      label: `🔄 變化類似題 (${allRelatedQuestions.filter((q) => q.variationType && q.variationType !== "original").length})`,
                    },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setQuizFilter(f.id);
                        setQuizPage(1);
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        quizFilter === f.id
                          ? "bg-slate-900 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
                {totalQuizPages > 1 && (
                  <div className="flex items-center gap-1.5 text-xs">
                    <button
                      type="button"
                      disabled={quizPage <= 1}
                      onClick={() => setQuizPage((p) => Math.max(1, p - 1))}
                      className="rounded border border-slate-200 px-2 py-0.5 disabled:opacity-40"
                    >
                      上頁
                    </button>
                    <span className="font-semibold text-slate-600">
                      {Math.min(quizPage, totalQuizPages)}/{totalQuizPages}
                    </span>
                    <button
                      type="button"
                      disabled={quizPage >= totalQuizPages}
                      onClick={() => setQuizPage((p) => Math.min(totalQuizPages, p + 1))}
                      className="rounded border border-slate-200 px-2 py-0.5 disabled:opacity-40"
                    >
                      下頁
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-5">
                {pagedQuestions.length === 0 ? (
                  <p className="text-sm text-slate-500">此篩選條件下尚無題目，請切換回「全部」練習！</p>
                ) : (
                  pagedQuestions.map((q, idx) => {
                    const chosen = selectedAnswers[q.id];
                    const checked = checkedQuestions[q.id];
                    const isCorrect = chosen === q.correctIndex;
                    const varBadge =
                      q.variationType === "number_swap"
                        ? { text: "🔄 數據／條件變化", cls: "bg-violet-50 text-violet-700 border-violet-200" }
                        : q.variationType === "trap_reverse"
                        ? { text: "⚠️ 反向陷阱變體", cls: "bg-amber-50 text-amber-800 border-amber-200" }
                        : q.variationType === "context_shift"
                        ? { text: "🌟 生活情境變化", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" }
                        : q.sourceType === "cap_past"
                        ? {
                            text: q.capQuestionNo
                              ? `🏷️ ${q.capYear} 會考 第 ${q.capQuestionNo} 題`
                              : `🏷️ ${q.capYear ?? ""} 會考概念題`,
                            cls: "bg-blue-50 text-blue-700 border-blue-200",
                          }
                        : null;
                    return (
                      <div key={q.id} className="rounded-xl border border-slate-200 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-bold text-slate-700">
                              第 {(Math.min(quizPage, totalQuizPages) - 1) * QUIZ_PAGE_SIZE + idx + 1} 題
                            </span>
                            {varBadge && (
                              <span className={`rounded border px-2 py-0.5 text-[11px] font-bold ${varBadge.cls}`}>
                                {varBadge.text}
                              </span>
                            )}
                          </div>
                          <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                            難度 {q.difficulty}
                          </span>
                        </div>
                        {q.variationLabel && (
                          <div className="mt-1.5 text-[11px] font-medium text-indigo-700">
                            {q.variationLabel}
                          </div>
                        )}

                        {q.audioTranscript && (
                          <div className="mt-2.5 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => speakEnglish(q.audioTranscript!, q.id)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                            >
                              <Volume2 className="h-4 w-4" aria-hidden="true" />
                              {speakingId === q.id ? "重播英聽音檔" : "播放英聽模擬音檔"}
                            </button>
                            {speakingId === q.id && (
                              <button
                                type="button"
                                onClick={() => {
                                  stopSpeaking();
                                  setSpeakingId(null);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                              >
                                <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                                停止
                              </button>
                            )}
                          </div>
                        )}

                        {(q.passageImageUrl || q.passage) && (
                          <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50/50 p-3">
                            <div className="mb-1.5 text-[11px] font-bold text-amber-900">
                              📖 題組閱讀資料
                            </div>
                            {q.passageImageUrl && (
                              <div className="overflow-hidden rounded-lg border border-amber-200/80 bg-white p-1.5">
                                <ZoomableImage
                                  src={q.passageImageUrl}
                                  alt={`${q.capYear ?? ""} 年會考題組原卷閱讀資料`}
                                  className="max-h-80 w-auto rounded object-contain"
                                />
                              </div>
                            )}
                            {q.passage &&
                              (q.passageImageUrl ? (
                                <details className="mt-2 text-xs text-slate-700">
                                  <summary className="cursor-pointer font-semibold text-amber-800 hover:underline">
                                    展開純文字版原文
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
                            <ZoomableImage
                              src={q.imageUrl}
                              alt={`${q.capYear ?? ""} 年會考原卷題圖`}
                              className="max-h-72 w-auto rounded object-contain"
                            />
                          </div>
                        )}

                        <div className="mt-3 space-y-2">
                          {q.options.map((opt, oi) => {
                            const selected = chosen === oi;
                            let optStyle = "border-slate-200 hover:bg-slate-50";
                            if (checked) {
                              if (oi === q.correctIndex) {
                                optStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                              } else if (selected) {
                                optStyle = "border-rose-400 bg-rose-50 text-rose-900";
                              }
                            } else if (selected) {
                              optStyle = "border-blue-500 bg-blue-50 text-blue-900 font-medium";
                            }
                            return (
                              <button
                                key={oi}
                                type="button"
                                disabled={checked}
                                onClick={() =>
                                  setSelectedAnswers((prev) => ({ ...prev, [q.id]: oi }))
                                }
                                className={`flex w-full items-start gap-2 rounded-lg border px-3 py-2 text-left text-sm transition ${optStyle}`}
                              >
                                <span className="font-bold">{String.fromCharCode(65 + oi)}.</span>
                                <span>
                                  <MathText text={opt} />
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setShowHint((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                            }
                            className="text-xs font-medium text-indigo-600 hover:underline"
                          >
                            {showHint[q.id] ? "隱藏引導提示" : "卡關了？看蘇格拉底提示"}
                          </button>

                          {!checked && (
                            <button
                              type="button"
                              disabled={chosen === undefined}
                              onClick={() => handleCheckAnswer(q.id)}
                              className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
                            >
                              對答案
                            </button>
                          )}
                        </div>

                        {showHint[q.id] && !checked && (
                          <div className="mt-2.5 rounded-lg bg-indigo-50 p-3 text-xs text-indigo-900">
                            💡 <MathText text={q.socraticHint} />
                          </div>
                        )}

                        {checked && (
                          <div
                            className={`mt-3 rounded-lg p-3 text-xs leading-relaxed ${
                              isCorrect
                                ? "bg-emerald-50 text-emerald-900"
                                : "bg-rose-50 text-rose-900"
                            }`}
                          >
                            <div className="font-bold">
                              {isCorrect
                                ? "✅ 答對了！本段落熟練度 +15"
                                : "❌ 答錯了，已自動收錄進「智慧錯題本」安排間隔複習！"}
                            </div>
                            <p className="mt-1">
                              <MathText text={q.explanation} />
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            <StudyTutorPanel
              node={node}
              activeTab={activeTab}
              geminiApiKey={profile.geminiApiKey}
              onFeynmanPassed={() => recordNodeProgress(node.id, 20, true)}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

export default function StudyRoomPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">載入段落學習室中…</div>}>
      <StudyRoomContent />
    </Suspense>
  );
}
