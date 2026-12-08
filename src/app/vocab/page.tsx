"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Layers,
  List,
  RotateCcw,
  Sparkles,
  Volume2,
  Zap,
} from "lucide-react";
import { VOCAB_BANK, VOCAB_LEVEL_META } from "@/data/vocab";
import { useEdu } from "@/lib/storage";
import type { VocabItem, VocabLevel } from "@/types/edu";

type VocabTab = "flashcard" | "quiz" | "list";
type QuizMode = "en_to_zh" | "audio_to_zh";

const LEVELS: VocabLevel[] = ["1200", "3000", "5000"];

export default function VocabPage() {
  const { masteredVocabIds, toggleVocabMastered } = useEdu();
  const [selectedLevel, setSelectedLevel] = useState<VocabLevel | "all">("1200");
  const [selectedTopic, setSelectedTopic] = useState<string>("all");
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<VocabTab>("flashcard");

  // Flashcard state
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [quizMode, setQuizMode] = useState<QuizMode>("en_to_zh");
  const [quizSeed, setQuizSeed] = useState(1);
  const [quizChosen, setQuizChosen] = useState<string | null>(null);
  const [quizStreak, setQuizStreak] = useState(0);

  const topics = useMemo(() => {
    const set = new Set(VOCAB_BANK.map((v) => v.topic));
    return Array.from(set);
  }, []);

  const filteredVocab = useMemo(() => {
    const q = search.trim().toLowerCase();
    return VOCAB_BANK.filter((v) => {
      if (selectedLevel !== "all" && v.level !== selectedLevel) return false;
      if (selectedTopic !== "all" && v.topic !== selectedTopic) return false;
      if (onlyUnmastered && masteredVocabIds.includes(v.id)) return false;
      if (q) {
        return (
          v.word.toLowerCase().includes(q) ||
          v.zh.toLowerCase().includes(q) ||
          v.collocation.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedLevel, selectedTopic, onlyUnmastered, masteredVocabIds, search]);

  const safeIndex = filteredVocab.length > 0 ? cardIndex % filteredVocab.length : 0;
  const currentCard: VocabItem | undefined = filteredVocab[safeIndex];

  const speak = (text: string, rate = 0.92) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    window.speechSynthesis.speak(u);
  };

  // Build deterministic-per-seed 4-choice quiz question from active pool
  const quizQuestion = useMemo(() => {
    const pool = filteredVocab.length >= 4 ? filteredVocab : VOCAB_BANK;
    const targetIdx = (quizSeed * 7 + 3) % pool.length;
    const target = pool[targetIdx];
    const distractors: VocabItem[] = [];
    let offset = 1;
    while (distractors.length < 3 && offset < pool.length) {
      const cand = pool[(targetIdx + offset * 5) % pool.length];
      if (cand.id !== target.id && !distractors.some((d) => d.id === cand.id)) {
        distractors.push(cand);
      }
      offset++;
    }
    const allOpts = [target, ...distractors].sort((a, b) =>
      ((a.word.charCodeAt(0) + quizSeed) % 13) - ((b.word.charCodeAt(0) + quizSeed) % 13)
    );
    return { target, options: allOpts };
  }, [filteredVocab, quizSeed]);

  const handleQuizAnswer = (optId: string) => {
    if (quizChosen) return;
    setQuizChosen(optId);
    if (optId === quizQuestion.target.id) {
      setQuizStreak((s) => s + 1);
      toggleVocabMastered(quizQuestion.target.id, true);
    } else {
      setQuizStreak(0);
    }
  };

  const nextQuiz = () => {
    setQuizChosen(null);
    setQuizSeed((s) => s + 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">英語分級單字館（1200 / 3000 / 5000 字）</h1>
          <p className="mt-1 text-sm text-slate-600">
            依教育部 108 課綱會考必考 1200 字、衝刺 A++ 進階 3000 字與高中銜接 5000 字分級，結合翻卡、發音朗讀與四選一快刷！
          </p>
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCardIndex(0);
          }}
          placeholder="搜尋英文單字或中文意思…"
          aria-label="搜尋單字"
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm sm:w-72"
        />
      </div>

      {/* Level Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {LEVELS.map((lv) => {
          const meta = VOCAB_LEVEL_META[lv];
          const items = VOCAB_BANK.filter((v) => v.level === lv);
          const masteredCount = items.filter((v) => masteredVocabIds.includes(v.id)).length;
          const pct = items.length ? Math.round((masteredCount / items.length) * 100) : 0;
          const active = selectedLevel === lv;

          return (
            <button
              key={lv}
              type="button"
              onClick={() => {
                setSelectedLevel(active ? "all" : lv);
                setCardIndex(0);
                setFlipped(false);
                setQuizChosen(null);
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
                  {masteredCount} / {items.length} 已精熟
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

      {/* Filters + Mode Tabs */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div
          role="tablist"
          aria-label="單字學習模式"
          className="flex overflow-x-auto border-b border-slate-200 px-4"
        >
          {[
            { id: "flashcard" as const, label: "互動翻字卡", icon: Layers },
            { id: "quiz" as const, label: "四選一快刷＆聽音測驗", icon: Zap },
            { id: "list" as const, label: `完整單字表 (${filteredVocab.length})`, icon: List },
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

        {/* Topic & Unmastered Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-semibold text-slate-500">主題：</span>
            <button
              type="button"
              onClick={() => {
                setSelectedTopic("all");
                setCardIndex(0);
              }}
              className={`rounded-lg px-2.5 py-1 font-medium ${
                selectedTopic === "all" ? "bg-slate-900 text-white" : "bg-white text-slate-700 border border-slate-200"
              }`}
            >
              全部
            </button>
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setSelectedTopic(t);
                  setCardIndex(0);
                }}
                className={`rounded-lg px-2.5 py-1 font-medium ${
                  selectedTopic === t ? "bg-blue-600 text-white" : "bg-white text-slate-700 border border-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
            <input
              type="checkbox"
              checked={onlyUnmastered}
              onChange={(e) => {
                setOnlyUnmastered(e.target.checked);
                setCardIndex(0);
              }}
              className="rounded border-slate-300"
            />
            只看尚未精熟單字
          </label>
        </div>

        <div className="p-5 sm:p-6">
          {/* TAB 1: FLASHCARD */}
          <div role="tabpanel" aria-labelledby="vocab-tab-flashcard" hidden={activeTab !== "flashcard"}>
            {!currentCard ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
                太棒了！此篩選條件下已無未精熟單字，試著切換到進階 3000 或挑戰 5000 字吧！
              </div>
            ) : (
              <div className="mx-auto max-w-2xl space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>
                    進度：第 <strong>{safeIndex + 1}</strong> / {filteredVocab.length} 字
                  </span>
                  <span className={`rounded border px-2 py-0.5 font-bold ${VOCAB_LEVEL_META[currentCard.level].badgeClass}`}>
                    {VOCAB_LEVEL_META[currentCard.level].label}・{currentCard.topic}
                  </span>
                </div>

                {/* Flip Card */}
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
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                          {currentCard.word}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                          {currentCard.pos}
                        </span>
                        <span className="font-mono text-sm text-slate-500">{currentCard.phonetic}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speak(currentCard.word, 0.85);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                      念單字
                    </button>
                  </div>

                  {!flipped ? (
                    <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white/80 py-8 text-center text-sm text-slate-500">
                      👆 點擊卡片翻面，查看中文意思、高頻搭配詞與會考例句
                    </div>
                  ) : (
                    <div className="mt-5 space-y-3 border-t border-slate-200 pt-5">
                      <div className="text-xl font-bold text-blue-800">{currentCard.zh}</div>
                      <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
                        📌 會考高頻搭配：{currentCard.collocation}
                      </div>
                      <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3.5 text-sm">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold text-slate-900">{currentCard.exampleEn}</p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speak(currentCard.exampleEn, 0.9);
                            }}
                            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs font-semibold text-blue-700 shadow-xs hover:bg-blue-100"
                          >
                            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                            聽例句
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">{currentCard.exampleZh}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Controls */}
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
                        setCardIndex((i) => (i + 1) % filteredVocab.length);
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
              </div>
            )}
          </div>

          {/* TAB 2: QUICK QUIZ */}
          <div role="tabpanel" aria-labelledby="vocab-tab-quiz" hidden={activeTab !== "quiz"}>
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
                      {quizQuestion.target.word}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      {quizQuestion.target.pos} {quizQuestion.target.phonetic}
                    </div>
                  </>
                ) : (
                  <div className="text-sm font-semibold text-indigo-900">
                    🎧 點擊下方按鈕聆聽發音，選出正確中文意思！
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => speak(quizQuestion.target.word, 0.85)}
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
                      ? `✅ 答對了！「${quizQuestion.target.word}」已標記為精熟！`
                      : `❌ 正確答案是：${quizQuestion.target.word}（${quizQuestion.target.zh}）`}
                  </div>
                  <p className="mt-1 text-slate-700">
                    例句：{quizQuestion.target.exampleEn}（{quizQuestion.target.exampleZh}）
                  </p>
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
          </div>

          {/* TAB 3: FULL WORD LIST */}
          <div role="tabpanel" aria-labelledby="vocab-tab-list" hidden={activeTab !== "list"}>
            <div className="divide-y divide-slate-100">
              {filteredVocab.map((v) => {
                const mastered = masteredVocabIds.includes(v.id);
                return (
                  <div key={v.id} className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-extrabold text-slate-900">{v.word}</span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold text-slate-700">
                          {v.pos}
                        </span>
                        <span className="font-mono text-xs text-slate-500">{v.phonetic}</span>
                        <span className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${VOCAB_LEVEL_META[v.level].badgeClass}`}>
                          {v.level}字
                        </span>
                        <span className="text-sm font-semibold text-blue-800">{v.zh}</span>
                      </div>
                      <div className="text-xs text-slate-600">
                        <span className="font-semibold text-amber-800">搭配：</span>
                        {v.collocation}
                      </div>
                      <div className="text-xs text-slate-500">
                        {v.exampleEn} — {v.exampleZh}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speak(v.word, 0.85)}
                        aria-label={`朗讀 ${v.word}`}
                        className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                      >
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleVocabMastered(v.id)}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          mastered
                            ? "bg-emerald-100 text-emerald-800"
                            : "border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {mastered ? "已精熟" : "標記精熟"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
