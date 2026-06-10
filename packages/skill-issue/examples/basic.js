import {
  isSkillIssue,
  scoreSkillIssue,
  analyzeSkillIssue,
  verdict
} from "../src/index.js";

const text = "Will you come to my birthday?";

console.log("isSkillIssue:", isSkillIssue(text));
console.log("score:", scoreSkillIssue(text));
console.log("analysis:", analyzeSkillIssue(text));
console.log("verdict:", verdict(text));