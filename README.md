<div align="center">

# ◐ Cyclebyte

**A one-engineer software studio: mobile apps, web, cloud and legacy modernization.**

[![Live site](https://img.shields.io/badge/live-cyclebyte.dev-111216?style=flat-square)](https://cyclebyte.dev)
[![Deploy](https://img.shields.io/github/actions/workflow/status/ba5eem/cyclebyte/azure-static-web-apps.yml?branch=claude%2Flucid-allen-ebio6s&style=flat-square&label=deploy)](https://github.com/ba5eem/cyclebyte/actions/workflows/azure-static-web-apps.yml)
[![Azure Static Web Apps](https://img.shields.io/badge/hosted-Azure%20Static%20Web%20Apps-0078D4?style=flat-square&logo=microsoftazure&logoColor=white)](https://learn.microsoft.com/azure/static-web-apps/)
[![Azure Functions](https://img.shields.io/badge/API-Azure%20Functions%20·%20Node%2020-0062AD?style=flat-square)](https://learn.microsoft.com/azure/azure-functions/)

[Website](https://cyclebyte.dev) · [Engineering](https://cyclebyte.dev/engineering) · [Apps](https://cyclebyte.dev/apps) · [Cyclebyte for Good](https://cyclebyte.dev/community) · [Sample portal](https://cyclebyte.dev/sample/portal.html)

</div>

---

This repository holds the **cyclebyte.dev** website and its small serverless API. The site is hand-written HTML and CSS with no framework and no build step. It supports light and dark mode, and the core content works without JavaScript.

## What's on the site

| Page | Path | What it is |
| --- | --- | --- |
| **Home** | [`/`](https://cyclebyte.dev) | Services, live projects, the Cyclebyte Experience, process, tech stack and the contact form |
| **Engineering** | [`/engineering`](https://cyclebyte.dev/engineering) | The engineering philosophy and the 14-step, multi-model development cycle |
| **Apps** | [`/apps`](https://cyclebyte.dev/apps) | Free iOS apps: no ads, no tracking, no in-app purchases |
| **Cyclebyte for Good** | [`/community`](https://cyclebyte.dev/community) | Pro bono program for nonprofits, researchers, educators and community groups |
| **Sample project** | [`/sample`](https://cyclebyte.dev/sample/portal.html) | A clickable sample client project with an app, progress portal, issue tracker and docs (made-up data) |

## How the work gets built

Every project runs through a milestone-based cycle where different AI models have distinct jobs, and an engineer makes every decision:

```text
 Idea ─► ChatGPT refines ─► Claude Duet researches ─► Engineer + ChatGPT challenge the plan
                                                              │
        ┌─────────────────────────────────────────────────────┘
        ▼
 ┌─ Milestone loop ─────────────────────────────────────────────────────────┐
 │  Claude Code builds ─► Gemini audits ─► Engineer reviews ─►              │
 │  ChatGPT audits ─► Engineer reviews ─► Claude Code resolves ─► sign-off  │
 └──────────────────────────────── ↺ next milestone ───────────────────────┘
        ▼
 Final architecture & security audit (ChatGPT) ─► Engineer decides ─► Claude Code resolves ─► Done
```

Findings are filed as GitHub issues, every change is tested in CI (unit and Playwright), and nothing is accepted automatically. The full story, with the reasoning behind each step, is on the **[Engineering page](https://cyclebyte.dev/engineering)**.

## Live products

| Product | What it does | Links |
| --- | --- | --- |
| **Nouri** | A food journal where every meal becomes a shape | [Site](https://nouri.cyclebyte.dev) · [App Store](https://apps.apple.com/us/app/nouri-by-cyclebyte/id6846930363) |
| **Matchroom** | Offline backgammon with 100 fictional opponents | [Site](https://matchroom.cyclebyte.dev) · [App Store](https://apps.apple.com/us/app/backgammon-ai-road-to-mastery/id6840949604) |
| **Conspectus** | On-demand research infrastructure for sensor and IoT field experiments | [Site](https://conspectus.cyclebyte.dev) · [App Store](https://apps.apple.com/us/app/conspectus-by-cyclebyte/id6843213993) |
| **Spectavi** | Ship radio (AIS) decoded on a Raspberry Pi, shown in augmented reality | [Site](https://spectavi.cyclebyte.dev) |
| **Design Lab** | A collection of working website designs | [Site](https://design-lab.cyclebyte.dev) |
| **Kinetics** | Open-source sports intelligence for school and amateur teams *(in development)* | [Site](https://kinetics.cyclebyte.dev) · [GitHub](https://github.com/ba5eem/kinetics) |
| **Elevé** | Builds a tailored résumé from a job description, on your device *(TestFlight)* | [Site](https://eleve.cyclebyte.dev) |
| **Borderless** | Tracks who's hiring at remote-first companies, month by month *(in development)* | [Site](https://borderless.cyclebyte.dev) · [GitHub](https://github.com/ba5eem/borderless) |
| **Baseem** | The happiness engine, an npm package since 2017 | [Playground](https://ba5eem.github.io/baseem/) · [GitHub](https://github.com/ba5eem/baseem) |
| **Workshop** | A chain-reaction puzzle game: build machines to guide the ball home | [Site](https://workshop.cyclebyte.dev) |

## Repository layout

```text
cyclebyte/
├── site/                     # Production site (deployed to Azure Static Web Apps)
│   ├── index.html            # Home page
│   ├── engineering/          # /engineering: engineering philosophy and cycle
│   ├── apps/                 # /apps: free iOS apps
│   ├── community/            # /community: Cyclebyte for Good
│   ├── sample/               # Sample client project: app, portal, issues, docs
│   └── img/                  # Project screenshots (960×600)
├── api/                      # Azure Functions (Node 20)
│   └── src/functions/
│       ├── contact.js        # POST /api/contact   → email via Resend
│       └── community.js      # POST /api/community → email via Resend
├── .github/workflows/        # Deploy to Azure Static Web Apps
└── 01-blueprint/ 02-os/ 03-loop/ v2/ v3/ v4/   # Earlier design explorations (not deployed)
```

## Running it locally

```bash
# Static site
npx serve site
```

```bash
# API (needs Azure Functions Core Tools)
cd api
npm install
func start
```

**API settings:** set `RESEND_API_KEY` (required). `CONTACT_TO` and `CONTACT_FROM` are optional overrides. The sending domain must be verified in Resend. Both forms include a honeypot field for spam and fall back to an email link if sending fails.

## Deployment

A push to `claude/lucid-allen-ebio6s` runs the [deploy workflow](.github/workflows/azure-static-web-apps.yml), which uploads `site/` and `api/` to Azure Static Web Apps. It needs the `AZURE_STATIC_WEB_APPS_API_TOKEN` secret.

## Contact

New projects and questions: **[hello@cyclebyte.dev](mailto:hello@cyclebyte.dev)**
Résumé: [baseem.dev](https://baseem.dev) · GitHub: [@ba5eem](https://github.com/ba5eem) · Open to full-time roles.
