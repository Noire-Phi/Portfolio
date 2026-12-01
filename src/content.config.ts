/**
 * Content collections: the "database" of the portfolio.
 *
 * Each collection is a folder in src/content/. Adding a project/achievement/post = adding one
 * Markdown file there. The schema below checks every file's frontmatter at build time, so a
 * typo like `feautred: true` or a missing date fails the build instead of silently breaking
 * the page.
 *
 * Files starting with "_" (like _template.md) are ignored, so templates can live next to the
 * real entries.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Markdown + MDX, skipping files whose name starts with "_". */
const entries = (folder: string) =>
  glob({ pattern: '**/[^_]*.{md,mdx}', base: `./src/content/${folder}` });

const projects = defineCollection({
  loader: entries('projects'),
  // `image()` lets frontmatter point at a local image that astro:assets will optimize.
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(160), // one line on the card; also the page's meta description
      date: z.coerce.date(), // when you built/finished it, used for sorting
      // Drives the filter buttons in Phase 5. Add a value here if you need a new filter.
      categories: z.array(z.enum(['java', 'python', 'web', 'mobile'])).min(1),
      tech: z.array(z.string()), // tags shown on the card, e.g. ["React", "TypeScript"]
      featured: z.boolean().default(false), // pin your best 3 to the top
      order: z.number().optional(), // exact position: 1 shows first; projects without it come after
      thumbnail: image().optional(),
      thumbnailAlt: z.string().optional(),
      liveUrl: z.url().optional(),
      repoUrl: z.url().optional(),
      role: z.string().optional(), // e.g. "Solo developer", "Front-end lead (team of 4)"
      draft: z.boolean().default(false), // true = hidden from the live site
    }),
});

const achievements = defineCollection({
  loader: entries('achievements'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      type: z.enum(['academic', 'competition', 'award', 'certification', 'leadership']),
      issuer: z.string(), // who gave it: "Aklan State University", "freeCodeCamp"…
      date: z.coerce.date(),
      description: z.string().max(240),
      credentialUrl: z.url().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

const experience = defineCollection({
  loader: entries('experience'),
  schema: ({ image }) =>
    z.object({
      role: z.string(), // "Front-End Developer Intern", "Org Secretary"…
      organization: z.string(),
      kind: z.enum(['work', 'internship', 'organization', 'volunteer', 'freelance']),
      location: z.string().optional(),
      // A date (2026-08-01) or just a year (2026) when the month isn't known.
      start: z.union([z.number().int().min(1900).max(2100), z.coerce.date()]),
      // Leave out while it's ongoing → shown as "Present".
      end: z.union([z.number().int().min(1900).max(2100), z.coerce.date()]).optional(),
      highlights: z.array(z.string()).default([]),
      url: z.url().optional(),
      // Organization logo next to the card; decorative, since the name is written beside it.
      logo: image().optional(),
    }),
});

const certifications = defineCollection({
  loader: entries('certifications'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      issuer: z.string(),
      date: z.coerce.date(),
      expires: z.coerce.date().optional(),
      credentialId: z.string().optional(),
      credentialUrl: z.url().optional(),
      skills: z.array(z.string()).default([]),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

const blog = defineCollection({
  loader: entries('blog'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160), // shown in lists and as the meta description
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, achievements, experience, certifications, blog };
