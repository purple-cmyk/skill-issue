import { scoreSkillIssue } from "./scoreSkillIssue.js";

export function isSkillIssue(sentence) {
  return scoreSkillIssue(sentence) >= 0.5;
}