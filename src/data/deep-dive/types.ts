export interface UnitDeepDive {
  extraKeyPoints: string[];
  capInsights: { yearRef: string; point: string }[];
  comparisons?: { left: string; right: string; diff: string }[];
}
