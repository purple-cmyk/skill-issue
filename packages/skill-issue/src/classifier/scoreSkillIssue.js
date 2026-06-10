import { cleanText } from "../utils/cleanText.js";

import positiveWords from "../datasets/positive.json" with { type: "json" };
import gamingWords from "../datasets/gaming.json" with { type: "json" };
import codingWords from "../datasets/coding.json" with { type: "json" };

export function scoreSkillIssue(sentence) {
  const text = cleanText(sentence);

  let score = 0;

  positiveWords.forEach(word => {
    if (text.includes(word)) {
      score += 0.3;
    }
  });

  gamingWords.forEach(word => {
    if (text.includes(word)) {
      score += 0.2;
    }
  });

  codingWords.forEach(word => {
    if (text.includes(word)) {
      score += 0.15;
    }
  });

  return Math.min(score, 1);
}