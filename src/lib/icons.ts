/**
 * Looks up simple-icons logos by slug ("react", "openjdk", "python"…).
 * Browse slugs at https://simpleicons.org.
 *
 * Why a separate module: a .ts module is evaluated once per build, so the slug → icon map
 * is built once, not every time a component renders a logo.
 */
import * as simpleIcons from 'simple-icons';

export interface BrandIconData {
  slug: string;
  title: string;
  path: string;
  hex: string;
}

const bySlug = new Map<string, BrandIconData>();
for (const value of Object.values(simpleIcons)) {
  if (typeof value === 'object' && value !== null && 'slug' in value && 'path' in value) {
    const icon = value as BrandIconData;
    bySlug.set(icon.slug, icon);
  }
}

export function getBrandIcon(slug: string): BrandIconData {
  const icon = bySlug.get(slug);
  // Fail loudly at build time, so a typo in site.ts is caught before you deploy.
  if (!icon) throw new Error(`No simple-icons logo with slug "${slug}" (see simpleicons.org)`);
  return icon;
}

// Tech names whose simple-icons slug isn't just the name lowercased without punctuation.
const techAliases: Record<string, string> = {
  java: 'openjdk',
  html: 'html5',
  'node.js': 'nodedotjs',
  'chart.js': 'chartdotjs',
  'c++': 'cplusplus',
  'github actions': 'githubactions',
};

/**
 * Logo slug for a tech name from a project's `tech` list ("Chart.js" → "chartdotjs"),
 * or undefined when simple-icons has no logo for it, so the tag just shows text.
 */
export function techIconSlug(tech: string): string | undefined {
  const name = tech.toLowerCase();
  const slug = techAliases[name] ?? name.replace(/[^a-z0-9]/g, '');
  return bySlug.has(slug) ? slug : undefined;
}
