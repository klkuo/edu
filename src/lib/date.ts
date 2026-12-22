/**
 * Returns local calendar date key (YYYY-MM-DD) so Taiwan (UTC+8) midnight–08:00
 * never shifts to the previous UTC day.
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Returns the timestamp (ms) of the end of the current local day (23:59:59.999).
 */
export function getEndOfLocalDayTs(date: Date = new Date()): number {
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
  return end.getTime();
}
