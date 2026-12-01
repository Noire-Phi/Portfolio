---
title: Poultri
summary: 'Three-time award-winning team startup: an on-site monitoring and environmental-control system for poultry farms, with ESP32 sensors and a mobile app.'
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
Facts below come from the Poultri README and git history; the award from the event photos and the
official ASU-Kalibo announcement.
Sections marked TODO need your own words.
-->

Poultri won three awards in October 2026:

- **Best Pitcher** (me) and **Best Pitch Deck** (Team AgriTech) at Western Visayas TechTalk 2026,
  "TechPoint: From What If to What's Next?", on 23 October 2026 at SM Iloilo Terminal Market,
  Iloilo City. Ten agri-aqua technologies were pitched to stakeholders. It was part of the 2026
  Western Visayas Innovative Startup Fest, organized by Capiz State University (Regional Lead of the
  RAISE Program in Western Visayas) with UP Visayas' Technology Transfer and Business Development
  Office. I was the team's pitcher.
- **2nd Place, Paindis-Indis IT Inobasyon: Student Startup Competition**, organized by DOST Western
  Visayas on 2 October 2026 as part of the 2026 Regional Science, Technology and Innovation Week
  (RSTW) in Western Visayas, held at the ABL Sports Complex, Capitol Site, Kalibo, Aklan.

We competed as Team AgriTech from Aklan State University–Kalibo.

## Problem

Commercial poultry farms need to notice changing conditions in a house (temperature, humidity,
ammonia, carbon dioxide) quickly, and know which house needs attention. Poultri is a proposed
on-site monitoring and environmental-control system for those farms, starting with layer farms.

TODO: add what you learned about the problem while researching it as the team's product analyst
(for example, from talking to farmers or reading about poultry conditions).

## My Role

I was the team's **Product Analyst** and its **pitcher**, on a team of four:

- **Aldrin Kyle Delfin**, Team Lead & System Architect
- **Nadah Isidro**, UI/UX Design
- **Lance Kyle Ebue**, Product Analyst
- **Ralph Xavier Macabante**, Software Developer

I presented Poultri at Western Visayas TechTalk 2026, where I won **Best Pitcher**.

After the competitions I also redesigned the mobile app's interface: new History, Buddy and
Settings screens, an SVG temperature chart, accessible color palettes, and a copy pass.

TODO: describe your product-analyst work for the competition (requirements, market, pitch,
the MVP scope) in your own words.

## Approach & Design Decisions

- **Sensor to phone, through a local bridge.** An ESP32 with a DHT22 sensor sends temperature and
  humidity every 2.5 seconds over Wi-Fi to a small Node.js bridge on a laptop, and the mobile app
  reads from that bridge.
- **Real control, clearly labelled as a demo.** At a demo threshold of 32°C the ESP32 switches a
  physical fan relay and the app asks staff to inspect the house. The threshold is a demo choice,
  not a farm setting, and the app says so.
- **Honest data sources.** Every reading shows whether it came from the physical sensor or the
  Wokwi simulator, which is used for repeatable tests.
- **Built to keep working offline (planned).** The concept plans on-site processing so monitoring
  continues during internet outages; the README marks this as untested.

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

- **2nd Place** in the DOST Western Visayas student startup competition at the 2026 RSTW
  (2 October 2026), with a PHP 20,000 prize.
- **Best Pitcher** (individual) and **Best Pitch Deck** (team) at Western Visayas TechTalk 2026
  (23 October 2026).

![TechTalk 2026 event graphic for Poultri in the Technology category, naming Lance Kyle F. Ebue of Aklan State University as the pitcher](./images/poultri-techtalk-pitcher.jpg)

- A working prototype: physical sensor readings on a phone, with a real fan relay.

TODO: what did you learn? For example about analysing a real industry problem, pitching, or
working in a team.

## Screenshots

![Poultri design preview: Home, Temperature history and Poultri Buddy screens](./images/poultri.png)
