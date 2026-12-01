/**
 * Experience dates can be a full date (2026-08-01) or just a year (2026) when the month isn't
 * known, so the site never shows a month that was made up.
 */
export type When = Date | number;

/** Sortable timestamp; a bare year counts as 1 January. */
export const whenValue = (w: When) => (typeof w === 'number' ? Date.UTC(w, 0, 1) : w.valueOf());

/** "Aug 2026", or "2026" when only the year is known. */
export const formatWhen = (w: When) =>
  typeof w === 'number'
    ? String(w)
    : w.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** For <time datetime>: "2026-08-01", or "2026" (a valid year-only value). */
export const isoWhen = (w: When) =>
  typeof w === 'number' ? String(w) : w.toISOString().slice(0, 10);
