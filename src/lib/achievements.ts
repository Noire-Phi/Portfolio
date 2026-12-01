/**
 * Shared by the homepage sections and the navigation, so a nav link only appears when the
 * section or page it points to actually has something to show.
 */
import { getCollection } from 'astro:content';
import { hasContact } from '../data/site';
import { getPosts } from './blog';
import { whenValue } from './dates';
import { withBase } from './url';

/** Org roles and volunteering (experience entries of those kinds), current ones first. */
export async function getInvolvement() {
  const entries = await getCollection(
    'experience',
    ({ data }) => data.kind === 'organization' || data.kind === 'volunteer',
  );
  return entries.sort(
    (a, b) =>
      Number(!b.data.end) - Number(!a.data.end) ||
      whenValue(b.data.start) - whenValue(a.data.start),
  );
}

/** True when the Achievements section has anything to show (always true in dev, for hints). */
export async function hasAchievementsSection(): Promise<boolean> {
  if (import.meta.env.DEV) return true;
  const [achievements, certifications, involvement] = await Promise.all([
    getCollection('achievements'),
    getCollection('certifications'),
    getInvolvement(),
  ]);
  return achievements.length + certifications.length + involvement.length > 0;
}

/** Navigation items, minus links to sections or pages that have nothing to show yet. */
export async function getVisibleNav<T extends { href: string }>(items: readonly T[]): Promise<T[]> {
  const [showAchievements, showBlog] = await Promise.all([
    hasAchievementsSection(),
    getPosts().then((posts) => posts.length > 0),
  ]);
  return (
    items
      .filter(
        (item) =>
          (item.href !== '/#achievements' || showAchievements) &&
          (item.href !== '/blog/' || showBlog) &&
          (item.href !== '/#contact' || hasContact || import.meta.env.DEV),
      )
      // Add the site's base path (/Portfolio) once, here, so no other file has to think about it.
      .map((item) => ({ ...item, href: withBase(item.href) }))
  );
}
