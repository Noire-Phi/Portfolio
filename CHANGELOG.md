# Changelog

Notable changes to this portfolio. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/): a new section or feature bumps the middle number
(v1.1.0), a fix bumps the last (v1.0.1).

## [1.0.1] - 2026-12-01

### Changed

- The repository is now named `Portfolio`, so the site moved from https://noire-phi.github.io to
  https://noire-phi.github.io/Portfolio/. Every internal link, the sitemap, `robots.txt`, canonical
  and Open Graph URLs now go through one `base` setting and a `withBase()` helper.
- Lighthouse CI serves the built site from the same sub-path it is deployed to.

### Added

- AetherForge: The Cold Hearth as a featured project with a full case study.

## [1.0.0] - 2026-11-30

The first release.

### Site

- Homepage with a hero (including an interactive Java / Python / TypeScript code card), featured
  projects, About, Skills and optional Achievements, GitHub activity, Testimonials and Contact
  sections.
- Projects page with Java / Python / Web/UI filters, and a case-study page for each project.
- Blog (dev notes), a printable résumé page generated from the site data, and a custom 404.
- Skills shown with honest levels (Learning / Comfortable / Proficient), never percentages.

### Design and interaction

- Two color palettes and two font pairings, switched from `src/data/site.ts`; light and dark mode
  that follows the system setting.
- Scroll reveals, card spotlight, press feedback, navbar scroll-spy, a circular theme transition and
  page crossfades, all switched off for visitors who prefer reduced motion.

### Content and tooling

- Content collections for projects, achievements, experience, certifications and blog posts, each
  with a template, so adding an entry is one file.
- Astro, TypeScript, Tailwind CSS v4, ESLint and Prettier.

### Quality

- Lighthouse 99–100 in Performance and 100 in Accessibility, Best Practices and SEO on the real
  pages; no WCAG 2.2 AA violations found by axe-core.
- Sitemap, `robots.txt`, Open Graph tags and JSON-LD data; images optimized to WebP.
- GitHub Actions: lint, type-check, build, Lighthouse CI and deploy to GitHub Pages; weekly
  rebuild; Dependabot for weekly dependency updates.

### Still to fill in

Placeholder content to replace with real details: hero tagline, About story, career goal,
currently learning, skill levels, project case-study sections, and any achievements.
