"use client";

import React, { useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { SUBJECTS } from "@/data/subjects";
import { compressImageFile } from "@/lib/imageUpload";
import type { SubjectId } from "@/types/edu";

interface AddMistakeDialogProps {
  open: boolean;
  onClose: () => void;
  onCreate: (payload: {
    subjectId: SubjectId;
    stem: string;
    userWrongAnswer: string;
    correctAnswer: string;
    explanation: string;
    reflectionNote: string;
    imageDataUrl?: string;
  }) => void;
}

export function AddMistakeDialog({ open, onClose, onCreate }: AddMistakeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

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
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStem.trim()) return;
    onCreate({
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
    setImageError("");
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="add-mistake-title"
      onClose={onClose}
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

      <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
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
  );
}
