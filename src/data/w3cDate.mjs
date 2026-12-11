// Shared by the app (JSON-LD) and scripts/prerender.mjs (sitemap lastmod), so both read dates the same way.
// Plain JS so Node can import it at build time without a TypeScript step.

/**
 * Admin-entered dates are "Sep 26, 2026" (blogs) or "September 2026" (case studies); keep only the precision they carry.
 * Returns YYYY-MM-DD, YYYY-MM, or undefined when the value is not in one of those formats.
 * @param {unknown} value
 * @returns {string | undefined}
 */
export function toW3cDate(value) {
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  const withDay = /^[A-Za-z]+ \d{1,2}, \d{4}$/.test(text);
  const monthOnly = /^[A-Za-z]+ \d{4}$/.test(text);
  if (!withDay && !monthOnly) return undefined;
  const d = new Date(monthOnly ? text.replace(' ', ' 1, ') : text);
  if (Number.isNaN(d.getTime())) return undefined;
  const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  return withDay ? `${ym}-${String(d.getDate()).padStart(2, '0')}` : ym;
}
