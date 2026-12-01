---
title: Focus Guardian
summary: A study timer that uses your webcam to notice when you look away, pick up your phone or slouch, without the video ever leaving your computer.
date: 2026-10-30 # v1.0.0 release date, from the project's CHANGELOG
categories: [web]
tech: [React, TypeScript, Vite, MediaPipe, Chart.js, Vitest, GitHub Actions]
featured: true
order: 3
thumbnail: ./images/focus-guardian.png
thumbnailAlt: Focus Guardian logo, a shield with a target, next to the tagline "A study timer that notices when you look away, pick up your phone or slouch."
liveUrl: https://noire-phi.github.io/focus-guardian/
repoUrl: https://github.com/Noire-Phi/focus-guardian
role: Solo developer # TODO: confirm
---

<!--
The facts below come from the project's README and CHANGELOG. The sections marked TODO need
your own words: only you know why you built it, what was hard, and what you learned.
-->

## Problem

Pomodoro timers count time, but they can't tell whether that time was actually spent
focused. Focus Guardian adds a check for the three things that quietly break a study
session: looking away, picking up a phone, and slouching. It does this with the webcam,
without the video ever leaving the computer.

TODO: add one or two sentences on why _you_ wanted this. What kept breaking your focus?

## My Role

TODO: describe what you did (planning, design, detection logic, testing, deployment).

## Approach & OOP/Design Decisions

- **Rules as plain, tested functions.** Timer rules, the focus score and storage live in
  `utils/` as pure functions, so they can be tested without a browser or camera. Hooks connect
  them to React, and components only display.
- **Detection on the device.** MediaPipe runs in the browser: face direction about five times
  a second, and every ~600 ms either the phone detector or the pose model, taking turns so no
  single check makes the page stutter.
- **Forgiving thresholds.** Looking away has to last 5 seconds before an alert (posture: 20
  seconds), and you have to be back for a second to clear it, so brief glances don't count.
- **Calibration over guesswork.** Study modes (Screen, Book/Paper, Mixed) record where your
  screen and book are, so looking down at your notes still counts as focused.
- **Privacy by design.** Only numbers (sessions, settings, calibration angles) are stored, in
  `localStorage`, versioned, with backups of anything it can't read.

TODO: add the design decision you're proudest of, and why you made it.

## Tech Stack

| Area      | Choice                                                                      |
| --------- | --------------------------------------------------------------------------- |
| App       | React 19, TypeScript, Vite                                                  |
| Detection | MediaPipe Tasks Vision: Face Landmarker, Object Detector, Pose Landmarker   |
| Charts    | Chart.js                                                                    |
| Storage   | `localStorage`, versioned                                                   |
| Testing   | Vitest and Testing Library (367 tests, about 97% line coverage, per README) |
| Quality   | ESLint, Prettier, GitHub Actions on every push                              |
| Hosting   | GitHub Pages, deployed automatically when `main` passes its checks          |

## Challenges & How I Solved Them

TODO: pick one or two real problems. For example: keeping the page smooth while running three
detection models, or making "looking at your book" not count as distracted. For each, say what
went wrong, what you tried, and what worked.

## Results / What I Learned

- Released v1.0.0 on 30 October 2026, live on GitHub Pages.
- Usable by keyboard and screen reader, with every sound also shown on screen.

TODO: what did you learn? Be specific (a concept, a tool, a habit).

Next steps listed in the README include moving detection into a Web Worker, tuning thresholds
on real people, and data export/import.

## Screenshots

<!-- TODO: add screenshots next to this file, e.g. ./images/focus-guardian-dashboard.png:
![Dashboard with a daily focus score and an 8-week trend](./images/focus-guardian-dashboard.png)
-->
