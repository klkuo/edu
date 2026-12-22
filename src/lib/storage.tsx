"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { isSafeAssetPath, isSafeImageDataUrl } from "./imageUpload";
import type {
  ExamAttempt,
  MistakeRecord,
  NodeMastery,
  UserProfile,
  WritingSubmission,
} from "@/types/edu";

const STORAGE_KEY = "tw_cap_mastery_v1";
const MAX_DAILY_CHECK_DAYS = 14;

const DEFAULT_PROFILE: UserProfile = {
  displayName: "會考戰士",
  grade: "9",
  district: "jibei",
  targetSchool: "成功高中 / 中山女高",
  capExamDate: "2027-05-15",
  geminiApiKey: "",
  planTier: "beta_full",
};

interface PersistedState {
  profile: UserProfile;
  masteryMap: Record<string, NodeMastery>;
  mistakes: MistakeRecord[];
  examAttempts: ExamAttempt[];
  writingSubmissions: WritingSubmission[];
  masteredVocabIds: string[];
  dailyChecks: Record<string, Record<string, boolean>>;
}

const DEFAULT_STATE: PersistedState = {
  profile: DEFAULT_PROFILE,
  masteryMap: {},
  mistakes: [],
  examAttempts: [],
  writingSubmissions: [],
  masteredVocabIds: [],
  dailyChecks: {},
};

const SRS_DAYS = [1, 3, 7, 14, 30];

function sanitizeMistakes(raw: unknown): MistakeRecord[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((m): m is Record<string, unknown> => Boolean(m) && typeof m === "object" && !Array.isArray(m))
    .filter((m) => typeof m.id === "string" && typeof m.stem === "string" && typeof m.subjectId === "string")
    .map((m) => {
      const rec = m as unknown as MistakeRecord;
      return {
        ...rec,
        imageDataUrl: isSafeImageDataUrl(rec.imageDataUrl) ? rec.imageDataUrl : undefined,
        imageUrl: isSafeAssetPath(rec.imageUrl) ? rec.imageUrl : undefined,
        passageImageUrl: isSafeAssetPath(rec.passageImageUrl) ? rec.passageImageUrl : undefined,
        passage: typeof rec.passage === "string" ? rec.passage : undefined,
        correctIndex:
          typeof rec.correctIndex === "number" && rec.correctIndex >= 0 && rec.correctIndex <= 3
            ? rec.correctIndex
            : undefined,
        lastReviewedAt: typeof rec.lastReviewedAt === "string" ? rec.lastReviewedAt : undefined,
      };
    });
}

function sanitizeDailyChecks(raw: unknown): Record<string, Record<string, boolean>> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const entries = Object.entries(raw as Record<string, unknown>)
    .filter(([k, v]) => /^\d{4}-\d{2}-\d{2}$/.test(k) && v && typeof v === "object" && !Array.isArray(v))
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, MAX_DAILY_CHECK_DAYS);
  const clean: Record<string, Record<string, boolean>> = {};
  for (const [dateKey, dayObj] of entries) {
    const dayClean: Record<string, boolean> = {};
    for (const [tk, tv] of Object.entries(dayObj as Record<string, unknown>)) {
      if (typeof tv === "boolean") dayClean[tk] = tv;
    }
    clean[dateKey] = dayClean;
  }
  return clean;
}

function pruneDailyChecks(map: Record<string, Record<string, boolean>>): Record<string, Record<string, boolean>> {
  const keys = Object.keys(map).sort((a, b) => b.localeCompare(a)).slice(0, MAX_DAILY_CHECK_DAYS);
  const next: Record<string, Record<string, boolean>> = {};
  for (const k of keys) next[k] = map[k];
  return next;
}

function sanitizeMasteryMap(raw: unknown): Record<string, NodeMastery> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const clean: Record<string, NodeMastery> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const m = v as Partial<NodeMastery>;
      if (typeof m.nodeId === "string" && typeof m.score === "number") {
        clean[k] = {
          nodeId: m.nodeId,
          score: Math.max(0, Math.min(100, m.score)),
          feynmanPassed: Boolean(m.feynmanPassed),
          reviewCount: typeof m.reviewCount === "number" ? m.reviewCount : 0,
          lastStudiedAt: typeof m.lastStudiedAt === "string" ? m.lastStudiedAt : new Date().toISOString(),
          nextReviewAt: typeof m.nextReviewAt === "string" ? m.nextReviewAt : new Date().toISOString(),
        };
      }
    }
  }
  return clean;
}

interface EduContextValue extends PersistedState {
  hydrated: boolean;
  storageBytes: number;
  storageWarning: string | null;
  dismissStorageWarning: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  recordNodeProgress: (nodeId: string, deltaScore: number, feynmanPassed?: boolean) => void;
  addMistake: (record: Omit<MistakeRecord, "id" | "srsStage" | "nextReviewAt" | "resolved" | "createdAt">) => void;
  reviewMistake: (id: string, remembered: boolean) => void;
  deleteMistake: (id: string) => void;
  addExamAttempt: (attempt: Omit<ExamAttempt, "id" | "createdAt">) => void;
  addWritingSubmission: (sub: Omit<WritingSubmission, "id" | "createdAt">) => void;
  toggleVocabMastered: (vocabId: string, forceValue?: boolean) => void;
  toggleDailyCheck: (dateKey: string, taskId: string) => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => { ok: boolean; message: string };
}

