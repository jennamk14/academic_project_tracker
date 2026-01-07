// Normalize various date inputs to a date-only string in YYYY-MM-DD
// Returns null if input is falsy or cannot be parsed
export function normalizeDate(input) {
  if (!input) return null;
  try {
    // Allow Date, number (ms), or string
    const d = typeof input === 'string' || typeof input === 'number' ? new Date(input) : input;
    if (!(d instanceof Date) || isNaN(d.getTime())) return null;
    // Use ISO, take date portion for consistency with SQLite date()
    return d.toISOString().slice(0, 10);
  } catch {
    return null;
  }
}
