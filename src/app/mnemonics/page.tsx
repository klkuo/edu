"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Search, Sparkles, Zap } from "lucide-react";
import { CAP_MNEMONICS } from "@/data/mnemonics";
import { SUBJECTS } from "@/data/subjects";
import { MathText } from "@/components/MathText";
import type { SubjectId } from "@/types/edu";

export default function MnemonicsPage() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [maskMode, setMaskMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAP_MNEMONICS.filter((m) => {
      if (selectedSubject !== "all" && m.subjectId !== selectedSubject) return false;
      if (q) {
        return (
          m.title.toLowerCase().includes(q) ||
          m.chant.toLowerCase().includes(q) ||
          m.decode.toLowerCase().includes(q) ||
          m.capTip.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedSubject, searchQuery]);

  const toggleMaskMode = () => {
    setMaskMode((prev) => !prev);
    setRevealedIds({});
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 p-6 text-white shadow-md sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              考前 10 分鐘黃金速記・全六科共 {CAP_MNEMONICS.length} 組必背口訣
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              ⚡ 全科考場黃金口訣速記館
            </h1>
            <p className="max-w-2xl text-sm text-amber-50">
              把最常混淆的公式、朝代、文法、氣壓與修辭濃縮成一句話！開啟「遮罩背誦模式」可當成考前抽考閃卡，點一下立刻揭曉答案。
            </p>
          </div>

          <button
            type="button"
            onClick={toggleMaskMode}
            className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold shadow-sm transition ${
              maskMode
                ? "bg-slate-900 text-white hover:bg-slate-800"
                : "bg-white text-amber-800 hover:bg-amber-50"
            }`}
          >
            {maskMode ? (
              <>
                <Eye className="h-4 w-4" aria-hidden="true" />
                顯示全部口訣
              </>
            ) : (
              <>
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                開啟遮罩背誦模式
              </>
            )}
          </button>
        </div>
      </section>

      {/* Filters + Search */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSubject("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedSubject === "all"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              全六科 ({CAP_MNEMONICS.length})
            </button>
            {SUBJECTS.map((sub) => {
              const cnt = CAP_MNEMONICS.filter((m) => m.subjectId === sub.id).length;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedSubject(sub.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    selectedSubject === sub.id
                      ? "bg-amber-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {sub.name} ({cnt})
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋口訣關鍵字（如：透鏡、三心、季風）"
              className="w-full rounded-xl border border-slate-300 py-1.5 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Mnemonic Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          找不到符合「{searchQuery}」的口訣，請試試其他關鍵字或切換回「全六科」。
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((mn) => {
            const sub = SUBJECTS.find((s) => s.id === mn.subjectId);
            const isHidden = maskMode && !revealedIds[mn.id];
            const primaryNodeId = mn.nodeIds[0];
            return (
              <article
                key={mn.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-amber-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-md border px-2 py-0.5 text-xs font-bold ${sub?.badgeClass}`}>
                      {sub?.name}
                    </span>
                    {maskMode && (
                      <button
                        type="button"
                        onClick={() => toggleReveal(mn.id)}
                        className="text-xs font-semibold text-amber-700 hover:underline"
                      >
                        {isHidden ? "點此揭曉口訣" : "重新遮罩"}
                      </button>
                    )}
                  </div>

                  <h2 className="mt-2.5 flex items-center gap-1.5 text-base font-bold text-slate-900">
                    <Zap className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                    {mn.title}
                  </h2>

                  {isHidden ? (
                    <button
                      type="button"
                      onClick={() => toggleReveal(mn.id)}
                      className="mt-3 w-full rounded-xl border-2 border-dashed border-amber-300 bg-amber-50/70 px-4 py-5 text-center text-sm font-bold text-amber-800 transition hover:bg-amber-100/70"
                    >
                      🙈 先在心裡背一遍，點此揭曉「{mn.title}」黃金口訣！
                    </button>
                  ) : (
                    <>
                      <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-base font-extrabold tracking-wide text-slate-900">
                        「{mn.chant}」
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                        <MathText text={mn.decode} />
                      </p>
                      <div className="mt-2.5 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800">
                        🎯 <span className="font-bold text-amber-800">考場秒殺：</span>
                        <MathText text={mn.capTip} />
                      </div>
                    </>
                  )}
                </div>

                {primaryNodeId && (
                  <div className="mt-4 flex items-center justify-end border-t border-slate-100 pt-3">
                    <Link
                      href={`/study?node=${primaryNodeId}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      進入對應學習室深讀與刷題
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
