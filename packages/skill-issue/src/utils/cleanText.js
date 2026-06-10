export function cleanText(text) {
  if (typeof text !== "string") {
    return "";
  }

  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .trim();
}