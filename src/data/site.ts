/**
 * The one file to edit for personal details.
 *
 * Every page (hero, about, footer, SEO tags, résumé) reads from here, so changing your bio or
 * adding a link happens in one place. Anything marked TODO is waiting for real info from you;
 * nothing here should be made up.
 */

/** Honest proficiency levels instead of fake percentage bars. */
export type SkillLevel = 'learning' | 'comfortable' | 'shipped';

export interface Skill {
  name: string;
  level: SkillLevel;
  /** What on this site backs the level up (a project, certificate or contribution). */
  evidence?: string;
  /** Optional simple-icons slug for the logo, e.g. "java", "python", "react". */
  icon?: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  /** Lucide icon for the card header (the Skills section maps these names to icons). */
  icon: 'Boxes' | 'PanelsTopLeft' | 'Puzzle' | 'Wrench' | 'Database' | 'Users';
  skills: readonly Skill[];
  /** Optional profile links shown under the group, e.g. your LeetCode page. */
  links?: readonly SocialLink[];
}

export interface SocialLink {
  label: string;
  href: string;
  /** Which icon to show (see src/components/SocialIcon.astro). */
  icon: 'github' | 'linkedin' | 'facebook' | 'email' | 'codewars' | 'leetcode' | 'hackerrank';
}

export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. "Professor, Aklan State University" or "Teammate on the Library System project" */
  role: string;
}

export interface NavItem {
  label: string;
  href: string;
}

/**
 * Design choices from Phase 2. Change one word to re-skin the whole site:
 *   palette: 'flux'    = Flux (near-black + lime/cyan/orange) | 'cobalt'  = Ink & Cobalt (zinc + blue)
 *            'emerald' = Slate & Emerald
 *   fonts:   'flux'    = Unbounded + Inter                    | 'grotesk' = Space Grotesk + DM Sans
 *            'plex'    = JetBrains Mono + IBM Plex Sans
 * Compare them side by side at /styleguide/ (run `npm run dev`).
 */
export interface DesignChoice {
  palette: 'cobalt' | 'emerald' | 'flux';
  fonts: 'grotesk' | 'plex' | 'flux';
}

export const design: DesignChoice = {
  palette: 'flux',
  fonts: 'flux',
};

/**
 * Navbar links. Homepage sections use "/#id" so they also work from other pages.
 * Keep it to 5–6 items: more than that wraps badly on tablets and is harder to scan.
 */
export const nav: NavItem[] = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Try it', href: '/#demos' },
  { label: 'Achievements', href: '/#achievements' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/#contact' },
];

