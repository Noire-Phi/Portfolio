# Changelog

Notable changes to this portfolio. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/): a new section or feature bumps the middle number
(v1.1.0), a fix bumps the last (v1.0.1).

## [1.14.4] - 2026-12-06

### Added

- About: game development as a side hobby, with AetherForge and its free browser demo.

## [1.14.3] - 2026-12-06

### Added

- The "Currently learning" strip now lists AI engineering and Building with AI.

## [1.14.2] - 2026-12-06

### Changed

- The "Try it" cards now match the project cards: they lift with a soft glow on hover, the
  thumbnail zooms in slightly, and the case study arrow slides forward.

### Removed

- The scrolling skills band under the hero.

## [1.14.1] - 2026-12-06

### Changed

- The first focus area is now "Testing and quality" instead of object-oriented programming, in the
  About card, the About paragraph and the hero tagline.

## [1.14.0] - 2026-12-06

### Changed

- The Lab section (a Java and Python polymorphism demo) is replaced by "Try it": cards for the
  AetherForge and Focus Guardian live demos, each with a case study link. The nav item is now
  "Try it".

## [1.13.0] - 2026-12-06

### Changed

- Skills now show only what I have shipped with or feel comfortable with, in one group, each with
  the project behind it. Learning skills and the Object-Oriented Programming, Problem-Solving,
  Soft Skills and Databases groups are gone from the list.
- Added TypeScript, Vite, Vitest, Astro, Tailwind CSS, Chart.js, MediaPipe, Zustand, Tauri, GitHub
  Actions, ESLint and Prettier (Shipped with), and Node.js and Expo (Comfortable).

## [1.12.0] - 2026-12-06

### Added

- Better Aklan: a highlight for my two pull requests merged on 5 December 2026, the tourism
  Explore map (with a trip planner) and the links from the tourism pages into it.

## [1.11.0] - 2026-12-02

### Added

- Skill levels now say what backs them up. The levels are Learning, Comfortable and Shipped with
  (it replaces Proficient), with a one-line legend. Python is Comfortable (DICT Python Programming
  Essentials, 40h). HTML, CSS, JavaScript, React and Git & GitHub are Shipped with (Focus Guardian,
  AetherForge, this site). React Native is new, at Comfortable (the Poultri app redesign). Java and
  every other skill stay at Learning until a project shows them.
- Contact form without a backend: when no Formspree id is set, the form opens the visitor's email
  app with the message filled in. It keeps the inline error messages. There are new `availability`
  and `preferredRoles` lines, hidden while empty.
- Poultri case study: new sections for who it's for, the architecture (an inline SVG diagram of
  the parts the prototype really has), awards, results, demo, what I learned and what I'd change.
- Paragraphs starting with "[CONFIRM]" are drafts waiting for a check. Like "TODO:" paragraphs,
  they never appear on the site.

### Changed

- The About photo slot also accepts `src/assets/portrait.jpg` (or .webp/.png), and the "LE"
  monogram still shows until a photo is added.

## [1.10.0] - 2026-12-02

### Added

- Public email and Facebook profile: icons in the hero and footer, the Contact section (now
  shown, with "Copy my email" and "Email me"), the résumé's contact line and the structured
  data (`sameAs`). Facebook is a new social link type.

## [1.9.0] - 2026-12-02

### Added

