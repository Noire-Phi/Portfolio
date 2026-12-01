/**
 * One place that decides which projects exist and in what order, so the homepage, the
 * /projects/ grid and the detail pages always agree.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Category = Project['data']['categories'][number];

/** Filter button labels, in display order. */
export const categoryLabels: Record<Category, string> = {
  java: 'Java',
  python: 'Python',
  web: 'Web/UI',
  mobile: 'Mobile/IoT',
};

/**
 * All projects: ones with an `order` first (1, 2, 3…), then featured, then newest first.
 * Drafts appear while you run `npm run dev` (marked "Draft") and are left out of the
 * live site, so a half-written case study never goes public.
 */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection(
    'projects',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  return projects.sort(
    (a, b) =>
      (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
      Number(b.data.featured) - Number(a.data.featured) ||
      b.data.date.valueOf() - a.data.date.valueOf(),
  );
}
