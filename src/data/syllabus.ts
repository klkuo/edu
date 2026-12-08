import { SYLLABUS_LANG_MATH, type SemesterSubjectSyllabus } from "./syllabus-lang-math";
import { SYLLABUS_SOC_SCI_WRI } from "./syllabus-soc-sci-wri";
import type { Semester, SubjectId } from "@/types/edu";

export type { SemesterSubjectSyllabus, SyllabusChapter } from "./syllabus-lang-math";

export const FULL_SYLLABUS: SemesterSubjectSyllabus[] = [
  ...SYLLABUS_LANG_MATH,
  ...SYLLABUS_SOC_SCI_WRI,
];

export function getSyllabus(
  semester: Semester,
  subjectId: SubjectId
): SemesterSubjectSyllabus | undefined {
  return FULL_SYLLABUS.find((s) => s.semester === semester && s.subjectId === subjectId);
}
