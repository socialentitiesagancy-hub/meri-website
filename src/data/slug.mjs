// Shared by the admin portal and scripts/prerender.mjs so a slug the admin accepts is one the build will prerender.
// Plain JS so Node can import it at build time without a TypeScript step.

/** Lowercase letters/digits in groups joined by single hyphens, e.g. "five-ad-frameworks-2026". */
export const SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;

/**
 * Turns a title into a slug that passes SAFE_SLUG (or "" if the title has no letters or digits).
 * @param {string} text
 * @returns {string}
 */
export function slugify(text) {
  return String(text ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '');
}
