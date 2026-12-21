"use client";

import React from "react";
import { CheckCircle2, Volume2 } from "lucide-react";

export interface WordListItem {
  id: string;
  w: string;
  p: string;
  pos: string;
  zh: string;
  exEn?: string;
  exZh?: string;
}

interface WordListTabProps {
  filteredVocab: WordListItem[];
  pagedVocab: WordListItem[];
  safePage: number;
  totalPages: number;
  pageSize: number;
  masteredVocabIds: string[];
  onPrevPage: () => void;
  onNextPage: () => void;
  onSpeak: (text: string, rate?: number) => void;
  onToggleMastered: (id: string) => void;
}

export function WordListTab({
  filteredVocab,
  pagedVocab,
  safePage,
  totalPages,
  pageSize,
  masteredVocabIds,
  onPrevPage,
  onNextPage,
  onSpeak,
  onToggleMastered,
}: WordListTabProps) {
  if (filteredVocab.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
        找不到符合篩選條件的單字，請切換字母或清除篩選條件。
      </div>
    );
  }

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>
          顯示第 {(safePage - 1) * pageSize + 1}～
          {Math.min(safePage * pageSize, filteredVocab.length)} 字（共{" "}
          {filteredVocab.length.toLocaleString()} 字）
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={onPrevPage}
            className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 disabled:opacity-40"
          >
            上一頁
          </button>
          <span className="font-semibold text-slate-700">
            {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={onNextPage}
            className="rounded-lg border border-slate-200 px-2.5 py-1 font-medium text-slate-700 disabled:opacity-40"
          >
            下一頁
          </button>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {pagedVocab.map((v) => {
          const mastered = masteredVocabIds.includes(v.id);
          return (
            <div key={v.id} className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center">
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-extrabold text-slate-900">{v.w}</span>
                  {v.pos && (
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold text-slate-700">
                      {v.pos}
                    </span>
                  )}
                  {v.p && <span className="font-mono text-xs text-slate-500">{v.p}</span>}
                  <span className="text-sm font-medium text-blue-800">{v.zh}</span>
                </div>
                {v.exEn && (
                  <div className="text-xs text-slate-500">
                    🌟 {v.exEn} — {v.exZh}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSpeak(v.w.split("/")[0], 0.85)}
                  aria-label={`朗讀 ${v.w}`}
                  className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleMastered(v.id)}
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
    </>
  );
}
