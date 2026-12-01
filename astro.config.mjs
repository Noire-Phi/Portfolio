// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { hideTodos } from './src/lib/hide-todos.mjs';

// https://astro.build/config
export default defineConfig({
  // The repo is named Portfolio, so GitHub Pages serves it at https://noire-phi.github.io/Portfolio/
  // (only a repo named <user>.github.io gets the bare domain). `base` is that sub-path; internal
  // links go through withBase() in src/lib/url.ts so they carry it too.
  site: 'https://noire-phi.github.io',
  base: '/Portfolio/',

  // Static output = plain HTML files, which is exactly what GitHub Pages can host.
  output: 'static',

  // "/projects/focus-guardian/" style URLs, matching how GitHub Pages serves folders.
  trailingSlash: 'always',

  // Code fences in Markdown (blog posts, case studies) use the same light/dark theme pair as
  // the hero's code card. defaultColor:false writes both colors on every token, and
  // global.css picks one from our own data-theme, so code follows the theme toggle.
  markdown: {
    // Astro 7's Markdown processor, with one plugin that strips notes to self ("TODO:"
    // paragraphs, HTML comments, and headings left empty by them) from published pages.
    processor: satteri({ hastPlugins: [hideTodos] }),
    shikiConfig: {
      themes: { light: 'github-light-default', dark: 'github-dark-default' },
      defaultColor: false,
    },
  },

  integrations: [
    react(),
    mdx(),
    // The styleguide is a tool for you, not a page for recruiters, so keep it out of search.
    sitemap({ filter: (page) => !page.includes('/styleguide/') }),
  ],

  // Astro's Fonts API downloads Google Fonts at BUILD time and serves them from your own
  // domain. Visitors never contact Google (faster + more private), and Astro generates
  // size-matched fallback fonts so text doesn't jump when the real font loads (less CLS).
  // Variable fonts: "400 700" means one file covers every weight in that range.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Space Grotesk',
      cssVariable: '--font-space-grotesk',
      weights: ['500 700'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'DM Sans',
      cssVariable: '--font-dm-sans',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Unbounded',
      cssVariable: '--font-unbounded',
      weights: ['500 700'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['400 600'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-ibm-plex-sans',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: ['400 700'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],

  // Tailwind v4 runs as a Vite plugin; its config lives in src/styles/global.css.
  vite: {
    plugins: [tailwindcss()],
  },
});
