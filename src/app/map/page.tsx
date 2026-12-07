"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, GitBranch, Layers, Sparkles } from "lucide-react";
import { ALL_KNOWLEDGE_NODES, getNodeById } from "@/data/curriculum";
import { SEMESTERS, SUBJECTS } from "@/data/subjects";
import { useEdu } from "@/lib/storage";
import type { Semester, SubjectId } from "@/types/edu";

function KnowledgeMapContent() {
  const searchParams = useSearchParams();
  const initialSubject = (searchParams.get("subject") as SubjectId | "all") || "all";

  const { masteryMap } = useEdu();
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | "all">(initialSubject);
  const [selectedSemester, setSelectedSemester] = useState<Semester | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNodes = useMemo(() => {
    return ALL_KNOWLEDGE_NODES.filter((node) => {
      if (selectedSubject !== "all" && node.subjectId !== selectedSubject) return false;
      if (selectedSemester !== "all" && node.semester !== selectedSemester) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          node.title.toLowerCase().includes(q) ||
          node.unitTitle.toLowerCase().includes(q) ||
          node.summary.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedSubject, selectedSemester, searchQuery]);

  // Group by semester so students see Grade 7 -> Grade 9 progression clearly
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
          <h1 className="text-2xl font-bold text-slate-900">國七～國九全科知識地圖</h1>
          <p className="mt-1 text-sm text-slate-600">
            依 108 課綱分冊編排，每個知識點皆標註「前置基礎」、「進階延伸」與「跨科串聯」，幫你把三年所學融會貫通。
          </p>
        </div>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜尋單元、公式、觀念（例：畢氏、浮力、機會成本）"
          aria-label="搜尋知識點"
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm sm:w-80"
        />
      </div>

      {/* Filters */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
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
          <span className="text-xs font-semibold text-slate-500">冊次：</span>
          <button
            type="button"
            onClick={() => setSelectedSemester("all")}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
              selectedSemester === "all"
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            七上～九下全部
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
      </div>

      {/* Semester Timeline Sections */}
      {groupedBySemester.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          找不到符合條件的知識點，請嘗試清除搜尋字詞或切換篩選條件。
        </div>
      ) : (
        <div className="space-y-8">
          {groupedBySemester.map((group) => (
            <section key={group.id} aria-labelledby={`sem-${group.id}`}>
              <div className="mb-3 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  {group.label}（{group.id}）
                </span>
                <span className="text-xs text-slate-500">{group.nodes.length} 個核心段落</span>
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
                        <h3 className="mt-1 text-base font-bold text-slate-900">{node.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{node.summary}</p>

                        {/* Knowledge Edges Preview */}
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
                                  {target.semester} {target.title}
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
  );
}

export default function KnowledgeMapPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">載入全科知識地圖中…</div>}>
      <KnowledgeMapContent />
    </Suspense>
  );
}
