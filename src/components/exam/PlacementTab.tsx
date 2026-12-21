"use client";

import React from "react";
import { Award } from "lucide-react";
import { CAP_LEVELS, EXAM_DISTRICTS } from "@/data/subjects";
import type { CapLevel, ExamDistrictId } from "@/types/edu";

interface PlacementTabProps {
  districtId: ExamDistrictId;
  setDistrictId: (id: ExamDistrictId) => void;
  subjectLevels: Record<string, CapLevel>;
  setSubjectLevels: React.Dispatch<React.SetStateAction<Record<string, CapLevel>>>;
  writingGrade: number;
  setWritingGrade: (g: number) => void;
  calcOutput: { total: number; max: string | number; detail: string };
  districtCfg: (typeof EXAM_DISTRICTS)[number];
}

export function PlacementTab({
  districtId,
  setDistrictId,
  subjectLevels,
  setSubjectLevels,
  writingGrade,
  setWritingGrade,
  calcOutput,
  districtCfg,
}: PlacementTabProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-6">
        <label className="block text-sm">
          <span className="mb-1.5 block font-bold text-slate-800">選擇就學區</span>
          <select
            value={districtId}
            onChange={(e) => setDistrictId(e.target.value as ExamDistrictId)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-medium"
          >
            {EXAM_DISTRICTS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </label>

        <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">{districtCfg.scoreNote}</p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { key: "chinese", label: "國文" },
            { key: "english", label: "英語" },
            { key: "math", label: "數學" },
            { key: "social", label: "社會" },
            { key: "science", label: "自然" },
          ].map((s) => (
            <label key={s.key} className="block text-sm">
              <span className="mb-1 block text-xs font-semibold text-slate-700">{s.label}</span>
              <select
                value={subjectLevels[s.key]}
                onChange={(e) =>
                  setSubjectLevels((prev) => ({
                    ...prev,
                    [s.key]: e.target.value as CapLevel,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
              >
                {CAP_LEVELS.map((lv) => (
                  <option key={lv} value={lv}>
                    {lv}
                  </option>
                ))}
              </select>
            </label>
          ))}

          <label className="block text-sm">
            <span className="mb-1 block text-xs font-semibold text-slate-700">寫作測驗（1～6級分）</span>
            <select
              value={writingGrade}
              onChange={(e) => setWritingGrade(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
            >
              {[6, 5, 4, 3, 2, 1].map((g) => (
                <option key={g} value={g}>
                  {g} 級分
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="space-y-4 lg:col-span-6">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 p-6 text-white">
          <div className="text-xs font-medium text-blue-100">{districtCfg.name} 換算結果</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold">{calcOutput.total}</span>
            <span className="text-sm text-blue-100">/ {calcOutput.max}</span>
          </div>
          <div className="mt-2 text-xs text-blue-100">{calcOutput.detail}</div>
        </div>

        <div className="rounded-2xl border border-slate-200 p-4">
          <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold text-slate-900">
            <Award className="h-4 w-4 text-amber-500" aria-hidden="true" />
            參考落點區間（僅供趨勢評估，實際以當年度簡章為準）
          </h2>
          <ul className="space-y-2">
            {districtCfg.benchmarks.map((b) => {
              const reached = calcOutput.total >= b.minScore;
              return (
                <li
                  key={b.school}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs ${
                    reached
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  <div>
                    <div className="font-bold">{b.school}</div>
                    <div className="text-[11px] opacity-80">{b.note}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">約 {b.minScore}</div>
                    <div className="text-[11px]">
                      {reached ? "✅ 已達參考線" : `差 ${(b.minScore - calcOutput.total).toFixed(1)}`}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
