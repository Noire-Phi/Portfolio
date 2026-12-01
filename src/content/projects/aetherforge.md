---
title: 'AetherForge: The Cold Hearth'
summary: 'A dark-fantasy crafting game: combine elements on an anvil, fill a 149-shelf Museum and rekindle a cold hearth. Free browser demo and a Windows release.'
date: 2026-11-16 # v1.0.0 release date, from the game's CHANGELOG
categories: [web]
tech: [React, TypeScript, Vite, Tauri, Zustand, Vitest, Rust]
featured: true
order: 2
thumbnail: ./images/aetherforge-title.png
thumbnailAlt: 'The AetherForge title screen: pixel art of a stone forge with a glowing salamander in the fireplace, beside the title and Begin, Load and Settings buttons.'
liveUrl: https://noire-phi.github.io/aetherforge-demo/
# No repoUrl on purpose: the game's source is proprietary. Only the compiled demo is public.
role: Creator and developer # TODO: confirm how you'd describe your role
---

<!--
Facts below come from the game's README, itch.io page, CHANGELOG and docs/ENGINE.md.
Sections marked TODO need your own words.
-->

AetherForge is a released game. Play the **[free demo](https://noire-phi.github.io/aetherforge-demo/)** in your browser
(prologue and chapter 1), or get the full game for Windows on
**[itch.io](https://noiredg.itch.io/aetherforge)**.

## Problem

The design goal was a complete crafting-and-discovery game rather than a prototype: a story told
over six chapters, a progression system, saves and settings, and a release people can download,
with a dark-fantasy mood and no hidden odds (every random roll shows its chances before you
spend anything).

TODO: add one or two sentences on why _you_ wanted to make this game. What inspired it?

## My Role

TODO: describe what you personally did (game design, story, programming, art direction,
testing, release).

## The game

You inherit a ruined forge in the cellars beneath Emberkeep. Its hearth is down to a single coal,
and a salamander named Smudge sits on it. Put two things on the anvil and strike: Fire and Water
make Steam, Earth and Fire make Charcoal. Every new discovery goes on a shelf in the Museum.

![The workbench: an element vault on the left, two items on the anvil, and Smudge giving advice](./images/aetherforge-workbench.png)

- **149 things to forge** across eight tiers, with a Museum shelf for each.
- **Six chapters of commissions** that pay in gold and Embers and move the story forward.
- **Eight collectors** who visit the Market each day, each after something different.
- **A 15-skill tree** (the Forgemaster's Ledger) across three branches.
- **Odds shown before you spend:** every roll displays its exact chances, with a pity counter.
- **Gold only.** Nothing in the game costs real money.

## Approach & OOP/Design Decisions

- **Game rules separate from the screen.** The rules live in `src/engine` as pure TypeScript,
  with no React in them. The engine is deterministic: random numbers come from a seeded
  generator, so a given seed always plays out the same way, which makes the rules testable.
- **Layers with enforced boundaries.** The code flows UI → store → engine. The store is the only
  code that calls the engine, and ESLint rules fail the build if the store imports React or the UI
  imports the platform layer. The architecture is checked by tooling, not just by discipline.
- **One interface, two implementations.** A platform layer (`storage`, fullscreen, file dialogs,
  quit) has the same interface for the browser and the desktop app. The code picks the web or
  Tauri version once at startup, so the game never needs to ask where it is running.
- **Saves that survive updates.** Saves are versioned with migrations, so a newer version of the
  game can still load an older save. There are three manual slots, backups, and export to a file.
- **A demo that can't leak the story.** The public demo is built from the same code with a
  separate mode, followed by a leak check, so later-chapter content never ships in it.
- **Room for expansions.** On the desktop version, drop an `.afpack` file in a folder and it loads
  at startup; removing it keeps your progress in it waiting.
- **Pixel art checked by code.** Every image's size, transparency and palette is tested on each
  test run.

![The Museum, with a shelf for every discovery](./images/aetherforge-museum.png)

TODO: add the design decision you're proudest of and why.

## Tech Stack

| Area      | Choice                                                                 |
| --------- | ---------------------------------------------------------------------- |
| App       | React 19, TypeScript, Vite 8, rendered in the DOM                      |
| State     | Zustand store between the UI and the rules engine                      |
| Desktop   | Tauri 2 (Rust shell), one portable `AetherForge.exe`, about 5 MB       |
| Testing   | Vitest with 100% line coverage enforced on the rules engine            |
| Quality   | ESLint with layer rules, Prettier, an art checker and a content report |
| Release   | itch.io with the `butler` tool; the demo is published to GitHub Pages  |
| Platforms | Windows 10/11 (full game); any modern browser (demo)                   |

## Challenges & How I Solved Them

The project went through a deliberate "break it, then fix it" QA pass, and these are some of the
real problems it found and fixed (from the game's engine notes):

- **A second launch of the desktop app** could run two copies at once. The app now uses
  Tauri's single-instance plugin: launching again focuses the running window instead.
- **A minimized window wasn't detected as hidden.** WebView2 doesn't report `document.hidden`
  when minimized, so the game now watches the window's resize and minimize state itself.
- **Expansion pack files are untrusted input.** The desktop layer refuses any pack name that
  isn't a plain `.afpack` file name, and checks a file's size before reading it. Storage keys are
  validated the same way before any call is made.

TODO: add the challenge _you_ found hardest and how you worked it out.

## Results / What I Learned

- **Shipped:** v1.0.0 on 16 November 2026 as a complete game, with a free playable demo.
- **Scale:** about 167 commits in three weeks and 48 test files; the game rules are at 100%
  coverage.
- **Quality bar:** it runs offline with bundled fonts, supports every key being rebound, has
  volume per sound layer, a reduced-motion switch and autosave.

![A Legendary discovery reveal](./images/aetherforge-legendary-reveal.png)

TODO: what did you learn? For example about structuring a larger codebase, testing game rules,
or shipping a release.

## Screenshots

![The AetherForge cover: a salamander in the forge fireplace](./images/aetherforge.png)

![The Cinder Guild](./images/aetherforge-guild.png)
