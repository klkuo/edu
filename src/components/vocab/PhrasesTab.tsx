"use client";

import React from "react";
import { Volume2 } from "lucide-react";
import { CAP_CONFUSABLE_GROUPS, CAP_MUST_KNOW_PHRASES } from "@/data/vocab-phrases";

interface PhrasesTabProps {
  speak: (text: string, rate?: number) => void;
}

export function PhrasesTab({ speak }: PhrasesTabProps) {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-base font-bold text-slate-900">
          🔥 會考 16 大必考片語（附真人語音例句與陷阱提醒）
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          {CAP_MUST_KNOW_PHRASES.map((item) => (
            <div key={item.phrase} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-extrabold text-blue-700">{item.phrase}</div>
                  <div className="text-xs font-semibold text-slate-700">{item.zh}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speak(item.exampleEn, 0.88)}
                  aria-label={`朗讀 ${item.phrase} 例句`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  朗讀
                </button>
              </div>
              <p className="mt-2 text-xs font-medium text-slate-900">{item.exampleEn}</p>
              <p className="mt-0.5 text-xs text-slate-500">{item.exampleZh}</p>
              <div className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-medium text-amber-900">
                ⚠️ {item.examTip}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-base font-bold text-slate-900">
          ⚖️ 會考 10 大易混淆字組對照表
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {CAP_CONFUSABLE_GROUPS.map((grp) => (
            <div key={grp.title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900">{grp.title}</h3>
              <ul className="mt-2.5 space-y-2 text-xs">
                {grp.items.map((it) => (
                  <li key={it.word} className="rounded-lg bg-slate-50 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-indigo-700">{it.word}</span>
                      <button
                        type="button"
                        onClick={() => speak(it.example, 0.88)}
                        className="text-[11px] font-semibold text-blue-600 hover:underline"
                      >
                        🔊 聽例句
                      </button>
                    </div>
                    <div className="mt-0.5 text-slate-700">{it.usage}</div>
                    <div className="mt-0.5 italic text-slate-500">{it.example}</div>
                  </li>
                ))}
              </ul>
              <div className="mt-2.5 rounded-lg bg-rose-50 px-3 py-2 text-[11px] font-semibold text-rose-800">
                🎯 秒殺口訣：{grp.trap}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
