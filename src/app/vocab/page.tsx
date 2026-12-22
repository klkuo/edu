"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Layers,
  List,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
  Square,
  Volume2,
  Zap,
} from "lucide-react";
import { VOCAB_LEVEL_META } from "@/data/vocab";
import { PhrasesTab } from "@/components/vocab/PhrasesTab";
import { WordListTab } from "@/components/vocab/WordListTab";
import { useEdu } from "@/lib/storage";
import { speakText, stopSpeaking } from "@/lib/tts";
import type { VocabLevel } from "@/types/edu";

interface CompactVocab {
  id: string;
  w: string;
  p: string;
  pos: string;
  zh: string;
  lv: VocabLevel;
  col?: string;
  exEn?: string;
  exZh?: string;
}

interface QuizSnapshot {
  target: CompactVocab;
  options: CompactVocab[];
}

type VocabTab = "flashcard" | "quiz" | "list" | "phrases";
type QuizMode = "en_to_zh" | "audio_to_zh";

const LEVELS: VocabLevel[] = ["1200", "3000", "5000"];
const LEVEL_TOTALS: Record<VocabLevel, number> = {
  "1200": 1199,
  "3000": 1800,
  "5000": 2001,
};
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const PAGE_SIZE = 50;

function drawQuizQuestion(
  pool: CompactVocab[],
  seed: number,
  prevTargetId?: string
): QuizSnapshot | null {
  if (pool.length < 4) return null;
  let targetIdx = (seed * 37 + 13) % pool.length;
  if (prevTargetId && pool.length > 1 && pool[targetIdx].id === prevTargetId) {
    targetIdx = (targetIdx + 1) % pool.length;
  }
  const target = pool[targetIdx];
  const distractors: CompactVocab[] = [];
  let step = 1;
  while (distractors.length < 3 && step < pool.length) {
    const cand = pool[(targetIdx + step * 29) % pool.length];
    if (cand.id !== target.id && cand.zh !== target.zh && !distractors.some((d) => d.id === cand.id)) {
      distractors.push(cand);
    }
    step++;
  }
  const allOpts = [target, ...distractors].sort(
    (a, b) =>
      ((a.w.charCodeAt(0) * 7 + seed * 3) % 17) - ((b.w.charCodeAt(0) * 7 + seed * 3) % 17)
  );
  return { target, options: allOpts };
}

