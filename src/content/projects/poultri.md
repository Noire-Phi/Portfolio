---
title: Poultri
summary: 'Three-award team startup: on-site monitoring and environmental control for poultry farms, with ESP32 sensors and a mobile app.'
date: 2026-10-02 # the day the team placed 2nd at the 2026 RSTW startup competition (DOST Western Visayas)
categories: [mobile]
tech: [React Native, Expo, TypeScript, ESP32, Arduino, Node.js, Wokwi]
featured: true
order: 1
thumbnail: ./images/poultri.png
thumbnailAlt: 'Poultri design preview: three phone screens showing the House overview at 26.1°C, a 24-hour temperature history chart, and the Poultri Buddy helper.'
repoUrl: https://github.com/kyledelfin2006/poultri-startup
role: Product Analyst (team of 4)
---

<!--
Facts below come from the Poultri README and git history, the event photos, and the official
ASU-Kalibo announcements. Lance pitched at TechTalk only; he was not the team's pitcher at RSTW.

Paragraphs starting with "TODO:" or "[CONFIRM]" never appear on the site. A [CONFIRM] paragraph
is a drafted guess: if it's true, delete the "[CONFIRM] " marker and it goes live. If not,
rewrite or delete it.
-->

Poultri watches the air inside poultry houses. An ESP32 reads the sensors, and a phone shows the
readings. My team, Team AgriTech from Aklan State University–Kalibo, built it and won three awards
with it in October 2026.

## Problem

A poultry house can get too hot or too humid fast. Ammonia and carbon dioxide build up too. A
commercial farm has several houses, so staff need to know which one needs attention, and they need
to know quickly.

TODO: add what you learned about the problem while researching it as the team's product analyst
(for example, from talking to farmers or reading about poultry conditions).

## Who it is for

Commercial poultry farms. We started with layer farms. The app speaks to the farm staff who check
the houses each day.

[CONFIRM] Farm owners are the buyers. They want fewer losses from heat stress.

## The solution and my role

Poultri reads each house's temperature and humidity, shows them on a phone, and turns on a fan
when it gets too hot. The concept also covers ammonia and carbon dioxide, and on-site processing so
monitoring keeps running when the internet drops.

I was the Product Analyst on a team of four:

- **Aldrin Kyle Delfin**, Team Lead & System Architect
- **Nadah Isidro**, UI/UX Design
- **Lance Kyle Ebue**, Product Analyst
- **Ralph Xavier Macabante**, Software Developer

At Western Visayas TechTalk 2026 I pitched Poultri for the team and won Best Pitcher.

![TechTalk 2026 event graphic for Poultri in the Technology category, naming Lance Kyle F. Ebue of Aklan State University as the pitcher](./images/poultri-techtalk-pitcher.jpg)

After the competitions I redesigned the mobile app. I added the History, Buddy and Settings
screens, an SVG temperature chart, accessible color palettes and new copy.

TODO: describe your product-analyst work for the competition (requirements, market, the MVP scope)
in your own words.

## Architecture

The prototype has four parts. Only what we built is on the diagram; the ammonia and carbon dioxide
sensors are still part of the plan.

