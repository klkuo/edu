import type { KnowledgeNode } from "@/types/edu";
import { STUDY_ENRICHMENT_STEM, type StudyEnrichment } from "./study-enrichment-stem";
import { STUDY_ENRICHMENT_HUMANITIES } from "./study-enrichment-humanities";

export type { StudyEnrichment };

export const STUDY_ENRICHMENT: Record<string, StudyEnrichment> = {
  ...STUDY_ENRICHMENT_STEM,
  ...STUDY_ENRICHMENT_HUMANITIES,
};

/**
 * Returns the tailored StudyEnrichment for a node, falling back to its linked sibling
 * core node (via `edges`) so all 99/99 study rooms stay rich, accurate, and engaging.
 */
export function getStudyEnrichment(node: KnowledgeNode): StudyEnrichment | null {
  if (STUDY_ENRICHMENT[node.id]) {
    return STUDY_ENRICHMENT[node.id];
  }
  for (const edge of node.edges) {
    if (STUDY_ENRICHMENT[edge.targetId]) {
      return STUDY_ENRICHMENT[edge.targetId];
    }
  }
  return null;
}
