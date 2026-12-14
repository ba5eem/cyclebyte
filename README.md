# Cyclebyte

[![Live Site](https://img.shields.io/badge/Live-cyclebyte.dev-111111)](https://cyclebyte.dev)
[![Azure Static Web Apps](https://img.shields.io/badge/Hosted-Azure%20Static%20Web%20Apps-0078D4?logo=microsoftazure&logoColor=white)](https://learn.microsoft.com/en-us/azure/static-web-apps/)
[![Azure Functions](https://img.shields.io/badge/API-Azure%20Functions%20(Node%2020)-0062AD)](https://learn.microsoft.com/en-us/azure/azure-functions/)

Website and serverless API for **[Cyclebyte](https://cyclebyte.dev)** — an independent one-engineer software studio building thoughtful apps, immersive web experiences, and legacy modernization projects.

## Repository Structure

```text
cyclebyte/
├── site/             # Production static site (deployed to Azure Static Web Apps)
│   ├── community/    # Cyclebyte for Good pro bono program (/community)
│   ├── sample/       # Interactive sample client portal & docs (Harbor Clinic)
│   └── img/          # Project preview screenshots
├── api/              # Azure Functions backend (Node 20)
│   └── src/functions/
│       ├── contact.js    # POST /api/contact (Resend email integration)
│       └── community.js  # POST /api/community (Cyclebyte for Good inquiries)
├── 01-blueprint/     # Design exploration: blueprint engineering drawing
├── 02-os/            # Design exploration: browser desktop OS
└── 03-loop/          # Design exploration: scroll-driven loop story
```

## Live Products

- **[Nouri](https://nouri.cyclebyte.dev)** — Native iOS food journal
- **[Matchroom](https://matchroom.cyclebyte.dev)** — Backgammon with AI opponents ([App Store](https://apps.apple.com/us/app/backgammon-ai-road-to-mastery/id6840949604))
- **[Conspectus](https://conspectus.cyclebyte.dev)** — On-demand IoT research infrastructure ([App Store](https://apps.apple.com/us/app/conspectus-by-cyclebyte/id6843213993))
- **[Spectavi](https://spectavi.cyclebyte.dev)** — Live 162 MHz ship radio to Augmented Reality
- **[Design Lab](https://design-lab.cyclebyte.dev)** — Interactive web design concept gallery
- **[Kinetics](https://kinetics.cyclebyte.dev)** — Open-source sports intelligence platform
- **[Elevé](https://eleve.cyclebyte.dev)** — Resume & job-description matcher
- **[Workshop](https://workshop.cyclebyte.dev)** — Three.js chain-reaction physics puzzle game

## Local Development

```bash
# Preview the static site
npx serve site

# Run the Azure Functions API locally
cd api
npm install
npm start
```

### Environment Variables (`api/`)

- `RESEND_API_KEY` *(required)* — API key for outbound contact/community emails
- `CONTACT_TO` / `CONTACT_FROM` *(optional)* — Recipient and sender overrides

## Contact

General inquiries: [hello@cyclebyte.dev](mailto:hello@cyclebyte.dev) · Portfolio: [baseem.dev](https://baseem.dev)
