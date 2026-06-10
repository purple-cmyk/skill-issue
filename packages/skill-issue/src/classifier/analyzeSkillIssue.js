import { scoreSkillIssue } from "./scoreSkillIssue.js";

export function analyzeSkillIssue(sentence) {
  const confidence = scoreSkillIssue(sentence);

  return {
    skillIssue: confidence >= 0.5,
    confidence
  };
}