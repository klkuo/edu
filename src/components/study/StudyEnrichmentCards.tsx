"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Flame, Rocket, Sparkles, Volume2, XCircle } from "lucide-react";
import { MathText } from "@/components/MathText";
import { loadStudyEnrichment, type StudyEnrichment } from "@/data/study-enrichment";
import { speakDialogue } from "@/lib/tts";
import type { KnowledgeNode } from "@/types/edu";

interface StudyEnrichmentCardsProps {
  node: KnowledgeNode;
}

/**
 * Interactive magazine-style enrichment block for Study Room:
 * 1) 30-second storytelling hook (原來如此！)
 * 2) Interactive True/False intuition myth-buster (直覺大考驗)
 * 3) Diverse multi-angle deep-dive extensions (進階深度延伸 & 母語小劇場朗讀)
 */
export function StudyEnrichmentCards({ node }: StudyEnrichmentCardsProps) {
  const [enrichment, setEnrichment] = useState<StudyEnrichment | null>(null);
  const [guess, setGuess] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadStudyEnrichment(node.subjectId, node.id).then((data) => {
      if (!cancelled) setEnrichment(data);
    });
    return () => {
      cancelled = true;
    };
  }, [node.subjectId, node.id]);

  if (!enrichment) return null;

  const isCorrect = guess !== null && guess === enrichment.mythIsTrue;

  return (
    <div className="mt-5 space-y-4">
      {/* 1. 30-Second Story Hook */}
      <section className="rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50 via-amber-50/60 to-rose-50/40 p-4">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-orange-800">
          <Sparkles className="h-4 w-4 text-orange-500" aria-hidden="true" />
          原來如此！30 秒趣味開場
        </div>
        <h3 className="mt-1.5 text-sm font-extrabold text-slate-900 sm:text-base">
          <MathText text={enrichment.storyTitle} />
        </h3>
        <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-700 sm:text-[13px]">
          <MathText text={enrichment.storyBody} />
        </p>
      </section>

      {/* 2. Interactive Intuition Myth-Buster */}
      <section className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-900">
            <Flame className="h-4 w-4 text-rose-500" aria-hidden="true" />
            直覺大考驗：這句話對還是錯？
          </span>
          {guess !== null && (
            <button
              type="button"
              onClick={() => setGuess(null)}
              className="text-[11px] font-semibold text-indigo-700 hover:underline"
            >
              重新作答
            </button>
          )}
        </div>
        <p className="mt-2 rounded-lg border border-indigo-100 bg-white px-3 py-2.5 text-xs font-bold leading-relaxed text-slate-900 sm:text-[13px]">
          「<MathText text={enrichment.mythStatement} />」
        </p>

        {guess === null ? (
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setGuess(true)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-50"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              我覺得對！
            </button>
            <button
              type="button"
              onClick={() => setGuess(false)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-50"
            >
              <XCircle className="h-4 w-4" aria-hidden="true" />
              這是陷阱（錯）！
            </button>
          </div>
        ) : (
          <div
            className={`mt-2.5 rounded-lg border p-3 text-xs leading-relaxed ${
              isCorrect
                ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                : "border-amber-300 bg-amber-50 text-amber-950"
            }`}
          >
            <div className="font-extrabold">
              {isCorrect ? "🎉 直覺超準！成功閃過會考陷阱！" : "💡 差一點點！這個陷阱超多人中招："}
            </div>
            <p className="mt-1">
              <MathText text={enrichment.mythReveal} />
            </p>
          </div>
        )}
      </section>

      {/* 3. Multi-Angle Deep Extensions */}
      {enrichment.deepPoints.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
            <Rocket className="h-4 w-4 text-violet-600" aria-hidden="true" />
            進階深度延伸＆多元視角
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {enrichment.deepPoints.map((dp, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs leading-relaxed"
              >
                <div>
                  <span className="inline-block rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-violet-700 ring-1 ring-violet-200">
                    {dp.tag}
                  </span>
                  <h4 className="mt-1.5 font-bold text-slate-900">
                    <MathText text={dp.title} />
                  </h4>
                  <p className="mt-1 text-slate-700">
                    <MathText text={dp.body} />
                  </p>
                </div>
                {dp.audioText && (
                  <button
                    type="button"
                    onClick={() => speakDialogue(dp.audioText!, 0.92)}
                    className="mt-2.5 inline-flex w-fit items-center gap-1.5 rounded-lg bg-blue-600 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    聽母語者情境示範
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