- Highlights on the involvement cards: ASU Dev Guild (from the guild's GitHub description) and
  Better Aklan (from the BetterAklan.org README).
- The organization logos float: a slow bob with a slight sway, each logo out of step with the
  other (`fx-float`). It stops for "Pause motion" and for reduced motion.

## [1.8.0] - 2026-12-02

### Added

- Organization logos on the involvement cards (an optional `logo` field), taken from each
  group's GitHub organization: ASU Dev Guild and Bettergov Aklan.
- Involvement cards with a link are now fully clickable (ASU Dev Guild → its GitHub organization,
  Better Aklan → betteraklan.org). On hover or keyboard focus the card lifts with the accent
  glow and the logo scales and tilts; transform-only, and still under reduced motion.

## [1.7.0] - 2026-12-02

### Added

- Organizations & involvement: **Co-founder & Senior Member, ASU Dev Guild** and **Volunteer
  Developer, Better Aklan**, both since 2026. Also on the résumé page.
- Experience dates can be just a year (`start: 2026`) when the month isn't known; the site then
  shows "2026" instead of a made-up month (`src/lib/dates.ts`).

## [1.6.1] - 2026-12-02

### Changed

- Competitions and awards share one group, "Competitions & awards", next to Certificates.

## [1.6.0] - 2026-12-02

### Changed

- Credentials are grouped under their own headings: Certificates, Competitions and Awards (then
  Academic and Leadership when there are any). A new achievement `type: award` holds awards; the
  TechTalk Best Pitcher and Best Pitch Deck entries use it.
- Poultri case study rewritten for grammar and less repetition: the awards are described once, in
  date order, and the page now says Lance pitched at TechTalk 2026 (not that he was the team's
  pitcher for every event).

## [1.5.0] - 2026-12-02

### Added

- Credentials: **Python Programming Essentials Training** (40 hours, DICT Region VI ILCDB,
  June 2026) and **IP Fundamentals, Prior Art Search and Patent Drafting Training for ICT-Related
  Inventions** (Aklan State University IPMO, November 2026), each with its certificate image and a
  link to the certificate file.

## [1.4.0] - 2026-12-02

### Changed

- Projects are shown in a chosen order: Poultri, AetherForge, Focus Guardian. A new optional
  `order` field in a project's file sets its exact position.
- Writing prompts no longer appear on the site: any paragraph starting with "TODO:", HTML comments,
  and headings left empty by them are removed from published pages (a Sätteri plugin,
  `src/lib/hide-todos.mjs`). The prompts stay in the Markdown files.

### Removed

- The three placeholder draft projects (Java, Python, UI design). `_template.md` remains.

## [1.3.0] - 2026-12-02

### Added

- Achievements: **Best Pitcher** (individual) and **Best Pitch Deck** (Team AgriTech) at Western
  Visayas TechTalk 2026, "TechPoint: From What If to What's Next?", on 23 October 2026 at SM Iloilo
  Terminal Market, Iloilo City, organized by Capiz State University (RAISE Program, Western Visayas)
  with UP Visayas TTBDO. With the on-stage photo and the award plaques.
- Poultri case study: all three awards, Lance's role as the team's pitcher, and the TechTalk event
  graphic.

## [1.2.0] - 2026-12-02

### Added

- Achievement: 2nd Place, Paindis-Indis IT Inobasyon: Student Startup Competition, organized by
  DOST Western Visayas at the 2026 Regional Science, Technology and Innovation Week (RSTW), with
  Team AgriTech (ASU Kalibo Campus).
- Poultri as a featured project, with a case study, and a new Mobile/IoT project filter.

## [1.1.0] - 2026-12-01

### Changed: the Flux design

The site now uses the "Flux" design template (near-black, electric accent, fluid motion).

- **New palette and fonts:** Flux colors with a switchable lime, cyan or orange accent (each with a
  light variant that keeps WCAG AA contrast), and Unbounded + Inter + JetBrains Mono. The old
  Ink & Cobalt and Slate & Emerald palettes are still available in `src/data/site.ts`.
- **Floating pill navbar** with a Pause-motion switch, the accent picker, the theme toggle and a
  Résumé button. On narrower screens the controls move into the menu.
- **Hero:** drifting wave lines, a ring that follows the cursor, and a rotating-word line
  (`heroWords` in `site.ts`). The page's `<h1>` is still the name.
- **New sections:** a skills marquee under the hero, a "Lab" section (one idea in Java and
  Python with Copy and Run), and a master-detail "Work" list with a live preview panel.
- **Restyled:** Skills (honest three-step meters, not percentage bars), Achievements rows, Contact
  card with a "Copy my email" button, About with a round portrait and spinning ring.
- **Accessibility:** all decorative motion stops for reduced-motion visitors and with the new
  Pause motion switch (WCAG 2.2.2); the choice, theme and accent are remembered.
- Removed the hero code card; the Lab section replaces it.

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
