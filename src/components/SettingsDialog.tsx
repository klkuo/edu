"use client";

import React, { useEffect, useRef, useState } from "react";
import { Download, KeyRound, Settings, Upload, X } from "lucide-react";
import { EXAM_DISTRICTS } from "@/data/subjects";
import { getLocalDateKey } from "@/lib/date";
import { useEdu } from "@/lib/storage";
import type { ExamDistrictId } from "@/types/edu";

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsDialog({ open, onClose }: SettingsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="settings-dialog-title"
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
        <div className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-blue-600" aria-hidden="true" />
          <h2 id="settings-dialog-title" className="text-lg font-bold">
            個人學習設定與封閉測試備份
          </h2>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="關閉設定視窗"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {open && <SettingsForm onClose={() => dialogRef.current?.close()} />}
    </dialog>
  );
}

function SettingsForm({ onClose }: { onClose: () => void }) {
  const {
    profile,
    updateProfile,
    exportBackupJson,
    importBackupJson,
    storageBytes,
    storageWarning,
  } = useEdu();
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [displayName, setDisplayName] = useState(profile.displayName);
  const [grade, setGrade] = useState(profile.grade);
  const [district, setDistrict] = useState<ExamDistrictId>(profile.district);
  const [targetSchool, setTargetSchool] = useState(profile.targetSchool);
  const [capExamDate, setCapExamDate] = useState(profile.capExamDate);
  const [geminiApiKey, setGeminiApiKey] = useState(profile.geminiApiKey);
  const [statusMsg, setStatusMsg] = useState<{ text: string; ok: boolean } | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      displayName: displayName.trim() || "會考戰士",
      grade,
      district,
      targetSchool: targetSchool.trim() || "理想第一志願",
      capExamDate: capExamDate || "2027-05-15",
      geminiApiKey: geminiApiKey.trim(),
    });
    setStatusMsg({ text: "設定已儲存！", ok: true });
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setStatusMsg(null);
      onClose();
    }, 400);
  };

  const handleExport = () => {
    const blob = new Blob([exportBackupJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `cap-mastery-backup-${getLocalDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ text: "已下載學習紀錄備份檔（不含 API Key）", ok: true });
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importBackupJson(String(reader.result ?? ""));
      setStatusMsg({ text: result.message, ok: result.ok });
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const storageKb = Math.round(storageBytes / 1024);
  const maxKb = 5120;
  const usagePct = Math.min(100, Math.round((storageKb / maxKb) * 100));

  return (
    <form onSubmit={handleSave} className="space-y-4 px-6 py-5">
        <div className="rounded-xl bg-blue-50 px-3.5 py-2.5 text-xs text-blue-800">
          目前為<strong>封閉測試全開放版（Beta Full）</strong>：六科國七～國九知識圖譜、AI 教練、英聽與寫作批改皆無限制開放。
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">暱稱</span>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">目前年級</span>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value as "7" | "8" | "9")}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="7">國七（打底紮根）</option>
              <option value="8">國八（觀念串聯）</option>
              <option value="9">國九（會考衝刺）</option>
            </select>
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">所屬就學區</span>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value as ExamDistrictId)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              {EXAM_DISTRICTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">會考日期</span>
            <input
              type="date"
              value={capExamDate}
              onChange={(e) => setCapExamDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </label>
        </div>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-700">目標高中</span>
          <input
            type="text"
            value={targetSchool}
            onChange={(e) => setTargetSchool(e.target.value)}
            placeholder="例如：成功高中 / 台中一中 / 高雄女中"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-1 flex items-center gap-1.5 font-medium text-slate-700">
            <KeyRound className="h-4 w-4 text-amber-600" aria-hidden="true" />
            Gemini API Key（選填，僅存於本機瀏覽器）
          </span>
          <input
            type="password"
            value={geminiApiKey}
            onChange={(e) => setGeminiApiKey(e.target.value)}
            placeholder="留空也能使用內建智慧引導模式；填入即可啟用即時 AI 批改與對話"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2.5">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">本機儲存空間用量</span>
              <span className={`font-bold ${usagePct >= 80 ? "text-rose-700" : "text-slate-600"}`}>
                {storageKb.toLocaleString()} / {maxKb.toLocaleString()} KB（{usagePct}%）
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all ${
                  usagePct >= 80 ? "bg-rose-600" : usagePct >= 55 ? "bg-amber-500" : "bg-blue-600"
                }`}
                style={{ width: `${Math.max(2, usagePct)}%` }}
              />
            </div>
            {storageWarning && (
              <p className="mt-1.5 text-[11px] font-semibold text-rose-700" role="alert">
                {storageWarning}
              </p>
            )}
          </div>

          <div className="text-xs font-semibold text-slate-700">跨裝置學習紀錄備份（JSON）</div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              匯出學習紀錄
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              匯入備份檔
              <input type="file" accept="application/json" onChange={handleImport} className="sr-only" />
            </label>
          </div>
        </div>

        {statusMsg && (
          <p
            className={`text-xs font-medium ${statusMsg.ok ? "text-emerald-700" : "text-rose-700"}`}
            role="status"
          >
            {statusMsg.text}
          </p>
        )}

        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            取消
          </button>
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            儲存設定
          </button>
        </div>
      </form>
  );
}
