/**
 * Shared by the Achievements section and the navigation, so the "Achievements" link only
 * appears when the section it points to is actually on the page.
 */
import { getCollection } from 'astro:content';

/** Org roles and volunteering (experience entries of those kinds), current ones first. */
export async function getInvolvement() {
  const entries = await getCollection(
    'experience',
    ({ data }) => data.kind === 'organization' || data.kind === 'volunteer',
  );
  return entries.sort(
    (a, b) =>
      Number(!b.data.end) - Number(!a.data.end) || b.data.start.valueOf() - a.data.start.valueOf(),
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

/** Navigation items, minus the Achievements link while that section is hidden. */
export async function getVisibleNav<T extends { href: string }>(items: readonly T[]): Promise<T[]> {
  const showAchievements = await hasAchievementsSection();
  return items.filter((item) => item.href !== '/#achievements' || showAchievements);
}