const EduContext = createContext<EduContextValue | null>(null);

export function EduProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [storageBytes, setStorageBytes] = useState(0);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        const migratedDaily: Record<string, Record<string, boolean>> = {};
        // Migrate legacy cap_daily_checks_YYYY-MM-DD keys once
        for (let i = 0; i < window.localStorage.length; i++) {
          const k = window.localStorage.key(i);
          if (k && k.startsWith("cap_daily_checks_")) {
            const dateKey = k.slice("cap_daily_checks_".length);
            if (/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) {
              try {
                const rawDay = JSON.parse(window.localStorage.getItem(k) || "{}");
                if (rawDay && typeof rawDay === "object" && !Array.isArray(rawDay)) {
                  migratedDaily[dateKey] = rawDay;
                }
              } catch {
                // ignore bad legacy key
              }
            }
          }
        }

        if (saved) {
          const parsed = JSON.parse(saved) as Partial<PersistedState>;
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
            const dailyChecks = sanitizeDailyChecks({
              ...migratedDaily,
              ...(parsed.dailyChecks && typeof parsed.dailyChecks === "object" ? parsed.dailyChecks : {}),
            });
            setState({
              profile: {
                ...DEFAULT_PROFILE,
                ...(parsed.profile && typeof parsed.profile === "object" && !Array.isArray(parsed.profile)
                  ? parsed.profile
                  : {}),
              },
              masteryMap: sanitizeMasteryMap(parsed.masteryMap),
              mistakes: sanitizeMistakes(parsed.mistakes),
              examAttempts: Array.isArray(parsed.examAttempts)
                ? parsed.examAttempts.filter((a) => a && typeof a === "object" && typeof a.id === "string")
                : [],
              writingSubmissions: Array.isArray(parsed.writingSubmissions)
                ? parsed.writingSubmissions.filter((w) => w && typeof w === "object" && typeof w.id === "string")
                : [],
              masteredVocabIds: Array.isArray(parsed.masteredVocabIds)
                ? parsed.masteredVocabIds.filter((id): id is string => typeof id === "string")
                : [],
              dailyChecks,
            });
          }
        } else if (Object.keys(migratedDaily).length > 0) {
          setState((prev) => ({
            ...prev,
            dailyChecks: sanitizeDailyChecks(migratedDaily),
          }));
        }
      } catch {
        // ignore corrupted local storage
      } finally {
        if (active) setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    queueMicrotask(() => {
      try {
        const serialized = JSON.stringify(state);
        setStorageBytes(serialized.length * 2); // UTF-16 byte estimate in localStorage
        window.localStorage.setItem(STORAGE_KEY, serialized);
        setStorageWarning(null);
      } catch {
        setStorageWarning(
          "本機瀏覽器儲存空間已滿（可能因上傳多張錯題照片），最新變更未能儲存！請立即前往右上角「設定」匯出 JSON 備份，並刪除部分舊照片錯題以釋放空間。"
        );
      }
    });
  }, [state, hydrated]);

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const recordNodeProgress = (nodeId: string, deltaScore: number, feynmanPassed?: boolean) => {
    setState((prev) => {
      const cur = prev.masteryMap[nodeId];
      const nextScore = Math.max(0, Math.min(100, (cur?.score ?? 20) + deltaScore));
      const now = new Date();
      const reviewDays = nextScore >= 85 ? 7 : nextScore >= 60 ? 3 : 1;
      const updated: NodeMastery = {
        nodeId,
        score: nextScore,
        feynmanPassed: feynmanPassed ?? cur?.feynmanPassed ?? false,
        reviewCount: (cur?.reviewCount ?? 0) + 1,
        lastStudiedAt: now.toISOString(),
        nextReviewAt: new Date(now.getTime() + reviewDays * 86400000).toISOString(),
      };
      return {
        ...prev,
        masteryMap: {
          ...prev.masteryMap,
          [nodeId]: updated,
        },
      };
    });
  };

  const addMistake: EduContextValue["addMistake"] = (record) => {
    setState((prev) => {
      if (record.questionId && prev.mistakes.some((m) => m.questionId === record.questionId && !m.resolved)) {
        return prev;
      }
      const now = new Date();
      const item: MistakeRecord = {
        ...record,
        id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        srsStage: 0,
        nextReviewAt: new Date(now.getTime() + SRS_DAYS[0] * 86400000).toISOString(),
        resolved: false,
        createdAt: now.toISOString(),
      };
      return { ...prev, mistakes: [item, ...prev.mistakes] };
    });
  };

  const reviewMistake = (id: string, remembered: boolean) => {
    const now = new Date();
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.map((m) => {
        if (m.id !== id) return m;
        const nextStage = remembered ? Math.min(4, m.srsStage + 1) : 0;
        const days = SRS_DAYS[nextStage];
        return {
          ...m,
          srsStage: nextStage,
          resolved: nextStage >= 4,
          lastReviewedAt: now.toISOString(),
          nextReviewAt: new Date(now.getTime() + days * 86400000).toISOString(),
        };
      }),
    }));
  };

  const deleteMistake = (id: string) => {
    setState((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => m.id !== id),
    }));
  };

  const addExamAttempt: EduContextValue["addExamAttempt"] = (attempt) => {
    setState((prev) => ({
      ...prev,
      examAttempts: [
        {
          ...attempt,
          id: `ex-${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
        ...prev.examAttempts,
      ].slice(0, 30),
    }));
  };

  const addWritingSubmission: EduContextValue["addWritingSubmission"] = (sub) => {
    setState((prev) => ({
      ...prev,
      writingSubmissions: [
        {
          ...sub,
          id: `wr-${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
        ...prev.writingSubmissions,
      ].slice(0, 20),
    }));
  };

  const toggleVocabMastered = (vocabId: string, forceValue?: boolean) => {
    setState((prev) => {
      const exists = prev.masteredVocabIds.includes(vocabId);
      const shouldMaster = forceValue !== undefined ? forceValue : !exists;
      if (shouldMaster && !exists) {
        return { ...prev, masteredVocabIds: [...prev.masteredVocabIds, vocabId] };
      }
      if (!shouldMaster && exists) {
        return {
          ...prev,
          masteredVocabIds: prev.masteredVocabIds.filter((id) => id !== vocabId),
        };
      }
      return prev;
    });
  };

  const toggleDailyCheck = (dateKey: string, taskId: string) => {
    setState((prev) => {
      const day = prev.dailyChecks[dateKey] ?? {};
      const next = {
        ...prev.dailyChecks,
        [dateKey]: { ...day, [taskId]: !day[taskId] },
      };
      return { ...prev, dailyChecks: pruneDailyChecks(next) };
    });
  };

  const exportBackupJson = () => {
    const safeCopy = { ...state, profile: { ...state.profile, geminiApiKey: "" } };
    return JSON.stringify(safeCopy, null, 2);
  };

  const importBackupJson = (raw: string) => {
    try {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ok: false, message: "JSON 格式不正確" };
      }
      const hasKnownKey =
        "profile" in parsed ||
        "masteryMap" in parsed ||
        "mistakes" in parsed ||
        "examAttempts" in parsed ||
        "writingSubmissions" in parsed ||
        "masteredVocabIds" in parsed ||
        "dailyChecks" in parsed;
      if (!hasKnownKey) {
        return { ok: false, message: "檔案缺少學習紀錄欄位，請確認是本系統匯出的備份檔" };
      }
      setState((prev) => ({
        profile: {
          ...prev.profile,
          ...(parsed.profile && typeof parsed.profile === "object" && !Array.isArray(parsed.profile)
            ? parsed.profile
            : {}),
          geminiApiKey: prev.profile.geminiApiKey,
        },
        masteryMap:
          "masteryMap" in parsed ? sanitizeMasteryMap(parsed.masteryMap) : prev.masteryMap,
        mistakes: Array.isArray(parsed.mistakes) ? sanitizeMistakes(parsed.mistakes) : prev.mistakes,
        examAttempts: Array.isArray(parsed.examAttempts)
          ? parsed.examAttempts.filter((a) => a && typeof a === "object" && typeof a.id === "string")
          : prev.examAttempts,
        writingSubmissions: Array.isArray(parsed.writingSubmissions)
          ? parsed.writingSubmissions.filter((w) => w && typeof w === "object" && typeof w.id === "string")
          : prev.writingSubmissions,
        masteredVocabIds: Array.isArray(parsed.masteredVocabIds)
          ? parsed.masteredVocabIds.filter((id): id is string => typeof id === "string")
          : prev.masteredVocabIds,
        dailyChecks:
          "dailyChecks" in parsed
            ? sanitizeDailyChecks({ ...prev.dailyChecks, ...(parsed.dailyChecks as Record<string, unknown>) })
            : prev.dailyChecks,
      }));
      return { ok: true, message: "學習紀錄已成功匯入！" };
    } catch {
      return { ok: false, message: "無法解析檔案，請確認是本系統匯出的 JSON 備份檔" };
    }
  };

  return (
    <EduContext.Provider
      value={{
        ...state,
        hydrated,
        storageBytes,
        storageWarning,
        dismissStorageWarning: () => setStorageWarning(null),
        updateProfile,
        recordNodeProgress,
        addMistake,
        reviewMistake,
        deleteMistake,
        addExamAttempt,
        addWritingSubmission,
        toggleVocabMastered,
        toggleDailyCheck,
        exportBackupJson,
        importBackupJson,
      }}
    >
      {children}
    </EduContext.Provider>
  );
}

export function useEdu() {
  const ctx = useContext(EduContext);
  if (!ctx) throw new Error("useEdu must be used inside EduProvider");
  return ctx;
}
