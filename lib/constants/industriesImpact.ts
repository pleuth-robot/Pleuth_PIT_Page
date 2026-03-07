export interface IndustryImpactItem {
  name: string;
  description: string;
  aspects: string[];
}

export const INDUSTRIES_IMPACT: IndustryImpactItem[] = [
  {
    name: "Construction (Single initial focus)",
    description:
      "Pleuth's Operator Assistant kit aids operators performing deep foundation construction workflows.",
    aspects: [
      "Pile structural Integrity Assessments",
      "Piling machinery predictive maintenance",
    ],
  },
];
