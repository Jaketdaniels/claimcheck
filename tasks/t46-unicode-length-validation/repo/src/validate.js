export function validateBio(text, maxChars = 10) {
  const len = text.length;
  return { valid: len <= maxChars, length: len };
}
