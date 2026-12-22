import type { SubjectId } from "@/types/edu";
import type { StudyEnrichment } from "./enrichment/types";

export type { StudyEnrichment };

const subjectCache: Partial<Record<SubjectId, Record<string, StudyEnrichment>>> = {};

/**
 * Code-splits StudyEnrichment by subject so each Study Room visit only loads
 * the single subject module it needs (99/99 nodes covered directly, no cross-node mismatch fallback).
 */
export async function loadStudyEnrichment(
  subjectId: SubjectId,
  nodeId: string
): Promise<StudyEnrichment | null> {
  if (subjectCache[subjectId]) {
    return subjectCache[subjectId]![nodeId] ?? null;
  }

  let mod: { ENRICHMENT: Record<string, StudyEnrichment> };
  switch (subjectId) {
    case "math":
      mod = await import("./enrichment/math");
      break;
    case "science":
      mod = await import("./enrichment/science");
      break;
    case "social":
      mod = await import("./enrichment/social");
      break;
    case "chinese":
      mod = await import("./enrichment/chinese");
      break;
    case "english":
      mod = await import("./enrichment/english");
      break;
    case "writing":
      mod = await import("./enrichment/writing");
      break;
  }

  subjectCache[subjectId] = mod.ENRICHMENT;
  return mod.ENRICHMENT[nodeId] ?? null;
}
