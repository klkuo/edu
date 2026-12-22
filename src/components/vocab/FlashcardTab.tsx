"use client";

import React from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, Shuffle, Volume2 } from "lucide-react";

export interface FlashcardItem {
  id: string;
  w: string;
  p: string;
  pos: string;
  zh: string;
  col?: string;
  exEn?: string;
  exZh?: string;
}

interface FlashcardTabProps {
  currentCard: FlashcardItem | undefined;
  safeIndex: number;
  totalCount: number;
  flipped: boolean;
  onlyUnmastered: boolean;
  onToggleFlip: () => void;
  onRandom: () => void;
  onPrev: () => void;
  onNext: () => void;
  onMarkAgain: (id: string) => void;
  onMarkMastered: (id: string) => void;
  onSpeak: (text: string, rate?: number) => void;
}

export function FlashcardTab({
  currentCard,
  safeIndex,
  totalCount,
  flipped,
  onlyUnmastered,
  onToggleFlip,
  onRandom,
  onPrev,
  onNext,
  onMarkAgain,
  onMarkMastered,
  onSpeak,
}: FlashcardTabProps) {
  if (!currentCard) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
        找不到符合篩選條件的單字，請切換字母或清除篩選條件。
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>
          進度：第 <strong>{safeIndex + 1}</strong> / {totalCount.toLocaleString()} 字
        </span>
        <button
          type="button"
          onClick={onRandom}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          隨機抽字
        </button>
      </div>

      <div
        onClick={onToggleFlip}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggleFlip();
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
              onSpeak(currentCard.w.split("/")[0], 0.85);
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
                      onSpeak(currentCard.exEn!, 0.9);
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
          onClick={onPrev}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          上一個
        </button>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onMarkAgain(currentCard.id)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            再複習
          </button>
          <button
            type="button"
            onClick={() => onMarkMastered(currentCard.id)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {onlyUnmastered ? "記住了！" : "記住了！"}
          </button>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          下一個
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
