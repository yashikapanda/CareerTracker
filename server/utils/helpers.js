/**
 * Escapes special regular expression characters so user search input
 * is safely matched as literal text (prevents ReDoS / invalid regex errors).
 */
export function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Validates that a non-empty string is a valid http:// or https:// URL.
 */
export function isValidHttpUrl(value) {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
