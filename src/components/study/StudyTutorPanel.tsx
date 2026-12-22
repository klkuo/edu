"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, MessageSquare, Send, X } from "lucide-react";
import { MathText } from "@/components/MathText";
import { askSocraticTutor, evaluateFeynmanExplanation } from "@/lib/ai";
import type { KnowledgeNode } from "@/types/edu";

interface StudyTutorPanelProps {
  node: KnowledgeNode;
  activeTab: "quiz" | "tutor" | "feynman";
  geminiApiKey: string;
  onFeynmanPassed: () => void;
}

export function StudyTutorPanel({
  node,
  activeTab,
  geminiApiKey,
  onFeynmanPassed,
}: StudyTutorPanelProps) {
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [tutorWarning, setTutorWarning] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "ai"; text: string }>>([
    {
      role: "ai",
      text: `嗨！我是「${node.title}」的蘇格拉底 AI 家教。\n哪一步觀念覺得卡卡的？直接打字問我，我會用引導式提問帶你自己想通！`,
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab === "tutor") {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [chatHistory, chatLoading, activeTab]);

  const [feynmanText, setFeynmanText] = useState("");
  const [feynmanLoading, setFeynmanLoading] = useState(false);
  const [feynmanWarning, setFeynmanWarning] = useState<string | null>(null);
  const [feynmanResult, setFeynmanResult] = useState<{ passed: boolean; feedback: string } | null>(null);

  const handleAskTutor = async (e: React.FormEvent) => {
    e.preventDefault();
    const question = chatInput.trim();
    if (!question || chatLoading) return;
    const priorHistory = chatHistory;
    setChatHistory((prev) => [...prev, { role: "user", text: question }]);
    setChatInput("");
    setChatLoading(true);
    setTutorWarning(null);
    const { text, fallbackWarning } = await askSocraticTutor(node, question, geminiApiKey, priorHistory);
    setChatHistory((prev) => [...prev, { role: "ai", text }]);
    if (fallbackWarning) setTutorWarning(fallbackWarning);
    setChatLoading(false);
  };

  const handleFeynmanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feynmanText.trim() || feynmanLoading) return;
    setFeynmanLoading(true);
    setFeynmanWarning(null);
    const res = await evaluateFeynmanExplanation(node, feynmanText.trim(), geminiApiKey);
    setFeynmanResult({ passed: res.passed, feedback: res.feedback });
    if (res.fallbackWarning) setFeynmanWarning(res.fallbackWarning);
    if (res.passed) {
      onFeynmanPassed();
    }
    setFeynmanLoading(false);
  };

  return (
    <>
      {/* Tab 2: Socratic Tutor */}
      <div role="tabpanel" aria-labelledby="tab-tutor" hidden={activeTab !== "tutor"}>
        <div className="flex h-[28rem] flex-col">
          {tutorWarning && (
            <div
              role="alert"
              className="mb-2.5 flex items-start justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900"
            >
              <span className="flex items-start gap-1.5">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                <span>{tutorWarning}</span>
              </span>
              <button
                type="button"
                onClick={() => setTutorWarning(null)}
                aria-label="關閉警告"
                className="rounded p-0.5 hover:bg-amber-100"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="flex-1 space-y-3 overflow-y-auto rounded-xl bg-slate-50 p-4">
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "border border-slate-200 bg-white text-slate-800"
                  }`}
                >
                  <MathText text={msg.text} />
                </div>
              </div>
            ))}
            {chatLoading && <div className="text-xs text-slate-500">AI 家教正在思考引導問題…</div>}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleAskTutor} className="mt-3 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="輸入不懂的觀念，例如：為什麼不能直接兩邊同除以 x？"
              aria-label="向 AI 家教提問"
              className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={chatLoading || !chatInput.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              提問
            </button>
          </form>
        </div>
      </div>

      {/* Tab 3: Feynman Check */}
      <div role="tabpanel" aria-labelledby="tab-feynman" hidden={activeTab !== "feynman"}>
        <div className="space-y-4">
          {feynmanWarning && (
            <div
              role="alert"
              className="flex items-start justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900"
            >
              <span className="flex items-start gap-1.5">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                <span>{feynmanWarning}</span>
              </span>
              <button
                type="button"
                onClick={() => setFeynmanWarning(null)}
                aria-label="關閉警告"
                className="rounded p-0.5 hover:bg-amber-100"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="rounded-xl bg-violet-50 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-violet-800">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              費曼檢核任務（真正懂了才講得出來！）
            </div>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-violet-950">
              <MathText text={node.feynmanPrompt} />
            </p>
          </div>

          <form onSubmit={handleFeynmanSubmit} className="space-y-3">
            <textarea
              rows={5}
              value={feynmanText}
              onChange={(e) => setFeynmanText(e.target.value)}
              placeholder="想像你在教一位剛升國七的學弟妹，用自己的白話寫下解釋…"
              aria-label="輸入費曼白話解釋"
              className="w-full rounded-xl border border-slate-300 p-3.5 text-sm leading-relaxed"
            />
            <button
              type="submit"
              disabled={feynmanLoading || feynmanText.trim().length < 5}
              className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
            >
              {feynmanLoading ? "AI 檢核中…" : "送出給 AI 檢核"}
            </button>
          </form>

          {feynmanResult && (
            <div
              className={`rounded-xl border p-4 text-sm leading-relaxed ${
                feynmanResult.passed
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                  : "border-amber-300 bg-amber-50 text-amber-900"
              }`}
            >
              <div className="font-bold">
                {feynmanResult.passed ? "🎉 費曼檢核通過！" : "💪 差一點點，再補強看看！"}
              </div>
              <p className="mt-1">
                <MathText text={feynmanResult.feedback} />
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