export default function VocabPage() {
  const { masteredVocabIds, toggleVocabMastered } = useEdu();
  const masteredSet = useMemo(() => new Set(masteredVocabIds), [masteredVocabIds]);

  const [selectedLevel, setSelectedLevel] = useState<VocabLevel>("1200");
  const [cache, setCache] = useState<Partial<Record<VocabLevel, CompactVocab[]>>>({});
  const [failedLevels, setFailedLevels] = useState<Partial<Record<VocabLevel, boolean>>>({});
  const [retryToken, setRetryToken] = useState(0);
  const failed = Boolean(failedLevels[selectedLevel]);
  const loading = !cache[selectedLevel] && !failed;

  const [selectedLetter, setSelectedLetter] = useState<string>("ALL");
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [onlyWithExample, setOnlyWithExample] = useState(false);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<VocabTab>("flashcard");
  const [speaking, setSpeaking] = useState(false);

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // List pagination state
  const [page, setPage] = useState(1);

  // Quiz state: lock current question snapshot so marking mastered won't swap mid-feedback!
  const [quizMode, setQuizMode] = useState<QuizMode>("en_to_zh");
  const [quizSeed, setQuizSeed] = useState(1);
  const [lockedQuiz, setLockedQuiz] = useState<QuizSnapshot | null>(null);
  const [quizChosen, setQuizChosen] = useState<string | null>(null);
  const [quizStreak, setQuizStreak] = useState(0);

  // Lazy-load the selected level's JSON from /data/vocab-{level}.json (respecting basePath on GitHub Pages)
  useEffect(() => {
    if (cache[selectedLevel] || failedLevels[selectedLevel]) {
      return;
    }
    let cancelled = false;
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    fetch(`${basePath}/data/vocab-${selectedLevel}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load vocab-${selectedLevel}.json`);
        return res.json();
      })
      .then((data: CompactVocab[]) => {
        if (!cancelled) {
          setCache((prev) => ({ ...prev, [selectedLevel]: data }));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFailedLevels((prev) => ({ ...prev, [selectedLevel]: true }));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [selectedLevel, cache, failedLevels, retryToken]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const currentPool = useMemo(() => cache[selectedLevel] ?? [], [cache, selectedLevel]);

  const filteredVocab = useMemo(() => {
    const q = search.trim().toLowerCase();
    return currentPool.filter((v) => {
      if (selectedLetter !== "ALL" && !v.w.toUpperCase().startsWith(selectedLetter)) return false;
      if (onlyUnmastered && masteredSet.has(v.id)) return false;
      if (onlyWithExample && !v.exEn) return false;
      if (q) {
        return (
          v.w.toLowerCase().includes(q) ||
          v.zh.toLowerCase().includes(q) ||
          (v.col?.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [currentPool, selectedLetter, onlyUnmastered, onlyWithExample, masteredSet, search]);

  const safeIndex = filteredVocab.length > 0 ? cardIndex % filteredVocab.length : 0;
  const currentCard: CompactVocab | undefined = filteredVocab[safeIndex];

  const totalPages = Math.max(1, Math.ceil(filteredVocab.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedVocab = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredVocab.slice(start, start + PAGE_SIZE);
  }, [filteredVocab, safePage]);

  const speak = useCallback((text: string, rate = 0.9) => {
    setSpeaking(true);
    speakText(text, rate, () => setSpeaking(false));
  }, []);

  const handleStopSpeaking = useCallback(() => {
    stopSpeaking();
    setSpeaking(false);
  }, []);

  const resetQuizView = useCallback(() => {
    setLockedQuiz(null);
    setQuizChosen(null);
    setQuizSeed((s) => s + 1);
  }, []);

  // Derive active quiz question: use lockedQuiz if present (prevents instant-swap bug on answer!)
  const quizQuestion = useMemo(() => {
    if (lockedQuiz) return lockedQuiz;
    const pool = filteredVocab.length >= 4 ? filteredVocab : currentPool;
    return drawQuizQuestion(pool, quizSeed);
  }, [lockedQuiz, filteredVocab, currentPool, quizSeed]);

  const handleQuizAnswer = (optId: string) => {
    if (!quizQuestion || quizChosen) return;
    setLockedQuiz(quizQuestion);
    setQuizChosen(optId);
    if (optId === quizQuestion.target.id) {
      setQuizStreak((s) => s + 1);
      toggleVocabMastered(quizQuestion.target.id, true);
    } else {
      setQuizStreak(0);
    }
  };

  const nextQuiz = () => {
    const pool = filteredVocab.length >= 4 ? filteredVocab : currentPool;
    const nextSeed = quizSeed + 1;
    const prevId = quizQuestion?.target.id;
    setQuizSeed(nextSeed);
    setQuizChosen(null);
    setLockedQuiz(drawQuizQuestion(pool, nextSeed, prevId));
  };

  const randomCard = () => {
    if (filteredVocab.length <= 1) return;
    const next = Math.floor(Math.random() * filteredVocab.length);
    setCardIndex(next);
    setFlipped(false);
  };

  // Keyboard shortcuts for flashcards (Space=flip, Left/Right=nav, 1=review, 2=mastered, S=speak)
  useEffect(() => {
    if (activeTab !== "flashcard" || !currentCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(target.tagName)) {
        return;
      }
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCardIndex((i) => (i - 1 + filteredVocab.length) % filteredVocab.length);
        setFlipped(false);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setCardIndex((i) => (i + 1) % filteredVocab.length);
        setFlipped(false);
      } else if (e.key === "1") {
        toggleVocabMastered(currentCard.id, false);
        setCardIndex((i) => (i + 1) % filteredVocab.length);
        setFlipped(false);
      } else if (e.key === "2") {
        toggleVocabMastered(currentCard.id, true);
        if (!onlyUnmastered) {
          setCardIndex((i) => (i + 1) % filteredVocab.length);
        }
        setFlipped(false);
      } else if (e.key.toLowerCase() === "s") {
        speak(currentCard.w.split("/")[0], 0.85);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, currentCard, filteredVocab.length, onlyUnmastered, speak, toggleVocabMastered]);

  const handleRetryLoad = () => {
    setFailedLevels((prev) => ({ ...prev, [selectedLevel]: false }));
    setRetryToken((t) => t + 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            英語完整分級單字館（1200 / 3000 / 5000 字・共 5,000 字）
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            整合大考中心 108 課綱完整分級詞彙表（含 IPA 音標、詞性、繁中釋義；1200 核心字 100% 附搭配詞與例句），支援 A–Z 快選、翻卡快捷鍵、聽音測驗與分頁清單。
          </p>
        </div>
        <div className="flex items-center gap-2">
          {speaking && (
            <button
              type="button"
              onClick={handleStopSpeaking}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
            >
              <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              停止朗讀
            </button>
          )}
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCardIndex(0);
              setPage(1);
              setFlipped(false);
              resetQuizView();
            }}
            placeholder="搜尋英文單字或中文意思…"
            aria-label="搜尋單字"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm sm:w-72"
          />
        </div>
      </div>

      {/* Level Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {LEVELS.map((lv) => {
          const meta = VOCAB_LEVEL_META[lv];
          const total = cache[lv]?.length ?? LEVEL_TOTALS[lv];
          const masteredCount = masteredVocabIds.filter((id) => id.startsWith(`v${lv}-`)).length;
          const pct = total ? Math.round((masteredCount / total) * 100) : 0;
          const active = selectedLevel === lv;

          return (
            <button
              key={lv}
              type="button"
              onClick={() => {
                setSelectedLevel(lv);
                setSelectedLetter("ALL");
                setCardIndex(0);
                setPage(1);
                setFlipped(false);
                resetQuizView();
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-blue-500 bg-blue-50/50 ring-2 ring-blue-200"
                  : "border-slate-200 bg-white hover:border-blue-300"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-lg border px-2 py-0.5 text-xs font-bold ${meta.badgeClass}`}>
                  {meta.label}
                </span>
                <span className="text-xs font-bold text-slate-700">
                  {masteredCount} / {total.toLocaleString()} 字
                </span>
              </div>
              <div className="mt-2 text-xs font-semibold text-slate-800">{meta.subtitle}</div>
              <p className="mt-0.5 text-[11px] text-slate-500">{meta.goal}</p>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${pct}%` }} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Card Container */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div
          role="tablist"
          aria-label="單字學習模式"
          className="flex overflow-x-auto border-b border-slate-200 px-4"
        >
          {[
            { id: "flashcard" as const, label: "互動翻字卡", icon: Layers },
            { id: "quiz" as const, label: "四選一快刷＆聽音測驗", icon: Zap },
            { id: "list" as const, label: `完整單字表 (${filteredVocab.length.toLocaleString()} 字)`, icon: List },
            { id: "phrases" as const, label: "必考片語＆易混淆字", icon: Sparkles },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`vocab-tab-${id}`}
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

        {/* A-Z Quick Filter + Checkboxes */}
        {activeTab !== "phrases" && (
          <div className="space-y-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3">
            <div className="flex flex-wrap items-center gap-1 text-xs">
              <button
                type="button"
                onClick={() => {
                  setSelectedLetter("ALL");
                  setCardIndex(0);
                  setPage(1);
                  setFlipped(false);
                  resetQuizView();
                }}
                className={`rounded-md px-2 py-1 font-bold ${
                  selectedLetter === "ALL"
                    ? "bg-slate-900 text-white"
                    : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                全部 A–Z
              </button>
              {ALPHABET.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => {
                    setSelectedLetter(ch);
                    setCardIndex(0);
                    setPage(1);
                    setFlipped(false);
                    resetQuizView();
                  }}
                  className={`w-7 rounded-md py-1 text-center font-semibold ${
                    selectedLetter === ch
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-blue-50"
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
              <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium">
                <input
                  type="checkbox"
                  checked={onlyUnmastered}
                  onChange={(e) => {
                    setOnlyUnmastered(e.target.checked);
                    setCardIndex(0);
                    setPage(1);
                    setFlipped(false);
                    resetQuizView();
                  }}
                  className="rounded border-slate-300"
                />
                只看尚未精熟
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 font-medium">
                <input
                  type="checkbox"
                  checked={onlyWithExample}
                  onChange={(e) => {
                    setOnlyWithExample(e.target.checked);
                    setCardIndex(0);
                    setPage(1);
                    setFlipped(false);
                    resetQuizView();
                  }}
                  className="rounded border-slate-300"
                />
                只看精選會考例句字
              </label>
            </div>
          </div>
        )}

        <div className="p-5 sm:p-6">
          {failed ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-8 text-center">
              <AlertCircle className="mx-auto h-8 w-8 text-rose-600" aria-hidden="true" />
              <p className="mt-2 text-sm font-bold text-rose-900">
                無法載入 {VOCAB_LEVEL_META[selectedLevel].label} 字庫
              </p>
              <p className="mt-1 text-xs text-rose-700">
                請檢查網路連線後點擊下方按鈕重新載入。
              </p>
              <button
                type="button"
                onClick={handleRetryLoad}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                重新載入
              </button>
            </div>
          ) : loading ? (
            <div className="py-12 text-center text-sm text-slate-500">
              正在載入 {VOCAB_LEVEL_META[selectedLevel].label} 完整字庫…
            </div>
          ) : (
            <>
              {/* TAB 1: FLASHCARD */}
              <div role="tabpanel" aria-labelledby="vocab-tab-flashcard" hidden={activeTab !== "flashcard"}>
                {!currentCard ? (
                  <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
                    找不到符合篩選條件的單字，請切換字母或清除篩選條件。
                  </div>
                ) : (
                  <div className="mx-auto max-w-2xl space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>
                        進度：第 <strong>{safeIndex + 1}</strong> / {filteredVocab.length.toLocaleString()} 字
                      </span>
                      <button
                        type="button"
                        onClick={randomCard}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                        隨機抽字
                      </button>
                    </div>

                    <div
                      onClick={() => setFlipped((f) => !f)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setFlipped((f) => !f);
                        }
                      }}
                      className="cursor-pointer rounded-2xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm transition hover:border-blue-300 sm:p-8"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            {currentCard.w}
                          </span>
                          {currentCard.pos && (
                            <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                              {currentCard.pos}
                            </span>
                          )}
                          {currentCard.p && (
                            <span className="font-mono text-sm text-slate-500">{currentCard.p}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speak(currentCard.w.split("/")[0], 0.85);
                          }}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                          念單字
                        </button>
                      </div>

                      {!flipped ? (
                        <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white/80 py-8 text-center text-sm text-slate-500">
                          👆 點擊卡片翻面，查看繁體中文釋義與考點
                        </div>
                      ) : (
                        <div className="mt-5 space-y-3 border-t border-slate-200 pt-5">
                          <div className="text-xl font-bold text-blue-800">{currentCard.zh}</div>
                          {currentCard.col && (
                            <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
                              📌 會考高頻搭配：{currentCard.col}
                            </div>
                          )}
                          {currentCard.exEn && (
                            <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3.5 text-sm">
                              <div className="flex items-start justify-between gap-2">
                                <p className="font-semibold text-slate-900">{currentCard.exEn}</p>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    speak(currentCard.exEn!, 0.9);
                                  }}
                                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs font-semibold text-blue-700 shadow-xs hover:bg-blue-100"
                                >
                                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  聽例句
                                </button>
                              </div>
                              <p className="mt-1 text-xs text-slate-600">{currentCard.exZh}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setCardIndex((i) => (i - 1 + filteredVocab.length) % filteredVocab.length);
                          setFlipped(false);
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        上一個
                      </button>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            toggleVocabMastered(currentCard.id, false);
                            setCardIndex((i) => (i + 1) % filteredVocab.length);
                            setFlipped(false);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100"
                        >
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          再複習
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            toggleVocabMastered(currentCard.id, true);
                            if (!onlyUnmastered) {
                              setCardIndex((i) => (i + 1) % filteredVocab.length);
                            }
                            setFlipped(false);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          記住了！
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setCardIndex((i) => (i + 1) % filteredVocab.length);
                          setFlipped(false);
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                      >
                        下一個
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="hidden text-center text-[11px] text-slate-400 sm:block">
                      ⌨️ 快捷鍵：<kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono">Space</kbd> 翻面・
                      <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono">←/→</kbd> 換字・
                      <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono">1</kbd> 再複習・
                      <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono">2</kbd> 記住了・
                      <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono">S</kbd> 朗讀
                    </p>
                  </div>
                )}
              </div>

              {/* TAB 2: QUICK QUIZ */}
              <div role="tabpanel" aria-labelledby="vocab-tab-quiz" hidden={activeTab !== "quiz"}>
                {!quizQuestion ? (
                  <div className="py-10 text-center text-sm text-slate-500">單字數不足 4 字，請放寬篩選條件。</div>
                ) : (
                  <div className="mx-auto max-w-2xl space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setQuizMode("en_to_zh");
                            setQuizChosen(null);
                          }}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                            quizMode === "en_to_zh" ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          看英選中
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setQuizMode("audio_to_zh");
                            setQuizChosen(null);
                          }}
                          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                            quizMode === "audio_to_zh" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                          聽音選中文（練英聽）
                        </button>
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        連對紀錄：{quizStreak} 題
                      </span>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
                      {quizMode === "en_to_zh" ? (
                        <>
                          <div className="text-3xl font-extrabold text-slate-900">
                            {quizQuestion.target.w}
                          </div>
                          <div className="mt-1 text-xs text-slate-500">
                            {quizQuestion.target.pos} {quizQuestion.target.p}
                          </div>
                        </>
                      ) : (
                        <div className="text-sm font-semibold text-indigo-900">
                          🎧 點擊下方按鈕聆聽發音，選出正確中文意思！
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => speak(quizQuestion.target.w.split("/")[0], 0.85)}
                        className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                        播放發音
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {quizQuestion.options.map((opt) => {
                        const isCorrect = opt.id === quizQuestion.target.id;
                        const isSelected = quizChosen === opt.id;
                        let style = "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40";
                        if (quizChosen) {
                          if (isCorrect) style = "border-emerald-500 bg-emerald-50 font-bold text-emerald-900";
                          else if (isSelected) style = "border-rose-400 bg-rose-50 text-rose-900";
                        }
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={Boolean(quizChosen)}
                            onClick={() => handleQuizAnswer(opt.id)}
                            className={`rounded-xl border p-4 text-left text-sm transition ${style}`}
                          >
                            {opt.zh}
                          </button>
                        );
                      })}
                    </div>

                    {quizChosen && (
                      <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 text-xs leading-relaxed">
                        <div className="font-bold text-slate-900">
                          {quizChosen === quizQuestion.target.id
                            ? `✅ 答對了！「${quizQuestion.target.w}」已標記為精熟！`
                            : `❌ 正確答案是：${quizQuestion.target.w}（${quizQuestion.target.zh}）`}
                        </div>
                        {quizQuestion.target.exEn && (
                          <p className="mt-1 text-slate-700">
                            例句：{quizQuestion.target.exEn}（{quizQuestion.target.exZh}）
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={nextQuiz}
                          className="mt-3 rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                        >
                          下一題 →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* TAB 3: PAGINATED FULL WORD LIST */}
              <div role="tabpanel" aria-labelledby="vocab-tab-list" hidden={activeTab !== "list"}>
                <WordListTab
                  filteredVocab={filteredVocab}
                  pagedVocab={pagedVocab}
                  safePage={safePage}
                  totalPages={totalPages}
                  pageSize={PAGE_SIZE}
                  masteredSet={masteredSet}
                  onPrevPage={() => setPage((p) => Math.max(1, p - 1))}
                  onNextPage={() => setPage((p) => Math.min(totalPages, p + 1))}
                  onSpeak={speak}
                  onToggleMastered={toggleVocabMastered}
                />
              </div>

              {/* TAB 4: MUST-KNOW PHRASES & CONFUSABLE WORDS */}
              <div role="tabpanel" aria-labelledby="vocab-tab-phrases" hidden={activeTab !== "phrases"}>
                <PhrasesTab speak={speak} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
