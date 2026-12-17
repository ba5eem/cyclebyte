# Cyclebyte

Cyclebyte is a one-engineer software studio (the repo owner). Use "I", not "we/team", in site copy.

## Contact emails (reference only)
Show only hello@cyclebyte.dev on public sites. support@ and admin@ are for reference, not for display.
- hello@cyclebyte.dev: new projects and general questions
- support@cyclebyte.dev: support for live projects
- admin@cyclebyte.dev: billing and accounts

## Facts for copy
- Issue response: within 3 days. Inquiry replies: within 3 days (stated on the site).
- Optional services (analytics, cloud hosting, maintenance) are paid add-ons, not monthly.
- Cloud: AWS, Azure, GCP, DigitalOcean.
- Specialty: legacy modernization.
- Does not know Kotlin; don't list it.
- Code lives in the owner's private GitHub during a project; the client can get access and the repo is handed over on completion.
- AI-assisted development (say "AI", not "Claude", in client-facing copy); only with the client's OK (checkbox on the contact form, unticked by default). Don't claim "I review every change": code review is targeted; every change is tested (unit + Playwright in GitHub Actions CI) and independently audited, and the owner makes every decision.
- Live projects (on *.cyclebyte.dev unless noted), in display order: nouri, matchroom, conspectus, spectavi, design-lab, kinetics (live demo, still in development; GitHub ba5eem/kinetics), eleve, borderless (in development; GitHub ba5eem/borderless), baseem (npm package from 2017, https://ba5eem.github.io/baseem/ set via the PJ entry's 7th field; GitHub button via the 8th), workshop (last). When the card count leaves one card alone on the last row, the first card (flagship) is shown wide instead.
- App Store: Nouri https://apps.apple.com/us/app/nouri-by-cyclebyte/id6846930363 ; Matchroom https://apps.apple.com/us/app/backgammon-ai-road-to-mastery/id6840949604 ; Conspectus https://apps.apple.com/us/app/conspectus-by-cyclebyte/id6843213993 ; Elevé coming soon (in TestFlight) ; Kinetics iOS app coming soon ; Borderless iOS app coming soon. Set in the STORE map in site/index.html.
- Personal site / résumé: https://baseem.dev · GitHub: https://github.com/ba5eem

## Deploy
- `site/` deploys to Azure Static Web Apps on push to `claude/lucid-allen-ebio6s` (.github/workflows/azure-static-web-apps.yml, secret AZURE_STATIC_WEB_APPS_API_TOKEN).

## Site structure
- Main page section order: hero, work, services, experience, about, process (stack in a collapsed details), contact. Sticky top bar with a mobile menu; services, steps, stack and form chips are static HTML (page works without JS).
- Design critiques live in `.impeccable/critique/` (local only); open findings needing owner content are tracked in GitHub issues.
- Light/dark mode: `data-theme` on <html>, stored in localStorage `cb-theme`, defaults to the system setting.
- Favicon: site/favicon.svg (+ favicon.png, apple-touch-icon.png).
- Sample docs (`site/sample/docs.html`) walk through the sample app using screenshots in `site/sample/shots/`; deep links like `app.html#time` open a given screen. Re-capture the shots if the app changes.
- `site/sample/`: clickable sample client project (Harbor Clinic): app, portal, issues, docs. Made-up data, labelled SAMPLE.
- `site/img/`: screenshots of the live projects (1280x800 captures, saved at 960x600).

## Cyclebyte for Good (site/community/index.html, served at /community)
- Pro bono program for nonprofits, university researchers, educators and community organizations. Tagline: "Building technology for people making a difference."
- Selected projects get free development in exchange for permission to showcase the work, a testimonial and a small "Built with Cyclebyte" credit.
- AI-assisted development is required for these projects; there is no opt-out on the form.
- Open worldwide; never state geographic preferences. Selection is at Cyclebyte's discretion (feasibility, availability, community impact).
- Showcase: the SHOWCASE array in the page script; empty until real projects finish. Never add made-up projects, testimonials or impact numbers.
- Form POSTs JSON to `/api/community` (api/src/functions/community.js, same Resend settings as the contact form). Linked from the main page footer and contact section.
- Use absolute paths (/favicon.svg, /api/...) on this page.

## Cyclebyte Apps (site/apps/index.html, served at /apps)
- Lists the iOS apps by stage: On the App Store (Nouri, Conspectus, Matchroom/backgammon), In development (Elevé in TestFlight, Borderless, Kinetics), Coming soon (reading for kids, nature tracker, recipes; unnamed).
- The promise: free, no personal details asked for and no data sold (Conspectus and Kinetics do send sensor data like location and heart rate, by design, only to the project using them; never claim "no data collected"), no tracking, no AI (Borderless: "No AI required"; an optional MCP/AI-assistant job search exists), no ads, no in-app purchases.
- App cards are static HTML (no JS needed). Linked from the main page top bar, hero nav and footer. Use absolute paths on this page.

## Engineering (site/engineering/index.html, served at /engineering)
- The owner's engineering philosophy and 14-step cycle. Roles: ChatGPT (product refinement high, plan debate medium, milestone audit high, final architecture/security audit Ultra), Claude Duet (deep research), Claude Code (implementation, fixes), Gemini (milestone audit, medium), GitHub (issues filed by models and the owner, CI), Engineer (direction, milestones, reviews every finding, decides).
- Steps 5–11 loop per milestone (two independent audits, human review, Claude resolves accepted issues); steps 12–14 are the once-only final audit.
- Copy on this page uses "the engineer", not "I" (owner's choice for this page only).
- The swimlane diagram is static HTML generated as grid items; the sample audit issue list is labelled SAMPLE. Linked from the main page top bar, hero nav, Process box and footer, and from the Community page.

## Engineering research (site/engineering/research/index.html, served at /engineering/research/)
- "The research behind the method": 10 papers grouped by 7 principles (model diversity, independent verification, human oversight, specification first, feedback loops, security & architecture, counter-evidence), mapped to the 14 steps. Linked from the Engineering hero, top bar, #research section and footer.
- Data lives in tools/research/papers.mjs (PAPERS, GROUPS, STEPS, KEY). After editing, run `node tools/research/build.mjs`; it rewrites only the `<!-- gen:NAME -->` regions in the research page and the #research tiles on /engineering. Pages stay static HTML.
- Summaries and figures come from each paper's abstract; keep the authors' qualifications and the counter-evidence section. Never add a paper, number or claim that isn't in the source. Same voice as /engineering ("the engineer").

## Contact form
- The form POSTs JSON to `/api/contact` (Azure Functions, Node 20, code in `api/`), which emails hello@cyclebyte.dev via Resend.
- Azure app settings: RESEND_API_KEY (required), CONTACT_TO, CONTACT_FROM (optional). cyclebyte.dev must be verified in Resend.
- Spam: hidden honeypot field `website`. On failure the form shows a mailto fallback link.