<figure class="not-prose my-8">
<svg viewBox="0 0 360 420" width="360" height="420" role="img" aria-labelledby="poultri-arch-title poultri-arch-desc" class="mx-auto h-auto w-full max-w-sm text-text" font-family="inherit">
<title id="poultri-arch-title">Poultri prototype architecture</title>
<desc id="poultri-arch-desc">A DHT22 sensor feeds an ESP32 running Arduino firmware. The ESP32 switches a fan relay at 32 degrees Celsius and sends readings over Wi-Fi every 2.5 seconds to a Node.js bridge on a laptop. The Wokwi simulator can send test readings to the same bridge. The React Native and Expo mobile app reads from the bridge.</desc>
<defs><marker id="poultri-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--color-accent-ink)"/></marker></defs>
<g fill="var(--color-surface-raised)" stroke="var(--color-border-strong)" stroke-width="1.5">
<rect x="10" y="10" width="160" height="60" rx="12"/>
<rect x="10" y="125" width="160" height="60" rx="12" stroke="var(--color-accent-ink)"/>
<rect x="200" y="125" width="150" height="60" rx="12"/>
<rect x="10" y="240" width="160" height="60" rx="12"/>
<rect x="200" y="240" width="150" height="60" rx="12" stroke-dasharray="5 4"/>
<rect x="10" y="350" width="160" height="60" rx="12"/>
</g>
<g fill="none" stroke="var(--color-accent-ink)" stroke-width="1.5">
<path d="M90 70V122" marker-end="url(#poultri-arrow)"/>
<path d="M170 155H197" marker-end="url(#poultri-arrow)"/>
<path d="M90 185V237" marker-end="url(#poultri-arrow)"/>
<path d="M200 270H173" stroke-dasharray="5 4" marker-end="url(#poultri-arrow)"/>
<path d="M90 300V347" marker-end="url(#poultri-arrow)"/>
</g>
<g fill="currentColor" font-size="14" font-weight="600" text-anchor="middle">
<text x="90" y="37">DHT22 sensor</text>
<text x="90" y="152">ESP32</text>
<text x="275" y="152">Fan relay</text>
<text x="90" y="267">Node.js bridge</text>
<text x="275" y="267">Wokwi simulator</text>
<text x="90" y="377">Mobile app</text>
</g>
<g fill="var(--color-text-muted)" font-size="11" text-anchor="middle">
<text x="90" y="56">temperature, humidity</text>
<text x="90" y="171">Arduino firmware (C++)</text>
<text x="275" y="171">on at 32 °C (demo)</text>
<text x="90" y="286">on a laptop</text>
<text x="275" y="286">test readings</text>
<text x="90" y="396">React Native + Expo</text>
<text x="100" y="215" text-anchor="start">Wi-Fi, every 2.5 s</text>
</g>
</svg>
<figcaption class="mt-3 text-center text-sm text-text-muted">The prototype. The dashed box is the simulator we use for repeatable tests.</figcaption>
</figure>

- **Sensor to phone through a local bridge.** The ESP32 sends a reading every 2.5 seconds. The app
  reads from the bridge, not from the ESP32.
- **Real control, labelled as a demo.** At 32°C the ESP32 switches the fan relay and the app asks
  staff to inspect the house. The app says 32°C is a demo threshold, not a farm setting.
- **Every reading shows its source.** The app tags each reading as sensor or simulator.

TODO: add the design decision you're proudest of, and why.

## Tech stack

| Area     | Choice                                                        |
| -------- | ------------------------------------------------------------- |
| Mobile   | React Native 0.86 with Expo 57, TypeScript                    |
| Hardware | ESP32 with a DHT22 temperature and humidity sensor, fan relay |
| Firmware | Arduino (C++)                                                 |
| Bridge   | Node.js server on a laptop                                    |
| Testing  | Wokwi ESP32 simulator for repeatable readings                 |

## Awards

- **2nd Place, Paindis-Indis IT Inobasyon: Student Startup Competition**, with a PHP 20,000 prize.
  DOST Western Visayas held it on 2 October 2026 at the ABL Sports Complex, Capitol Site, Kalibo,
  Aklan, during the Regional Science, Technology and Innovation Week (RSTW).
- **Best Pitcher** (me) and **Best Pitch Deck** (the team) at Western Visayas TechTalk 2026,
  "TechPoint: From What If to What's Next?", on 23 October at SM Iloilo Terminal Market, Iloilo
  City. Capiz State University (RAISE Program, Western Visayas) and UP Visayas' Technology Transfer
  and Business Development Office ran it during the 2026 Western Visayas Innovative Startup Fest.

## Results

The prototype works end to end. A physical sensor's readings show up live on a phone, and the
ESP32 switches the fan relay on its own.

TODO: add measured results if you have them (for example, how long a reading takes to reach the
phone, or how long the prototype ran without a fault). Only numbers you actually measured.

## Demo

TODO: add a short demo video or GIF. Put a GIF in src/content/projects/images/ and link it like
the screenshot below, or paste a YouTube link here.

## Screenshots

![Poultri design preview: Home, Temperature history and Poultri Buddy screens](./images/poultri.png)

TODO: add more screenshots (the History, Buddy and Settings screens you redesigned).

## What I learned

TODO: what did you learn? For example about analysing a real industry problem, pitching, or
working in a team.

[CONFIRM] Pitching taught me to start with the farmer's problem. Judges listened longer when I
did.

## What I would change

[CONFIRM] I would add the ammonia and carbon dioxide sensors. The prototype reads only
temperature and humidity.

[CONFIRM] I would test offline monitoring on a real farm. Our README still marks it as untested.
