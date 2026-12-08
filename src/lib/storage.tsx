"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type {
  ExamAttempt,
  MistakeRecord,
  NodeMastery,
  UserProfile,
  WritingSubmission,
} from "@/types/edu";

const STORAGE_KEY = "tw_cap_mastery_v1";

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
}

const DEFAULT_STATE: PersistedState = {
  profile: DEFAULT_PROFILE,
  masteryMap: {
    "math-7a-1": {
      nodeId: "math-7a-1",
      score: 75,
      feynmanPassed: false,
      reviewCount: 2,
      lastStudiedAt: new Date().toISOString(),
      nextReviewAt: new Date(Date.now() + 3 * 86400000).toISOString(),
    },
    "sci-8a-1": {
      nodeId: "sci-8a-1",
      score: 60,
      feynmanPassed: false,
      reviewCount: 1,
      lastStudiedAt: new Date().toISOString(),
      nextReviewAt: new Date(Date.now() + 86400000).toISOString(),
    },
  },
  mistakes: [],
  examAttempts: [],
  writingSubmissions: [],
  masteredVocabIds: [],
};

const SRS_DAYS = [1, 3, 7, 14, 30];

interface EduContextValue extends PersistedState {
  hydrated: boolean;
  updateProfile: (patch: Partial<UserProfile>) => void;
  recordNodeProgress: (nodeId: string, deltaScore: number, feynmanPassed?: boolean) => void;
  addMistake: (record: Omit<MistakeRecord, "id" | "srsStage" | "nextReviewAt" | "resolved" | "createdAt">) => void;
  reviewMistake: (id: string, remembered: boolean) => void;
  deleteMistake: (id: string) => void;
  addExamAttempt: (attempt: Omit<ExamAttempt, "id" | "createdAt">) => void;
  addWritingSubmission: (sub: Omit<WritingSubmission, "id" | "createdAt">) => void;
  toggleVocabMastered: (vocabId: string, forceValue?: boolean) => void;
  exportBackupJson: () => string;
  importBackupJson: (raw: string) => { ok: boolean; message: string };
}

const EduContext = createContext<EduContextValue | null>(null);

export function EduProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PersistedState>;
        setState({
          profile: { ...DEFAULT_PROFILE, ...(parsed.profile ?? {}) },
          masteryMap: parsed.masteryMap ?? DEFAULT_STATE.masteryMap,
          mistakes: parsed.mistakes ?? [],
          examAttempts: parsed.examAttempts ?? [],
          writingSubmissions: parsed.writingSubmissions ?? [],
          masteredVocabIds: parsed.masteredVocabIds ?? [],
        });
      }
    } catch {
      // ignore corrupted local storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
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
          nextReviewAt: new Date(Date.now() + days * 86400000).toISOString(),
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

  const exportBackupJson = () => {
    const safeCopy = { ...state, profile: { ...state.profile, geminiApiKey: "" } };
    return JSON.stringify(safeCopy, null, 2);
  };

  const importBackupJson = (raw: string) => {
    try {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (!parsed || typeof parsed !== "object") {
        return { ok: false, message: "JSON 格式不正確" };
      }
      setState((prev) => ({
        profile: {
          ...prev.profile,
          ...(parsed.profile ?? {}),
          geminiApiKey: prev.profile.geminiApiKey,
        },
        masteryMap: parsed.masteryMap ?? prev.masteryMap,
        mistakes: parsed.mistakes ?? prev.mistakes,
        examAttempts: parsed.examAttempts ?? prev.examAttempts,
        writingSubmissions: parsed.writingSubmissions ?? prev.writingSubmissions,
        masteredVocabIds: parsed.masteredVocabIds ?? prev.masteredVocabIds,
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
        updateProfile,
        recordNodeProgress,
        addMistake,
        reviewMistake,
        deleteMistake,
        addExamAttempt,
        addWritingSubmission,
        toggleVocabMastered,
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
