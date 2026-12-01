# Lance Kyle F. Ebue — Portfolio

My personal developer portfolio: projects with case studies, skills, achievements, a blog, and a
printable résumé. I'm a 2nd-year BS Information Technology (Software Engineering) student at
Aklan State University.

**Live site:** https://noire-phi.github.io/Portfolio/

Built with [Astro](https://astro.build), TypeScript, Tailwind CSS v4, React (only where needed)
and [Motion](https://motion.dev). Content lives in Markdown files, so adding a project,
achievement or blog post means adding **one file** and no code changes.

## Run it locally

You need [Node.js](https://nodejs.org/) 24 (the version is in `.nvmrc`).

```bash
git clone https://github.com/Noire-Phi/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Then open the address it prints, followed by `/Portfolio/` (for example http://localhost:4321/Portfolio/).
The site is served from that sub-path locally too, so it behaves exactly like the deployed one.

| Command           | What it does                                                       |
| ----------------- | ------------------------------------------------------------------ |
| `npm run dev`     | Development server with hot reload (drafts and dev hints show)     |
| `npm run build`   | Type-check and build the site to `dist/`                           |
| `npm run preview` | Serve the built site locally                                       |
| `npm run lint`    | ESLint                                                             |
| `npm run check`   | Astro type-check                                                   |
| `npm run format`  | Format everything with Prettier (`format:check` only checks)       |
| `npm run lhci`    | Lighthouse CI on `dist/` (run `npm run build` first; needs Chrome) |
| `npm run brand`   | Regenerate the favicon, touch icon and link-preview image          |

## Design: Flux

The site uses the Flux design: a near-black look with one switchable accent (lime, cyan or orange)
and decorative motion. Visitors can **pause all motion** and **pick the accent** from the navbar
(or the menu on small screens); both choices, and the theme, are remembered. All decorative
animation also stops automatically for visitors whose system asks for reduced motion.

The palette and fonts are tokens in `src/styles/global.css`; to go back to the earlier look, set
`design.palette` and `design.fonts` in `src/data/site.ts` to `'cobalt'` / `'grotesk'`.

## Where things are

| To change…                           | Edit…                                                                 |
| ------------------------------------ | --------------------------------------------------------------------- |
| Name, bio, links, skills, learning   | `src/data/site.ts`                                                    |
| The About story                      | `src/data/about.md`                                                   |
| Colors, fonts, spacing               | `src/styles/global.css`; pick a palette and fonts in `site.ts`        |
| Hero rotating words                  | `heroWords` in `src/data/site.ts` (keep exactly four)                 |
| Profile photo                        | add `src/assets/profile.jpg` (also `.png` or `.webp`)                 |
| Résumé PDF (enables the hero button) | save it as `public/resume.pdf`                                        |
| Contact form                         | set `formspreeId` in `site.ts` ([formspree.io](https://formspree.io)) |

Empty things hide themselves on the live site (a section with no entries, the Blog link with no
posts) and show a hint while you run `npm run dev`.

## How to add content

Each folder in `src/content/` has a `_template.md`. Copy it, rename it (the file name becomes the
URL), fill it in, and save. Files starting with `_` are ignored. If a field is missing or has the
wrong type, the build tells you which one.

### Add a project

Copy `src/content/projects/_template.md` to e.g. `library-system.md`:

```md
---
title: Library Management System
summary: One line, under 160 characters, about what it does.
date: 2026-12-01
categories: [java] # any of: java, python, web
tech: [Java, File I/O] # logos are picked up automatically when they exist
featured: false # true pins it to the top (keep it to your best 3)
thumbnail: ./images/library-system.png # optional, relative to this file
thumbnailAlt: Screenshot of the book search screen
liveUrl: https://example.com # optional
repoUrl: https://github.com/Noire-Phi/library-system # optional
role: Solo developer
draft: false # true = only visible in `npm run dev`
---

## Problem

…then the rest of the case study: My Role, Approach & OOP/Design Decisions,
Tech Stack, Challenges & How I Solved Them, Results / What I Learned, Screenshots.
```

Put screenshots in `src/content/projects/images/` and use `![Alt text](./images/name.png)`.

Add `order: 1` (2, 3…) to pin a project to an exact position. Any paragraph that starts with
`TODO:` is a note to yourself: it stays in the file but never appears on the site.

### Add an achievement

Copy `src/content/achievements/_template.md`:

```md
---
title: Dean's List
type: academic # academic | competition | award | certification | leadership
issuer: Aklan State University
date: 2026-06-30
description: Short description, under 240 characters.
credentialUrl: https://example.com # optional
---
```

Certifications with a credential ID and skills go in `src/content/certifications/`. Organization
roles and volunteering go in `src/content/experience/` with `kind: organization` or `volunteer`.
Only add things that are real.

### Add a blog post

Copy `src/content/blog/_template.md` (use `.mdx` if you want React components in a post):

```md
---
title: Explaining polymorphism with a Java example
description: One sentence, under 160 characters.
pubDate: 2026-12-01
tags: [java, oop]
draft: false
---

Write in Markdown. Fenced code blocks are syntax highlighted.
```

If a `description` contains a colon, put it in quotes.

## Quality checks

Every push and pull request runs `.github/workflows/deploy.yml`:

1. **Check:** Prettier, ESLint and the Astro type-check.
2. **Build:** `astro build`, then **Lighthouse CI** (`lighthouserc.json`). The run fails if
   Performance, Accessibility or Best Practices drop below 95 (SEO too, except on pages that are
   deliberately `noindex`).
3. **Deploy:** only on `main`, to GitHub Pages.

The site is also rebuilt every Monday so the GitHub activity section stays fresh, and
**Dependabot** opens a weekly pull request for dependency updates.

## Deploying

In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. After that, every
push to `main` that passes the checks is published to `https://noire-phi.github.io/Portfolio/`.
That sub-path comes from the repository name: it is set once as `base` in `astro.config.mjs`, and every
internal link uses `withBase()` from `src/lib/url.ts`. Renaming the repository means changing `base`,
`site.url` in `src/data/site.ts`, and the README. For the GitHub section's pinned repos and
contribution graph, the build uses the token GitHub Actions provides (`GITHUB_TOKEN`); on your own
computer it falls back to your recent public repos.

## Versions

Releases are tagged `v1.0.0`, `v1.1.0` and so on, and described in [CHANGELOG.md](CHANGELOG.md),
so the portfolio's growth is visible. Plans for later are in [docs/ROADMAP.md](docs/ROADMAP.md).
