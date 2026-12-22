"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  ImagePlus,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";
import { getNodeById } from "@/data/curriculum";
import { SUBJECTS } from "@/data/subjects";
import { ZoomableImage } from "@/components/ImageLightbox";
import { MathText } from "@/components/MathText";
import { getEndOfLocalDayTs } from "@/lib/date";
import { compressImageFile } from "@/lib/imageUpload";
import { useEdu } from "@/lib/storage";
import type { SubjectId } from "@/types/edu";

const SRS_LABELS = ["第 1 次複習（1天）", "第 2 次複習（3天）", "第 3 次複習（7天）", "考前鞏固（14天）", "已精熟"];
type MistakeFilterMode = "due" | "active" | "resolved";

export default function MistakesPage() {
  const { mistakes, addMistake, reviewMistake, deleteMistake } = useEdu();
  const [filterSubject, setFilterSubject] = useState<SubjectId | "all">("all");
  const [filterModeOverride, setFilterModeOverride] = useState<MistakeFilterMode | null>(null);
  const [activeRecall, setActiveRecall] = useState(true);
  const [revealedMap, setRevealedMap] = useState<Record<string, boolean>>({});
  const [retestChoiceMap, setRetestChoiceMap] = useState<Record<string, number>>({});
  const [allowEarlyReviewMap, setAllowEarlyReviewMap] = useState<Record<string, boolean>>({});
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

  // Add paper mistake modal (<dialog>)
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [newSubject, setNewSubject] = useState<SubjectId>("math");
  const [newStem, setNewStem] = useState("");
  const [newWrong, setNewWrong] = useState("");
  const [newCorrect, setNewCorrect] = useState("");
  const [newNote, setNewNote] = useState("");
  const [newImage, setNewImage] = useState("");
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalOpen && !dialog.open) dialog.showModal();
    else if (!modalOpen && dialog.open) dialog.close();
  }, [modalOpen]);

  // Progressive enhancement fallback for light dismiss outside <dialog>
  const pressedOutsideRef = useRef(false);
  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    if (e.target !== e.currentTarget) return false;
    const rect = e.currentTarget.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const endOfTodayTs = nowTs !== null ? getEndOfLocalDayTs(new Date(nowTs)) : null;

  const subjectScoped = useMemo(
    () =>
      mistakes.filter((m) => filterSubject === "all" || m.subjectId === filterSubject),
    [mistakes, filterSubject]
  );

  const dueCount = useMemo(
    () =>
      subjectScoped.filter(
        (m) => !m.resolved && (endOfTodayTs === null || new Date(m.nextReviewAt).getTime() <= endOfTodayTs)
      ).length,
    [subjectScoped, endOfTodayTs]
  );
  const activeCount = useMemo(
    () => subjectScoped.filter((m) => !m.resolved).length,
    [subjectScoped]
  );
  const resolvedCount = useMemo(
    () => subjectScoped.filter((m) => m.resolved).length,
    [subjectScoped]
  );

  const filterMode: MistakeFilterMode =
    filterModeOverride ?? (dueCount > 0 ? "due" : "active");

  const filtered = useMemo(() => {
    const list = subjectScoped.filter((m) => {
      if (filterMode === "resolved") return m.resolved;
      if (filterMode === "due") {
        return !m.resolved && (endOfTodayTs === null || new Date(m.nextReviewAt).getTime() <= endOfTodayTs);
      }
      return !m.resolved;
    });
    return [...list].sort(
      (a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime()
    );
  }, [subjectScoped, filterMode, endOfTodayTs]);

  const handleImagePick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setImageError("");
    try {
      const compressed = await compressImageFile(file);
      setNewImage(compressed);
    } catch (err) {
      setNewImage("");
      setImageError(err instanceof Error ? err.message : "圖片處理失敗，請重試。");
    }
  };

  const handleCreateMistake = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStem.trim()) return;
    addMistake({
      subjectId: newSubject,
      stem: newStem.trim(),
      userWrongAnswer: newWrong.trim() || "（紙本錯題）",
      correctAnswer: newCorrect.trim() || "詳見筆記／解析",
      explanation: newNote.trim() || "考前務必重做一次，確認不再落入相同陷阱。",
      reflectionNote: newNote.trim(),
      imageDataUrl: newImage || undefined,
    });
    setNewStem("");
    setNewWrong("");
    setNewCorrect("");
    setNewNote("");
    setNewImage("");
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">全科智慧錯題本（艾賓浩斯 SRS）</h1>
          <p className="mt-1 text-sm text-slate-600">
            完整保留歷屆題原卷圖表與閱讀原文！支援「主動回想重測」與 1 / 3 / 7 / 14 天到期排程複習。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          新增紙本考卷錯題
        </button>
      </div>

      {/* Filters & Recall Mode */}
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "due" as const, label: `今日到期 (${dueCount})` },
              { id: "active" as const, label: `全部未精熟 (${activeCount})` },
              { id: "resolved" as const, label: `已精熟 (${resolvedCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterModeOverride(tab.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                  filterMode === tab.id
                    ? tab.id === "due"
                      ? "bg-rose-600 text-white"
                      : "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveRecall((v) => !v);
              setRevealedMap({});
              setRetestChoiceMap({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              activeRecall
                ? "border-indigo-300 bg-indigo-50 text-indigo-800"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {activeRecall ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
            主動回想模式：{activeRecall ? "開啟（先遮蔽答案）" : "關閉（直接看解析）"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={() => setFilterSubject("all")}
            className={`rounded-lg px-3 py-1 text-xs font-semibold ${
              filterSubject === "all"
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            全部科目
          </button>
          {SUBJECTS.map((sub) => (
            <button
              key={sub.id}
              type="button"
              onClick={() => setFilterSubject(sub.id)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                filterSubject === sub.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {sub.name}
            </button>
          ))}
        </div>
      </div>

      {/* Mistake List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            {filterMode === "due"
              ? "🎉 今日到期錯題已全數清空！"
              : filterMode === "resolved"
              ? "目前尚無已精熟的錯題紀錄。"
              : "目前沒有待複習的錯題！"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {filterMode === "due" && activeCount > 0
              ? `還有 ${activeCount} 題排程在未來的錯題，可切換至「全部未精熟」提前溫習。`
              : "前往「段落學習室」或「會考實戰」做題，答錯會自動連同題圖與原文收錄在這裡。"}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((m) => {
            const sub = SUBJECTS.find((s) => s.id === m.subjectId);
            const node = m.nodeId ? getNodeById(m.nodeId) : undefined;
            const hasRetest = Boolean(m.options && m.options.length === 4 && m.correctIndex !== undefined);
            const retestChosen = retestChoiceMap[m.id];
            const isRevealed =
              !activeRecall || m.resolved || Boolean(revealedMap[m.id]) || retestChosen !== undefined;
            const retestCorrect = hasRetest && retestChosen !== undefined && retestChosen === m.correctIndex;

            const reviewedRecently =
              nowTs !== null &&
              !m.resolved &&
              new Date(m.nextReviewAt).getTime() > nowTs &&
              Boolean(m.lastReviewedAt) &&
              nowTs - new Date(m.lastReviewedAt!).getTime() < 12 * 3600 * 1000 &&
              !allowEarlyReviewMap[m.id];

            return (
              <article
                key={m.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className={`rounded border px-2 py-0.5 font-bold ${sub?.badgeClass}`}>
                      {sub?.name}
                    </span>
                    <span className="rounded bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">
                      {SRS_LABELS[m.srsStage] ?? "複習中"}
                    </span>
                    {node && (
                      <Link
                        href={`/study?node=${node.id}`}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        🔗 回到「{node.semester} <MathText text={node.title} />」補強
                      </Link>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteMistake(m.id)}
                    aria-label="刪除此錯題"
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Preserved CAP reading passage */}
                {(m.passageImageUrl || m.passage) && (
                  <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/50 p-3">
                    <div className="mb-1.5 text-[11px] font-bold text-amber-900">📖 題組閱讀資料</div>
                    {m.passageImageUrl && (
                      <div className="overflow-hidden rounded-lg border border-amber-200/80 bg-white p-1.5">
                        <ZoomableImage
                          src={m.passageImageUrl}
                          alt="錯題題組閱讀資料圖"
                          className="max-h-72 w-auto rounded object-contain"
                        />
                      </div>
                    )}
                    {m.passage &&
                      (m.passageImageUrl ? (
                        <details className="mt-2 text-xs text-slate-700">
                          <summary className="cursor-pointer font-semibold text-amber-800 hover:underline">
                            展開純文字版原文
                          </summary>
                          <p className="mt-1.5 whitespace-pre-line leading-relaxed text-slate-800">
                            {m.passage}
                          </p>
                        </details>
                      ) : (
                        <p className="whitespace-pre-line text-xs leading-relaxed text-slate-800">
                          {m.passage}
                        </p>
                      ))}
                  </div>
                )}

                <p className="mt-3 whitespace-pre-line text-sm font-semibold leading-relaxed text-slate-900">
                  <MathText text={m.stem} />
                </p>

                {/* Preserved CAP question figure */}
                {m.imageUrl && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5">
                    <ZoomableImage
                      src={m.imageUrl}
                      alt="錯題原卷題圖"
                      className="max-h-64 w-auto rounded object-contain"
                    />
                  </div>
                )}

                {/* Uploaded paper mistake photo */}
                {m.imageDataUrl && (
                  <div className="mt-3">
                    <ZoomableImage
                      src={m.imageDataUrl}
                      alt="紙本錯題照片"
                      className="max-h-56 rounded-xl border border-slate-200 object-contain"
                    />
                  </div>
                )}

                {/* Interactive re-test options when activeRecall is on */}
                {activeRecall && hasRetest && !m.resolved && (
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {m.options!.map((opt, oi) => {
                      const picked = retestChosen === oi;
                      let cls = "border-slate-200 hover:bg-slate-50";
                      if (retestChosen !== undefined) {
                        if (oi === m.correctIndex) {
                          cls = "border-emerald-500 bg-emerald-50 font-semibold text-emerald-900";
                        } else if (picked) {
                          cls = "border-rose-400 bg-rose-50 text-rose-900";
                        }
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          disabled={retestChosen !== undefined}
                          onClick={() =>
                            setRetestChoiceMap((prev) => ({ ...prev, [m.id]: oi }))
                          }
                          className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${cls}`}
                        >
                          <span className="font-bold">{String.fromCharCode(65 + oi)}.</span>
                          <span>
                            <MathText text={opt} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {!isRevealed ? (
                  <div className="mt-3 rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 p-4 text-center">
                    <p className="text-xs font-medium text-indigo-900">
                      {hasRetest
                        ? "👆 先點選上方選項重測一次，或直接揭曉解答"
                        : "先在心裡回想解題關鍵與正確答案，再點下方揭曉！"}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedMap((prev) => ({ ...prev, [m.id]: true }))
                      }
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      揭曉答案與解析
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-900">
                        <strong>當時錯答：</strong>
                        <MathText text={m.userWrongAnswer} />
                      </div>
                      <div className="rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                        <strong>正確答案：</strong>
                        <MathText text={m.correctAnswer} />
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                      <strong>解析與反思：</strong>
                      <MathText text={m.explanation} />
                    </div>
                  </>
                )}

                {!m.resolved && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <span className="text-[11px] text-slate-500">
                      下次建議複習日：{new Date(m.nextReviewAt).toLocaleDateString("zh-TW")}
                    </span>

                    {reviewedRecently ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                          ✅ 今日已複習，下次：{new Date(m.nextReviewAt).toLocaleDateString("zh-TW")}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setAllowEarlyReviewMap((prev) => ({ ...prev, [m.id]: true }))
                          }
                          className="text-xs font-medium text-slate-500 underline hover:text-slate-800"
                        >
                          提前複習
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            reviewMistake(m.id, false);
                            setRevealedMap((prev) => ({ ...prev, [m.id]: false }));
                            setRetestChoiceMap((prev) => {
                              const next = { ...prev };
                              delete next[m.id];
                              return next;
                            });
                          }}
                          className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                            retestChosen !== undefined && !retestCorrect
                              ? "border-amber-500 bg-amber-500 text-white"
                              : "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                          }`}
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          還不太熟（明天再考）
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            reviewMistake(m.id, true);
                            setRevealedMap((prev) => ({ ...prev, [m.id]: false }));
                            setRetestChoiceMap((prev) => {
                              const next = { ...prev };
                              delete next[m.id];
                              return next;
                            });
                          }}
                          className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white ${
                            retestCorrect
                              ? "bg-emerald-600 ring-2 ring-emerald-300 hover:bg-emerald-700"
                              : "bg-emerald-600 hover:bg-emerald-700"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          徹底搞懂（推進下階段）
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Native <dialog> Modal for Paper Mistake */}
      <dialog
        ref={dialogRef}
        aria-labelledby="add-mistake-title"
        onClose={() => setModalOpen(false)}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutside(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutside(e)) {
            dialogRef.current?.close();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto w-[min(92vw,34rem)] rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 id="add-mistake-title" className="text-lg font-bold">
            新增紙本考卷／評量錯題
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="關閉新增錯題視窗"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleCreateMistake} className="space-y-4 px-6 py-5">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">科目</span>
            <select
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value as SubjectId)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">題目摘要（必填）</span>
            <textarea
              required
              rows={3}
              value={newStem}
              onChange={(e) => setNewStem(e.target.value)}
              placeholder="輸入題幹重點或考卷題號說明…"
              className="w-full rounded-lg border border-slate-300 p-2.5 text-sm"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-slate-700">當時錯答</span>
              <input
                type="text"
                value={newWrong}
                onChange={(e) => setNewWrong(e.target.value)}
                placeholder="例如：選 (B) 忘記平方"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-slate-700">正確答案</span>
              <input
                type="text"
                value={newCorrect}
                onChange={(e) => setNewCorrect(e.target.value)}
                placeholder="例如：(A) 75"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
          </div>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">訂正筆記與觀念提醒</span>
            <textarea
              rows={2}
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="寫下為什麼錯、下次看到哪個關鍵字要注意…"
              className="w-full rounded-lg border border-slate-300 p-2.5 text-sm"
            />
          </label>

          <div>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
              <ImagePlus className="h-4 w-4 text-blue-600" aria-hidden="true" />
              拍照／上傳紙本題目圖片（選填）
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImagePick}
                className="sr-only"
              />
            </label>
            {imageError && (
              <p className="mt-1.5 text-xs font-medium text-rose-700" role="alert">
                {imageError}
              </p>
            )}
            {newImage && (
              <div className="mt-2 space-y-1">
                <button
                  type="button"
                  onClick={() => setNewImage("")}
                  className="text-xs font-medium text-rose-600 hover:underline"
                >
                  移除圖片
                </button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={newImage}
                  alt="預覽錯題照片"
                  className="max-h-36 rounded-lg border border-slate-200 object-contain"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
            >
              取消
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              加入錯題本
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
