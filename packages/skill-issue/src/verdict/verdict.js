import { scoreSkillIssue } from "../classifier/scoreSkillIssue.js";

const verdicts = [
  "SKILL ISSUE DETECTED",
  "GIT GUD",
  "THE EVIDENCE IS OVERWHELMING",
  "UNFORTUNATE CASE OF SKILL ISSUE",
  "HAVE YOU TRIED BEING BETTER?",
  "PEBKAC DETECTED",
  "USER ERROR"
];

export function verdict(sentence) {
  const score = scoreSkillIssue(sentence);

  if (score < 0.5) {
    return "NOT A SKILL ISSUE";
  }

  const randomIndex =
    Math.floor(Math.random() * verdicts.length);

  return verdicts[randomIndex];
}