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
Sections marked TODO need your own words.
-->

Team AgriTech from Aklan State University–Kalibo built Poultri and won three awards with it in
October 2026:

- **2nd Place, Paindis-Indis IT Inobasyon: Student Startup Competition**, with a PHP 20,000 prize.
  DOST Western Visayas held the competition on 2 October at the ABL Sports Complex, Capitol Site,
  Kalibo, Aklan, during the 2026 Regional Science, Technology and Innovation Week (RSTW).
- **Best Pitcher** (me) and **Best Pitch Deck** (the team) at Western Visayas TechTalk 2026,
  "TechPoint: From What If to What's Next?", on 23 October at SM Iloilo Terminal Market, Iloilo
  City. Presenters pitched ten agri-aqua technologies to stakeholders there. Capiz State University
  (Regional Lead of the RAISE Program in Western Visayas) and UP Visayas' Technology Transfer and
  Business Development Office ran it as part of the 2026 Western Visayas Innovative Startup Fest.

## Problem

A commercial poultry farm has to catch changes in each house's temperature, humidity, ammonia and
carbon dioxide fast, and know which house needs attention. Poultri is a proposed on-site monitoring
and environmental-control system for these farms, starting with layer farms.

TODO: add what you learned about the problem while researching it as the team's product analyst
(for example, from talking to farmers or reading about poultry conditions).

## My Role

I was the Product Analyst on a team of four:

- **Aldrin Kyle Delfin**, Team Lead & System Architect
- **Nadah Isidro**, UI/UX Design
- **Lance Kyle Ebue**, Product Analyst
- **Ralph Xavier Macabante**, Software Developer

At Western Visayas TechTalk 2026 I pitched Poultri for the team and won **Best Pitcher**.

![TechTalk 2026 event graphic for Poultri in the Technology category, naming Lance Kyle F. Ebue of Aklan State University as the pitcher](./images/poultri-techtalk-pitcher.jpg)

After the competitions I redesigned the mobile app's interface: new History, Buddy and Settings
screens, an SVG temperature chart, accessible color palettes and rewritten copy.

TODO: describe your product-analyst work for the competition (requirements, market, the MVP scope)
in your own words.

## Approach & Design Decisions

- **Sensor to phone through a local bridge.** An ESP32 with a DHT22 sensor sends temperature and
  humidity over Wi-Fi every 2.5 seconds to a small Node.js bridge on a laptop. The mobile app reads
  from that bridge.
- **Real control, labelled as a demo.** At 32°C the ESP32 switches a physical fan relay and the app
  asks staff to inspect the house. The app tells you that 32°C is a demo threshold, not a farm
  setting.
- **Every reading shows its source.** The app tags each reading as coming from the physical sensor
  or from the Wokwi simulator, which the team uses for repeatable tests.
- **Offline monitoring (planned).** The concept calls for on-site processing so monitoring keeps
  running during internet outages. The README marks this as untested.

TODO: add the design decision you're proudest of, and why.

## Tech Stack

| Area     | Choice                                                        |
| -------- | ------------------------------------------------------------- |
| Mobile   | React Native 0.86 with Expo 57, TypeScript                    |
| Hardware | ESP32 with a DHT22 temperature and humidity sensor, fan relay |
| Firmware | Arduino (C++)                                                 |
| Bridge   | Node.js server on a laptop                                    |
| Testing  | Wokwi ESP32 simulator for repeatable readings                 |

## Challenges & How I Solved Them

TODO: pick one or two real problems from the competition or the redesign and explain how the team
worked through them.

## Results / What I Learned

- Three awards in two competitions within one month (listed at the top of this page).
- A working prototype: live readings from a physical sensor on a phone, and a fan relay the ESP32
  switches on its own.

TODO: what did you learn? For example about analysing a real industry problem, pitching, or
working in a team.

## Screenshots

![Poultri design preview: Home, Temperature history and Poultri Buddy screens](./images/poultri.png)
