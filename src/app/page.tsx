"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  GitBranch,
  Languages,
  ListChecks,
  RotateCcw,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { ALL_KNOWLEDGE_NODES } from "@/data/curriculum";
import { EXAM_DISTRICTS, SUBJECTS } from "@/data/subjects";
import { MathText } from "@/components/MathText";
import { useEdu } from "@/lib/storage";

export default function DashboardPage() {
  const { profile, masteryMap, mistakes, examAttempts, masteredVocabIds } = useEdu();
  const [nowTs, setNowTs] = useState<number | null>(null);
  const [dailyDone, setDailyDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const ts = Date.now();
      setNowTs(ts);
      const todayKey = `cap_daily_checks_${new Date(ts).toISOString().slice(0, 10)}`;
      try {
        const saved = localStorage.getItem(todayKey);
        if (saved) setDailyDone(JSON.parse(saved));
      } catch {
        // ignore storage errors
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleDailyTask = (taskId: string) => {
    setDailyDone((prev) => {
      const next = { ...prev, [taskId]: !prev[taskId] };
      if (nowTs !== null) {
        const todayKey = `cap_daily_checks_${new Date(nowTs).toISOString().slice(0, 10)}`;
        try {
          localStorage.setItem(todayKey, JSON.stringify(next));
        } catch {
          // ignore
        }
      }
      return next;
    });
  };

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

  // Recommend nodes sorted by lowest mastery score first
  const recommendedNodes = [...ALL_KNOWLEDGE_NODES]
    .filter((n) => (masteryMap[n.id]?.score ?? 0) < 80)
    .sort((a, b) => (masteryMap[a.id]?.score ?? 0) - (masteryMap[b.id]?.score ?? 0))
    .slice(0, 4);

  const dailyPlanItems = [
    {
      id: "srs-mistakes",
      minutes: dueMistakes.length > 0 ? "8 分鐘" : "已完成",
      title:
        dueMistakes.length > 0
          ? `清零 ${Math.min(dueMistakes.length, 5)} 題到期錯題（目前待複習 ${dueMistakes.length} 題）`
          : "今日無到期錯題，保持良好複習節奏！",
      href: "/mistakes",
      cta: dueMistakes.length > 0 ? "立即複習錯題" : "查看錯題本",
    },
    ...(recommendedNodes.slice(0, 2).map((n, i) => ({
      id: `weak-node-${i}`,
      minutes: "7 分鐘",
      title: `打通弱點單元：${n.semester} ${n.unitTitle}（熟練度 ${masteryMap[n.id]?.score ?? 0}%）`,
      href: `/study?node=${n.id}`,
      cta: "進學習室",
    }))),
    {
      id: "daily-vocab",
      minutes: "8 分鐘",
      title: `快刷 20 個英文高頻單字或片語（已精熟 ${masteredVocabIds.length} / 5,000 字）`,
      href: "/vocab",
      cta: "背單字去",
    },
  ];
  const dailyCompletedCount = dailyPlanItems.filter((it) => dailyDone[it.id]).length;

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
            href="/mnemonics"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-400/90 px-4 py-2.5 text-sm font-bold text-slate-900 shadow-sm hover:bg-amber-300"
          >
            <Zap className="h-4 w-4" aria-hidden="true" />
            全科黃金口訣速記館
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

      {/* Daily Smart 30-Minute Study Plan */}
      <section className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/70 via-white to-blue-50/70 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                今日 30 分鐘智慧讀書清單
              </h2>
              <p className="text-xs text-slate-500">
                依據你的到期錯題、最低熟練度單元與單字進度自動排程
              </p>
            </div>
          </div>
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
            今日完成 {dailyCompletedCount} / {dailyPlanItems.length}
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {dailyPlanItems.map((item) => {
            const checked = Boolean(dailyDone[item.id]);
            return (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-3 rounded-xl border p-3 transition ${
                  checked
                    ? "border-emerald-200 bg-emerald-50/60"
                    : "border-slate-200 bg-white hover:border-indigo-300"
                }`}
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleDailyTask(item.id)}
                    aria-label={`標記「${item.title}」為${checked ? "未完成" : "已完成"}`}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                      checked
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-300 bg-white text-transparent hover:border-indigo-400"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-semibold leading-snug ${
                        checked ? "text-emerald-900 line-through" : "text-slate-800"
                      }`}
                    >
                      {item.title}
                    </div>
                    <span className="mt-0.5 inline-block text-[11px] font-medium text-indigo-600">
                      ⏱️ {item.minutes}
                    </span>
                  </div>
                </div>
                <Link
                  href={item.href}
                  className="shrink-0 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-blue-700"
                >
                  {item.cta}
                </Link>
              </div>
            );
          })}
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
