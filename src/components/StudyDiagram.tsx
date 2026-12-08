"use client";

import React from "react";
import { Eye } from "lucide-react";
import { renderSocialDiagram } from "./StudyDiagramGeoHist";
import { renderStemOrLangDiagram } from "./StudyDiagramStemLang";
import { renderExtraDiagram } from "./StudyDiagramExtra";
import type { SubjectId } from "@/types/edu";

interface StudyDiagramProps {
  nodeId: string;
  subjectId: SubjectId;
}

export function StudyDiagram({ nodeId, subjectId }: StudyDiagramProps) {
  const socialDiagram = subjectId === "social" ? renderSocialDiagram(nodeId) : null;
  const diagram = socialDiagram ?? renderStemOrLangDiagram(nodeId) ?? renderExtraDiagram(nodeId);

  if (!diagram) return null;

  return (
    <figure className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800">
        <Eye className="h-4 w-4 text-blue-600" aria-hidden="true" />
        <span>視覺學習圖解｜{diagram.title}</span>
      </div>
      <div className="p-3">{diagram.svg}</div>
      <figcaption className="border-t border-slate-100 bg-slate-50/70 px-3.5 py-2 text-[11px] leading-relaxed text-slate-600">
        💡 圖解重點：{diagram.caption}
      </figcaption>
    </figure>
  );
}