export const site = {
  name: 'Lance Kyle F. Ebue',
  shortName: 'Lance', // used in compact spots like the navbar on phones
  title: 'Aspiring Software Engineer | BSIT-SE @ Aklan State University',
  /**
   * The four words that rotate in the hero ("Software that's clean. / readable. / ...").
   * Chosen to match the strengths this portfolio shows: OOP structure, accessible front-end,
   * testing, and code that stays easy to change.
   * Keep exactly four (the animation is timed for four).
   */
  heroWords: ['well-structured', 'accessible', 'tested', 'maintainable'] as const,
  // Hero value statement. DRAFT built from the strengths you listed; TODO: rewrite it in your
  // own voice. A good formula: what you build + how you build it + what you care about.
  tagline:
    'I build well-structured, object-oriented software and clean, accessible interfaces, one carefully broken-down problem at a time.',
  // TODO: 1–2 sentences, used for the meta description and link previews.
  description:
    'Portfolio of Lance Kyle F. Ebue, a BS Information Technology (Software Engineering) student at Aklan State University.',
  // Includes the base path (the repo is named Portfolio), with a trailing slash.
  url: 'https://noire-phi.github.io/Portfolio/',
  locale: 'en',

  education: {
    school: 'Aklan State University',
    degree: 'BS Information Technology, major in Software Engineering',
    yearLevel: '2nd year',
    expectedGraduation: 2029,
  },
  location: 'Aklan, Philippines', // TODO: confirm (town/city if you want it shown)

  // TODO: e.g. "Software engineering internship in 2027". Shown as a badge in the hero;
  // left empty = hidden.
  careerGoal: '',

  /**
   * Your three core strengths, shown in About and the hero's code card.
   * `icon` is a Lucide icon name (https://lucide.dev/icons).
   */
  focusAreas: [
    {
      title: 'Object-oriented programming',
      description:
        'Java and Python: classes, inheritance, polymorphism, encapsulation, interfaces and design patterns, including in game development.',
      icon: 'Boxes',
    },
    {
      title: 'Front-end UI design',
      description: 'HTML, CSS, JavaScript and React, with responsive and accessible layouts.',
      icon: 'PanelsTopLeft',
    },
    {
      title: 'Problem-solving',
      description:
        'Breaking problems into steps, choosing the right algorithm, and debugging methodically.',
      icon: 'Puzzle',
    },
  ],

  links: {
    github: 'https://github.com/Noire-Phi',
    linkedin: '', // TODO: your LinkedIn URL (left empty = hidden)
    facebook: 'https://www.facebook.com/lance.kyle.ebue.2024/',
    email: 'lancekyle.ebue@gmail.com',
    resumePdf: '/resume.pdf', // TODO: drop your PDF in public/resume.pdf (Phase 7)
  },

  // TODO: one line on when you can start, e.g. "Open to internships from June 2027".
  // Left empty = hidden.
  availability: '',
  // TODO: the roles you want, e.g. ['Front-end developer intern', 'Software engineering intern'].
  // Left empty = hidden.
  preferredRoles: [] as string[],

  // Formspree form ID from https://formspree.io. Safe to commit: it's public. While it's empty,
  // the contact form opens the visitor's email app with the message filled in (mailto).
  formspreeId: '', // TODO (optional)

  /**
   * Optional quotes, only REAL ones you have permission to publish. Empty = section hidden.
   * Example: { quote: "...", name: "Full Name", role: "Professor, Aklan State University" }
   */
  testimonials: [] as Testimonial[],

  /** Edit this list as you go; it powers the "Currently learning" strip in Skills (and the code card). */
  currentlyLearning: [
    // TODO: what you're studying right now, e.g. 'Spring Boot', 'Data Structures in Java'
  ] as string[],

  /**
   * Skill groups for the Skills section. A level above 'learning' needs `evidence`: a project,
   * certificate or contribution that is already on this site. The definitions shown on the site:
   *   learning    = studying it now
   *   comfortable = finished real training or project work with it
   *   shipped     = used it in a project people can open or download
   * An empty group (like Databases until you fill it) is hidden on the live site.
   */
  skills: [
    {
      title: 'Shipped and comfortable',
      icon: 'Wrench',
      description:
        'Shipped means used in a project you can open. Comfortable means finished real training or project work.',
      skills: [
        {
          name: 'Python',
          level: 'comfortable',
          icon: 'python',
          evidence: 'DICT Python Programming Essentials, 40h',
        },
        {
          name: 'React Native',
          level: 'comfortable',
          icon: 'react',
          evidence: 'Poultri app redesign (team prototype)',
        },
        {
          name: 'Node.js',
          level: 'comfortable',
          icon: 'nodedotjs',
          evidence: 'Poultri bridge server (team prototype)',
        },
        {
          name: 'Expo',
          level: 'comfortable',
          icon: 'expo',
          evidence: 'Poultri app redesign (team prototype)',
        },
        {
          name: 'HTML5',
          level: 'shipped',
          icon: 'html5',
          evidence: 'Focus Guardian, AetherForge demo, this site',
        },
        {
          name: 'CSS3',
          level: 'shipped',
          icon: 'css',
          evidence: 'Focus Guardian, AetherForge demo, this site',
        },
        {
          name: 'JavaScript',
          level: 'shipped',
          icon: 'javascript',
          evidence: 'Focus Guardian, AetherForge demo',
        },
        {
          name: 'TypeScript',
          level: 'shipped',
          icon: 'typescript',
          evidence: 'Focus Guardian, AetherForge',
        },
        { name: 'React', level: 'shipped', icon: 'react', evidence: 'Focus Guardian, AetherForge' },
        {
          name: 'Git & GitHub',
          level: 'shipped',
          icon: 'github',
          evidence: 'Focus Guardian repo with GitHub Actions; Poultri team repo',
        },
        { name: 'Vite', level: 'shipped', icon: 'vite', evidence: 'Focus Guardian, AetherForge' },
        {
          name: 'Vitest',
          level: 'shipped',
          icon: 'vitest',
          evidence: 'Focus Guardian, AetherForge',
        },
        { name: 'Astro', level: 'shipped', icon: 'astro', evidence: 'this site' },
        { name: 'Tailwind CSS', level: 'shipped', icon: 'tailwindcss', evidence: 'this site' },
        { name: 'Chart.js', level: 'shipped', icon: 'chartdotjs', evidence: 'Focus Guardian' },
        { name: 'MediaPipe', level: 'shipped', evidence: 'Focus Guardian' },
        { name: 'Zustand', level: 'shipped', evidence: 'AetherForge' },
        { name: 'Tauri', level: 'shipped', icon: 'tauri', evidence: 'AetherForge Windows release' },
        {
          name: 'GitHub Actions',
          level: 'shipped',
          icon: 'githubactions',
          evidence: 'Focus Guardian, this site',
        },
        {
          name: 'ESLint & Prettier',
          level: 'shipped',
          icon: 'eslint',
          evidence: 'Focus Guardian, AetherForge, this site',
        },
      ],
    },
  ] satisfies SkillGroup[],
} as const;

/** True once there is a way to reach you (a Formspree form or a public email). */
export const hasContact = Boolean(site.formspreeId || site.links.email);

/** Social links built from `site.links`, skipping any that are still empty. */
export const socialLinks: SocialLink[] = (
  [
    { label: 'GitHub', href: site.links.github, icon: 'github' },
    { label: 'LinkedIn', href: site.links.linkedin, icon: 'linkedin' },
    { label: 'Facebook', href: site.links.facebook, icon: 'facebook' },
    {
      label: 'Email',
      href: site.links.email ? `mailto:${site.links.email}` : '',
      icon: 'email',
    },
  ] satisfies SocialLink[]
).filter((link) => link.href !== '');
