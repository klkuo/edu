import type { SubjectId } from "@/types/edu";
import type { UnitDeepDive } from "./deep-dive/types";

export type { UnitDeepDive };

const subjectCache: Partial<Record<SubjectId, Record<string, UnitDeepDive>>> = {};

/**
 * Code-splits UnitDeepDive by subject so each Study Room visit only loads
 * the single subject module it needs (99/99 nodes covered directly).
 */
export async function loadUnitDeepDive(
  subjectId: SubjectId,
  nodeId: string
): Promise<UnitDeepDive | null> {
  if (subjectCache[subjectId]) {
    return subjectCache[subjectId]![nodeId] ?? null;
  }

  let mod: { DEEP_DIVE: Record<string, UnitDeepDive> };
  switch (subjectId) {
    case "math":
      mod = await import("./deep-dive/math");
      break;
    case "science":
      mod = await import("./deep-dive/science");
      break;
    case "social":
      mod = await import("./deep-dive/social");
      break;
    case "chinese":
      mod = await import("./deep-dive/chinese");
      break;
    case "english":
      mod = await import("./deep-dive/english");
      break;
    case "writing":
      mod = await import("./deep-dive/writing");
      break;
  }

  subjectCache[subjectId] = mod.DEEP_DIVE;
  return mod.DEEP_DIVE[nodeId] ?? null;
}
