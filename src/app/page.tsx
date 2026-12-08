"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Flame,
  GitBranch,
  Languages,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import { ALL_KNOWLEDGE_NODES } from "@/data/curriculum";
import { EXAM_DISTRICTS, SUBJECTS } from "@/data/subjects";
import { MathText } from "@/components/MathText";
import { useEdu } from "@/lib/storage";

export default function DashboardPage() {
  const { profile, masteryMap, mistakes, examAttempts } = useEdu();
  const [nowTs, setNowTs] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (active) setNowTs(Date.now());
    });
    return () => {
      active = false;
    };
  }, []);

  const examTs = new Date(profile.capExamDate).getTime();
  const daysLeft =
    nowTs !== null && !Number.isNaN(examTs)
      ? Math.max(0, Math.ceil((examTs - nowTs) / 86400000))
      : null;
  const district = EXAM_DISTRICTS.find((d) => d.id === profile.district) ?? EXAM_DISTRICTS[0];

  const subjectStats = SUBJECTS.map((sub) => {
    const nodes = ALL_KNOWLEDGE_NODES.filter((n) => n.subjectId === sub.id);
    const totalScore = nodes.reduce((sum, n) => sum + (masteryMap[n.id]?.score ?? 0), 0);
    const avg = nodes.length ? Math.round(totalScore / nodes.length) : 0;
    const masteredCount = nodes.filter((n) => (masteryMap[n.id]?.score ?? 0) >= 80).length;
    return { ...sub, nodeCount: nodes.length, avg, masteredCount };
  });

  const dueMistakes = mistakes.filter(
    (m) => !m.resolved && (nowTs === null || new Date(m.nextReviewAt).getTime() <= nowTs + 86400000)
  );

  // Recommend nodes that have cross-subject or prerequisite connections
  const recommendedNodes = ALL_KNOWLEDGE_NODES.filter(
    (n) => (masteryMap[n.id]?.score ?? 0) < 80
  ).slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              國七～國九全科融會貫通系統・封閉測試全開放
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              嗨，{profile.displayName}！朝「{profile.targetSchool}」前進
            </h1>
            <p className="max-w-2xl text-sm text-blue-100">
              不只是刷題，而是把國七到國九的觀念串成一張網：先打通前置基礎，再用費曼檢核確認真懂，最後直攻會考歷屆與落點。
            </p>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-3 sm:flex">
            <div className="rounded-xl bg-white/15 px-4 py-3 backdrop-blur">
              <div className="flex items-center gap-1.5 text-xs text-blue-100">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                會考倒數
              </div>
              <div className="mt-1 text-2xl font-extrabold">
                {daysLeft !== null ? `${daysLeft} 天` : "—"}
              </div>
              <div className="text-[11px] text-blue-200">{profile.capExamDate}</div>
            </div>
            <div className="rounded-xl bg-white/15 px-4 py-3 backdrop-blur">
              <div className="flex items-center gap-1.5 text-xs text-blue-100">
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
                就學區規則
              </div>
              <div className="mt-1 text-base font-bold">{district.name.split("（")[0]}</div>
              <div className="text-[11px] text-blue-200">滿分 {district.maxScoreLabel}</div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/map"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm hover:bg-blue-50"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            探索國七～九知識地圖
          </Link>
          <Link
            href="/exam"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-500/40 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-blue-500/60"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            進入會考實戰＆作文批改
          </Link>
          <Link
            href="/vocab"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-500/40 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-blue-500/60"
          >
            <Languages className="h-4 w-4" aria-hidden="true" />
            英語 1200／3000／5000 單字館
          </Link>
          <Link
            href="/mistakes"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-500/40 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/30 hover:bg-blue-500/60"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            複習待處理錯題（{dueMistakes.length}）
          </Link>
        </div>
      </section>

      {/* Six-subject Mastery Grid */}
      <section aria-labelledby="subjects-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="subjects-heading" className="text-lg font-bold text-slate-900">
            全科熟練度總覽（七上 ～ 九下）
          </h2>
          <Link href="/map" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline">
            查看完整知識樹
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjectStats.map((sub) => (
            <Link
              key={sub.id}
              href={`/map?subject=${sub.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span
                    className={`inline-block rounded-lg border px-2 py-0.5 text-xs font-bold ${sub.badgeClass}`}
                  >
                    {sub.name}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{sub.description}</p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-extrabold text-slate-900">{sub.avg}%</div>
                  <div className="text-[11px] text-slate-500">
                    {sub.masteredCount}/{sub.nodeCount} 精熟
                  </div>
                </div>
              </div>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${Math.max(4, sub.avg)}%`, backgroundColor: sub.accent }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom 2 columns: Recommended Learning + Recent Exams/Mistakes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-amber-500" aria-hidden="true" />
              <h2 className="text-base font-bold text-slate-900">今日建議打通的關鍵段落</h2>
            </div>
            <span className="text-xs text-slate-500">點擊直接進入學習室與前置溯源</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {recommendedNodes.map((node) => {
              const sub = SUBJECTS.find((s) => s.id === node.subjectId);
              const score = masteryMap[node.id]?.score ?? 0;
              return (
                <Link
                  key={node.id}
                  href={`/study?node=${node.id}`}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 p-4 transition hover:border-blue-400 hover:bg-blue-50/30"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className={`rounded border px-1.5 py-0.5 font-semibold ${sub?.badgeClass}`}>
                        {sub?.name}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-700">
                        {node.semester}
                      </span>
                      {node.edges.length > 0 && (
                        <span className="text-[11px] text-indigo-600">
                          🔗 {node.edges.length} 條關聯
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-slate-900">
                      <MathText text={node.title} />
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                      <MathText text={node.summary} />
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-slate-500">目前熟練度 {score}%</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-blue-600">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      開始學習
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="mb-3 text-base font-bold text-slate-900">近期實戰與複習狀態</h2>
          <div className="space-y-3">
            <div className="rounded-xl bg-rose-50 p-3.5">
              <div className="text-xs font-semibold text-rose-800">智慧錯題本（SRS 遺忘曲線）</div>
              <div className="mt-1 text-2xl font-extrabold text-rose-700">
                {dueMistakes.length} <span className="text-xs font-normal">題待複習</span>
              </div>
              <Link
                href="/mistakes"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline"
              >
                前往清空錯題 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-slate-200 p-3.5">
              <div className="text-xs font-semibold text-slate-700">最近模擬測驗紀錄</div>
              {examAttempts.length === 0 ? (
                <p className="mt-2 text-xs text-slate-500">
                  尚未完成實戰測驗。前往「會考實戰＆落點」做一組歷屆題，系統會自動標出你的弱點知識點！
                </p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {examAttempts.slice(0, 3).map((ex) => (
                    <li
                      key={ex.id}
                      className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-2 text-xs"
                    >
                      <span className="truncate font-medium text-slate-800">{ex.title}</span>
                      <span className="shrink-0 rounded bg-blue-100 px-2 py-0.5 font-bold text-blue-800">
                        {ex.capLevel}（{ex.correctCount}/{ex.totalCount}）
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
