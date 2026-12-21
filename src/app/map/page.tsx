"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GitBranch,
  Layers,
  ListTree,
  Sparkles,
} from "lucide-react";
import { ALL_KNOWLEDGE_NODES, getNodeById } from "@/data/curriculum";
import { FULL_SYLLABUS } from "@/data/syllabus";
import { SEMESTERS, SUBJECTS } from "@/data/subjects";
import { MathText } from "@/components/MathText";
import { useEdu } from "@/lib/storage";
import type { Semester, SubjectId } from "@/types/edu";

type MapViewMode = "syllabus" | "graph";

function KnowledgeMapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawSubjectParam = searchParams.get("subject");
  const rawSemesterParam = searchParams.get("semester");
  const rawViewParam = searchParams.get("view");
  const rawDiscParam = searchParams.get("disc");

  const selectedSubject: SubjectId | "all" =
    rawSubjectParam && SUBJECTS.some((s) => s.id === rawSubjectParam)
      ? (rawSubjectParam as SubjectId)
      : "all";
  const selectedSemester: Semester | "all" =
    rawSemesterParam && SEMESTERS.some((s) => s.id === rawSemesterParam)
      ? (rawSemesterParam as Semester)
      : "all";
  const viewMode: MapViewMode = rawViewParam === "graph" ? "graph" : "syllabus";
  const availableDiscs =
    selectedSubject === "social"
      ? ["歷史", "地理", "公民"]
      : selectedSubject === "science"
      ? ["生物", "理化", "地球科學"]
      : [];
  const selectedDisc =
    rawDiscParam && availableDiscs.includes(rawDiscParam) ? rawDiscParam : "all";

  const updateMapParams = (updates: {
    subject?: SubjectId | "all";
    semester?: Semester | "all";
    view?: MapViewMode;
    disc?: string;
  }) => {
    const nextSubject = updates.subject ?? selectedSubject;
    const nextSemester = updates.semester ?? selectedSemester;
    const nextView = updates.view ?? viewMode;
    const nextDisc =
      updates.disc !== undefined
        ? updates.disc
        : updates.subject !== undefined && updates.subject !== selectedSubject
        ? "all"
        : selectedDisc;
    const params = new URLSearchParams();
    if (nextSubject !== "all") params.set("subject", nextSubject);
    if (nextSemester !== "all") params.set("semester", nextSemester);
    if (nextView !== "syllabus") params.set("view", nextView);
    if (nextDisc !== "all") params.set("disc", nextDisc);
    const qs = params.toString();
    router.replace(qs ? `/map?${qs}` : "/map", { scroll: false });
  };

  const setSelectedSubject = (value: SubjectId | "all") => updateMapParams({ subject: value });
  const setSelectedSemester = (value: Semester | "all") => updateMapParams({ semester: value });
  const setViewMode = (value: MapViewMode) => updateMapParams({ view: value });
  const setSelectedDisc = (value: string) => updateMapParams({ disc: value });

  const { masteryMap } = useEdu();
  const [searchQuery, setSearchQuery] = useState("");

  const q = searchQuery.trim().toLowerCase();

  // Filtered full 108 syllabus (6 semesters x 6 subjects)
  const syllabusBySemester = useMemo(() => {
    return SEMESTERS.filter((sem) => selectedSemester === "all" || sem.id === selectedSemester)
      .map((sem) => {
        const subjectBlocks = SUBJECTS.filter(
          (sub) => selectedSubject === "all" || sub.id === selectedSubject
        )
          .map((sub) => {
            const entry = FULL_SYLLABUS.find(
              (item) => item.semester === sem.id && item.subjectId === sub.id
            );
            if (!entry) return null;
            const discFiltered =
              selectedDisc === "all"
                ? entry.chapters
                : entry.chapters.filter((ch) => ch.subDiscipline === selectedDisc);
            const chapters = q
              ? discFiltered.filter(
                  (ch) =>
                    ch.title.toLowerCase().includes(q) ||
                    ch.code.toLowerCase().includes(q) ||
                    (ch.subDiscipline?.toLowerCase().includes(q) ?? false) ||
                    ch.topics.some((t) => t.toLowerCase().includes(q)) ||
                    entry.theme.toLowerCase().includes(q)
                )
              : discFiltered;
            if (chapters.length === 0) return null;
            return { sub, entry, chapters };
          })
          .filter((x): x is NonNullable<typeof x> => x !== null);

        return { ...sem, subjectBlocks };
      })
      .filter((g) => g.subjectBlocks.length > 0);
  }, [selectedSubject, selectedSemester, selectedDisc, q]);

  // Filtered knowledge graph nodes
  const filteredNodes = useMemo(() => {
    return ALL_KNOWLEDGE_NODES.filter((node) => {
      if (selectedSubject !== "all" && node.subjectId !== selectedSubject) return false;
      if (selectedSemester !== "all" && node.semester !== selectedSemester) return false;
      if (selectedDisc !== "all" && node.subDiscipline !== selectedDisc) return false;
      if (q) {
        return (
          node.title.toLowerCase().includes(q) ||
          node.unitTitle.toLowerCase().includes(q) ||
          node.summary.toLowerCase().includes(q) ||
          node.curriculumCode.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedSubject, selectedSemester, selectedDisc, q]);

  const groupedBySemester = useMemo(() => {
    return SEMESTERS.map((sem) => ({
      ...sem,
      nodes: filteredNodes.filter((n) => n.semester === sem.id),
    })).filter((g) => g.nodes.length > 0);
  }, [filteredNodes]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">國七～國九全科 108 課綱與知識地圖</h1>
          <p className="mt-1 text-sm text-slate-600">
            完整列出七上（7A）至九下（9B）六大科目每學期課綱章節、108 課綱條目代碼與學習重點，並可一鍵進入精編段落學習室。
          </p>
        </div>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜尋章節、課綱代碼或重點（例：畢氏、浮力、季風、寫-Ⅳ）"
          aria-label="搜尋課綱內容與知識點"
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm sm:w-88"
        />
      </div>

      {/* View Mode Tabs + Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div
          role="tablist"
          aria-label="知識地圖檢視模式"
          className="flex overflow-x-auto border-b border-slate-200 px-4"
        >
          <button
            type="button"
            role="tab"
            id="map-tab-syllabus"
            aria-selected={viewMode === "syllabus"}
            onClick={() => setViewMode("syllabus")}
            className={`flex shrink-0 items-center gap-1.5 px-4 py-3.5 text-sm font-semibold ${
              viewMode === "syllabus" ? "text-blue-700" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <ListTree className="h-4 w-4" aria-hidden="true" />
            每學期 × 每科 108 課綱完整總覽
          </button>
          <button
            type="button"
            role="tab"
            id="map-tab-graph"
            aria-selected={viewMode === "graph"}
            onClick={() => setViewMode("graph")}
            className={`flex shrink-0 items-center gap-1.5 px-4 py-3.5 text-sm font-semibold ${
              viewMode === "graph" ? "text-blue-700" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            融會貫通知識卡片（含熟練度與關聯）
          </button>
        </div>

        <div className="space-y-3 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">科目：</span>
            <button
              type="button"
              onClick={() => setSelectedSubject("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedSubject === "all"
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              全六科
            </button>
            {SUBJECTS.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setSelectedSubject(sub.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedSubject === sub.id
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {sub.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
            <span className="text-xs font-semibold text-slate-500">學期：</span>
            <button
              type="button"
              onClick={() => setSelectedSemester("all")}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                selectedSemester === "all"
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              七上～九下全部（6 學期）
            </button>
            {SEMESTERS.map((sem) => (
              <button
                key={sem.id}
                type="button"
                onClick={() => setSelectedSemester(sem.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                  selectedSemester === sem.id
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {sem.label} ({sem.id})
              </button>
            ))}
          </div>

          {availableDiscs.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              <span className="text-xs font-semibold text-slate-500">分科：</span>
              <button
                type="button"
                onClick={() => setSelectedDisc("all")}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  selectedDisc === "all"
                    ? "bg-amber-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                全部{selectedSubject === "social" ? "社會" : "自然"}
              </button>
              {availableDiscs.map((disc) => (
                <button
                  key={disc}
                  type="button"
                  onClick={() => setSelectedDisc(disc)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    selectedDisc === disc
                      ? "bg-amber-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {disc}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* VIEW 1: FULL SEMESTER × SUBJECT 108 SYLLABUS */}
      <div role="tabpanel" aria-labelledby="map-tab-syllabus" hidden={viewMode !== "syllabus"}>
        {syllabusBySemester.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            找不到符合搜尋條件的課綱內容，請嘗試其他關鍵字或重設篩選。
          </div>
        ) : (
          <div className="space-y-8">
            {syllabusBySemester.map((semGroup) => (
              <section key={semGroup.id} aria-labelledby={`syl-sem-${semGroup.id}`} className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      id={`syl-sem-${semGroup.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-sm font-bold text-white"
                    >
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      {semGroup.label}（{semGroup.id}）
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      共 {semGroup.subjectBlocks.length} 科課綱內容
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  {semGroup.subjectBlocks.map(({ sub, entry, chapters }) => (
                    <article
                      key={`${semGroup.id}-${sub.id}`}
                      className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-xs"
                    >
                      <div className="border-b border-slate-100 px-5 py-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-bold ${sub.badgeClass}`}
                          >
                            {semGroup.label}・{sub.name}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500">
                            {chapters.length} 個核心單元
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-medium leading-relaxed text-slate-700">
                          🎯 學期主軸：<MathText text={entry.theme} />
                        </p>
                      </div>

                      <div className="divide-y divide-slate-100 px-5 py-2">
                        {chapters.map((ch, idx) => {
                          const linkedScore = ch.linkedNodeId
                            ? masteryMap[ch.linkedNodeId]?.score ?? 0
                            : null;
                          return (
                            <div key={idx} className="py-3.5">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    {ch.subDiscipline && (
                                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                                        {ch.subDiscipline}
                                      </span>
                                    )}
                                    <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-blue-700">
                                      {ch.code}
                                    </span>
                                  </div>
                                  <h3 className="mt-1 text-sm font-bold text-slate-900">
                                    {idx + 1}. <MathText text={ch.title} />
                                  </h3>
                                </div>

                                {ch.linkedNodeId && (
                                  <Link
                                    href={`/study?node=${ch.linkedNodeId}`}
                                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-100"
                                  >
                                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                                    學習室 {linkedScore !== null && linkedScore > 0 ? `(${linkedScore}%)` : ""}
                                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                  </Link>
                                )}
                              </div>

                              <ul className="mt-2 space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600 list-disc">
                                {ch.topics.map((topic, ti) => (
                                  <li key={ti}>
                                    <MathText text={topic} />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      {/* VIEW 2: KNOWLEDGE GRAPH CARDS */}
      <div role="tabpanel" aria-labelledby="map-tab-graph" hidden={viewMode !== "graph"}>
        {groupedBySemester.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            找不到符合條件的知識點，請嘗試清除搜尋字詞或切換篩選條件。
          </div>
        ) : (
          <div className="space-y-8">
            {groupedBySemester.map((group) => (
              <section key={group.id} aria-labelledby={`sem-${group.id}`}>
                <div className="mb-3 flex items-center gap-2">
                  <span
                    id={`sem-${group.id}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    {group.label}（{group.id}）
                  </span>
                  <span className="text-xs text-slate-500">{group.nodes.length} 個精編互動段落</span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {group.nodes.map((node) => {
                    const sub = SUBJECTS.find((s) => s.id === node.subjectId);
                    const mastery = masteryMap[node.id];
                    const score = mastery?.score ?? 0;

                    return (
                      <div
                        key={node.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-blue-300 hover:shadow-md"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${sub?.badgeClass}`}
                              >
                                {sub?.name}
                                {node.subDiscipline ? `・${node.subDiscipline}` : ""}
                              </span>
                              {node.capFrequency === "high" && (
                                <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                                  會考高頻
                                </span>
                              )}
                            </div>
                            {mastery?.feynmanPassed && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                費曼通過
                              </span>
                            )}
                          </div>

                          <div className="mt-2 text-xs font-medium text-slate-500">
                            {node.unitTitle}（{node.curriculumCode}）
                          </div>
                          <h3 className="mt-1 text-base font-bold text-slate-900">
                            <MathText text={node.title} />
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            <MathText text={node.summary} />
                          </p>

                          {node.edges.length > 0 && (
                            <div className="mt-3 space-y-1.5 rounded-xl bg-slate-50 p-2.5">
                              <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-700">
                                <GitBranch className="h-3 w-3 text-indigo-600" aria-hidden="true" />
                                融會貫通關聯
                              </div>
                              {node.edges.map((edge, idx) => {
                                const target = getNodeById(edge.targetId);
                                if (!target) return null;
                                const label =
                                  edge.type === "prerequisite"
                                    ? "前置基礎"
                                    : edge.type === "cross_subject"
                                    ? "跨科串聯"
                                    : "進階延伸";
                                return (
                                  <Link
                                    key={`${node.id}-${edge.targetId}-${idx}`}
                                    href={`/study?node=${target.id}`}
                                    className="block truncate text-[11px] text-slate-600 hover:text-blue-700 hover:underline"
                                  >
                                    <span className="mr-1 font-semibold text-indigo-700">[{label}]</span>
                                    {target.semester} <MathText text={target.title} />
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        <div className="mt-4 border-t border-slate-100 pt-3">
                          <div className="mb-1.5 flex items-center justify-between text-xs">
                            <span className="text-slate-500">掌握度</span>
                            <span className="font-bold text-slate-800">{score}%</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-blue-600"
                              style={{ width: `${score}%` }}
                            />
                          </div>
                          <Link
                            href={`/study?node=${node.id}`}
                            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                          >
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                            進入段落學習室
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function KnowledgeMapPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">載入全科課綱與知識地圖中…</div>}>
      <KnowledgeMapContent />
    </Suspense>
  );
}
