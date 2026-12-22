"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, ImagePlus, Sparkles, X } from "lucide-react";
import { WRITING_PROMPTS } from "@/data/questions";
import { gradeWritingOrMath } from "@/lib/ai";
import { compressImageFile } from "@/lib/imageUpload";
import type { WritingSubmission } from "@/types/edu";

interface WritingTabProps {
  geminiApiKey: string;
  writingSubmissions: WritingSubmission[];
  onAddSubmission: (sub: Omit<WritingSubmission, "id" | "createdAt">) => void;
}

export function WritingTab({
  geminiApiKey,
  writingSubmissions,
  onAddSubmission,
}: WritingTabProps) {
  const [selectedPromptId, setSelectedPromptId] = useState(WRITING_PROMPTS[0].id);
  const [essayText, setEssayText] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState<string>("");
  const [photoError, setPhotoError] = useState<string>("");
  const [gradingWarning, setGradingWarning] = useState<string | null>(null);
  const [grading, setGrading] = useState(false);

  const selectedPrompt =
    WRITING_PROMPTS.find((p) => p.id === selectedPromptId) ?? WRITING_PROMPTS[0];

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setPhotoError("");
    try {
      const compressed = await compressImageFile(file);
      setPhotoDataUrl(compressed);
    } catch (err) {
      setPhotoDataUrl("");
      setPhotoError(err instanceof Error ? err.message : "圖片處理失敗，請重試。");
    }
  };

  const handleGradeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!essayText.trim() && !photoDataUrl) || grading) return;
    setGrading(true);
    setGradingWarning(null);
    const { fallbackWarning, ...graded } = await gradeWritingOrMath(
      selectedPrompt.mode,
      selectedPrompt.title,
      selectedPrompt.instruction,
      essayText.trim(),
      photoDataUrl || undefined,
      geminiApiKey,
      selectedPrompt.id
    );
    if (fallbackWarning) setGradingWarning(fallbackWarning);
    onAddSubmission(graded);
    setGrading(false);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form onSubmit={handleGradeSubmit} className="space-y-4 lg:col-span-6">
        <div>
          <label className="mb-1.5 block text-xs font-bold text-slate-700">
            選擇題目（會考作文 1～6 級分 / 數學非選 3 分制）
          </label>
          <select
            value={selectedPromptId}
            onChange={(e) => setSelectedPromptId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-medium"
          >
            {WRITING_PROMPTS.map((p) => (
              <option key={p.id} value={p.id}>
                [{p.year}] {p.title}
              </option>
            ))}
          </select>
        </div>

        <div className="rounded-xl bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
          <div className="font-bold">{selectedPrompt.title}</div>
          <p className="mt-1">{selectedPrompt.instruction}</p>
          {selectedPrompt.chartData && (
            <div className="mt-3 rounded-lg border border-amber-200 bg-white p-3">
              <div className="text-xs font-bold text-slate-900">
                📊 {selectedPrompt.chartData.title}
              </div>
              <div className="text-[11px] text-slate-500">
                {selectedPrompt.chartData.subtitle}
              </div>
              <svg
                viewBox="0 0 420 185"
                role="img"
                aria-label={selectedPrompt.chartData.title}
                className="mt-2 h-auto w-full"
              >
                {selectedPrompt.chartData.bars.map((bar, idx) => {
                  const y = 12 + idx * 33;
                  const barWidth = Math.max(8, (bar.value / 100) * 235);
                  return (
                    <g key={bar.label}>
                      <text
                        x="120"
                        y={y + 15}
                        textAnchor="end"
                        fontSize="11"
                        fill="#334155"
                        fontWeight="600"
                      >
                        {bar.label}
                      </text>
                      <rect x="130" y={y + 3} width="235" height="18" rx="4" fill="#f1f5f9" />
                      <rect x="130" y={y + 3} width={barWidth} height="18" rx="4" fill={bar.color} />
                      <text
                        x={136 + barWidth}
                        y={y + 16}
                        fontSize="11"
                        fill="#0f172a"
                        fontWeight="700"
                      >
                        {bar.value}
                        {bar.unit}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700">線上輸入作答內容</span>
            <span className="text-slate-500">目前字數：{essayText.trim().length} 字</span>
          </div>
          <textarea
            rows={8}
            value={essayText}
            onChange={(e) => setEssayText(e.target.value)}
            placeholder={
              selectedPrompt.mode === "writing"
                ? "在此撰寫你的會考作文（建議分 4 段、約 400～600 字）…"
                : "在此寫下你的完整推理過程、公式與單位換算…"
            }
            className="w-full rounded-xl border border-slate-300 p-3.5 text-sm leading-relaxed"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
            <ImagePlus className="h-4 w-4 text-blue-600" aria-hidden="true" />
            上傳手寫稿紙／算式照片
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoUpload}
              className="sr-only"
            />
          </label>

          <button
            type="submit"
            disabled={grading || (!essayText.trim() && !photoDataUrl)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-pink-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-pink-700 disabled:opacity-40"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {grading ? "AI 閱卷批改中…" : "送出 AI 專業批改"}
          </button>
        </div>

        {photoError && (
          <p className="text-xs font-medium text-rose-700" role="alert">
            {photoError}
          </p>
        )}

        {photoDataUrl && (
          <div className="rounded-xl border border-slate-200 p-2">
            <div className="mb-1 flex items-center justify-between text-xs text-slate-500">
              <span>已附加手寫照片（填入 Gemini API Key 可自動 OCR 批改）</span>
              <button
                type="button"
                onClick={() => setPhotoDataUrl("")}
                className="text-rose-600 hover:underline"
              >
                移除
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoDataUrl}
              alt="學生上傳的手寫作答照片"
              className="max-h-48 rounded-lg object-contain"
            />
          </div>
        )}
      </form>

      {/* Grading Result History */}
      <div className="space-y-4 lg:col-span-6">
        <h2 className="text-sm font-bold text-slate-900">AI 批改診斷報告</h2>
        {gradingWarning && (
          <div
            role="alert"
            className="flex items-start justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900"
          >
            <span className="flex items-start gap-1.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>{gradingWarning}</span>
            </span>
            <button
              type="button"
              onClick={() => setGradingWarning(null)}
              aria-label="關閉警告"
              className="rounded p-0.5 hover:bg-amber-100"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
        {writingSubmissions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-xs text-slate-500">
            在左側輸入作文或數學非選步驟後送出，這裡會顯示依心測中心規準評定的預估級分、優缺點與升分示範！
          </div>
        ) : (
          writingSubmissions.slice(0, 3).map((sub) => (
            <div
              key={sub.id}
              className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-5"
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold text-slate-900">{sub.promptTitle}</div>
                <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-extrabold text-pink-800">
                  預估：{sub.estimatedLevel}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {sub.feedback.rubricScores.map((r, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs">
                    <div className="font-bold text-slate-800">{r.label}</div>
                    <div className="mt-0.5 font-semibold text-blue-700">{r.score}</div>
                    <div className="mt-0.5 text-[11px] text-slate-600">{r.comment}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-950">
                  <div className="mb-1 flex items-center gap-1 font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    表現亮點
                  </div>
                  <ul className="list-disc space-y-1 pl-4">
                    {sub.feedback.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-950">
                  <div className="mb-1 font-bold">⚡ 升分修改建議</div>
                  <ul className="list-disc space-y-1 pl-4">
                    {sub.feedback.improvements.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {sub.feedback.upgradedSample && (
                <div className="whitespace-pre-wrap rounded-xl border border-indigo-200 bg-white p-3.5 text-xs leading-relaxed text-slate-800">
                  {sub.feedback.upgradedSample}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
