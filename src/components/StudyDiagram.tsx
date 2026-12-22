"use client";

import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import type { SubjectId } from "@/types/edu";
import type { DiagramSpec } from "./diagrams/types";

type DiagramRenderer = (nodeId: string) => DiagramSpec | null;

const diagramCache: Partial<Record<SubjectId, DiagramRenderer>> = {};

async function loadDiagramRenderer(subjectId: SubjectId): Promise<DiagramRenderer> {
  const cached = diagramCache[subjectId];
  if (cached) return cached;

  let mod: { renderDiagram: DiagramRenderer };
  switch (subjectId) {
    case "social":
      mod = await import("./diagrams/social");
      break;
    case "math":
      mod = await import("./diagrams/math");
      break;
    case "science":
      mod = await import("./diagrams/science");
      break;
    case "chinese":
      mod = await import("./diagrams/chinese");
      break;
    case "english":
      mod = await import("./diagrams/english");
      break;
    case "writing":
      mod = await import("./diagrams/writing");
      break;
  }

  diagramCache[subjectId] = mod.renderDiagram;
  return mod.renderDiagram;
}

interface StudyDiagramProps {
  nodeId: string;
  subjectId: SubjectId;
}

export function StudyDiagram({ nodeId, subjectId }: StudyDiagramProps) {
  const [, setLoadedTick] = useState(0);
  const renderer = diagramCache[subjectId];

  useEffect(() => {
    if (diagramCache[subjectId]) return;
    let cancelled = false;
    loadDiagramRenderer(subjectId)
      .then(() => {
        if (!cancelled) setLoadedTick((tick) => tick + 1);
      })
      .catch(() => {
        // Ignore chunk load errors so the study page remains usable
      });
    return () => {
      cancelled = true;
    };
  }, [subjectId]);

  const diagram = renderer ? renderer(nodeId) : null;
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
