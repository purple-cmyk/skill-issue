import {
  isSkillIssue,
  scoreSkillIssue,
  analyzeSkillIssue,
  verdict
} from "../src/index.js";

const sentence =
  "I died to the tutorial boss";

console.log(isSkillIssue(sentence));

console.log(scoreSkillIssue(sentence));

console.log(analyzeSkillIssue(sentence));

console.log(verdict(sentence));