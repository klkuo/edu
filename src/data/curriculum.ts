import { MATH_AND_SCIENCE_NODES } from "./curriculum-math-sci";
import { LANG_AND_SOCIAL_NODES } from "./curriculum-lang-soc";
import type { KnowledgeNode, Semester, SubjectId } from "@/types/edu";

export const ALL_KNOWLEDGE_NODES: KnowledgeNode[] = [
  ...LANG_AND_SOCIAL_NODES,
  ...MATH_AND_SCIENCE_NODES,
];

export const KNOWLEDGE_NODE_MAP: Record<string, KnowledgeNode> = Object.fromEntries(
  ALL_KNOWLEDGE_NODES.map((node) => [node.id, node])
);

export function getNodeById(id: string): KnowledgeNode | undefined {
  return KNOWLEDGE_NODE_MAP[id];
}

export function getNodesBySubject(subjectId: SubjectId): KnowledgeNode[] {
  return ALL_KNOWLEDGE_NODES.filter((n) => n.subjectId === subjectId);
}

export function getNodesBySubjectAndSemester(
  subjectId: SubjectId,
  semester?: Semester
): KnowledgeNode[] {
  return ALL_KNOWLEDGE_NODES.filter(
    (n) => n.subjectId === subjectId && (!semester || n.semester === semester)
  );
}
