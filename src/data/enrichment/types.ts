export interface StudyEnrichment {
  storyTitle: string;
  storyBody: string;
  mythStatement: string;
  mythIsTrue: boolean;
  mythReveal: string;
  deepPoints: { tag: string; title: string; body: string; audioText?: string }[];
}
