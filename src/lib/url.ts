/**
 * Prefixes an internal path with the site's base path.
 *
 * This site is served from a sub-path (https://noire-phi.github.io/Portfolio/), so a link like
 * "/projects/" must become "/Portfolio/projects/". Astro doesn't rewrite plain hrefs for you,
 * so every internal link goes through this. The base itself is set once, as `base` in
 * astro.config.mjs; to move the site (e.g. to a custom domain) change it there and nowhere else.
 *
 *   withBase('/projects/')  → '/Portfolio/projects/'
 *   withBase('/#about')     → '/Portfolio/#about'
 */
export const withBase = (path: string): string =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
