"use client";

import React from "react";
import Link from "next/link";
import { Flag, Square, Volume2 } from "lucide-react";
import { ZoomableImage } from "@/components/ImageLightbox";
import { MathText } from "@/components/MathText";
import type { KnowledgeNode, PracticeQuestion, SubjectMeta } from "@/types/edu";

interface ExamQuestionCardProps {
  q: PracticeQuestion;
  displayNo: number;
  sub?: SubjectMeta;
  matchedNode?: KnowledgeNode;
  chosen?: number;
  flagged: boolean;
  submitted: boolean;
  isSpeaking: boolean;
  onSelectOption: (qid: string, oi: number) => void;
  onToggleFlag: (qid: string) => void;
  onSpeakAudio: (qid: string, transcript: string) => void;
  onStopAudio: () => void;
}

export function ExamQuestionCard({
  q,
  displayNo,
  sub,
  matchedNode,
  chosen,
  flagged,
  submitted,
  isSpeaking,
  onSelectOption,
  onToggleFlag,
  onSpeakAudio,
  onStopAudio,
}: ExamQuestionCardProps) {
  return (
    <div
      id={`exam-q-${q.id}`}
      className={`rounded-xl border p-4 scroll-mt-36 ${
        flagged && !submitted ? "border-amber-400 bg-amber-50/20" : "border-slate-200"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-slate-900">第 {displayNo} 題</span>
          <span className={`rounded border px-1.5 py-0.5 font-semibold ${sub?.badgeClass}`}>
            {sub?.name}
          </span>
          {q.capYear && (
            <span className="rounded bg-blue-50 px-1.5 py-0.5 font-semibold text-blue-700">
              {q.capQuestionNo ? `${q.capYear} 會考 第 ${q.capQuestionNo} 題` : `${q.capYear} 變化延伸`}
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
        <div className="flex items-center gap-2">
          {!submitted && (
            <button
              type="button"
              onClick={() => onToggleFlag(q.id)}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-semibold transition ${
                flagged
                  ? "bg-amber-200 text-amber-900"
                  : "bg-slate-100 text-slate-500 hover:bg-amber-50 hover:text-amber-700"
              }`}
            >
              <Flag className="h-3 w-3" aria-hidden="true" />
              {flagged ? "已標記" : "標記"}
            </button>
          )}
          <span className="text-slate-500">難度 {q.difficulty}</span>
        </div>
      </div>

      {q.audioTranscript && (
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSpeakAudio(q.id, q.audioTranscript!)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            {isSpeaking ? "重播英聽對話" : "播放英聽對話"}
          </button>
          {isSpeaking && (
            <button
              type="button"
              onClick={onStopAudio}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
            >
              <Square className="h-3 w-3 fill-current" aria-hidden="true" />
              停止
            </button>
          )}
          <span className="text-[11px] text-slate-500">（瀏覽器男女分聲引擎模擬考場英聽）</span>
        </div>
      )}

      {(q.passageImageUrl || q.passage) && (
        <div className="mt-2.5 rounded-xl border border-amber-200 bg-amber-50/50 p-3">
          <div className="mb-1.5 text-[11px] font-bold text-amber-900">📖 題組閱讀資料</div>
          {q.passageImageUrl && (
            <div className="overflow-hidden rounded-lg border border-amber-200/80 bg-white p-1.5">
              <ZoomableImage
                src={q.passageImageUrl}
                alt={`${q.capYear ?? ""} 年會考題組原卷閱讀資料`}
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
          <ZoomableImage
            src={q.imageUrl}
            alt={`${q.capYear ?? ""} 年會考第 ${q.capQuestionNo ?? ""} 題原卷題圖`}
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
              onClick={() => onSelectOption(q.id, oi)}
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
}
