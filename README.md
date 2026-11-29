# CancerCompanion

A free, private, no-install web app for people with cancer and their support circle.

- **Symptom log** – track symptoms and severity to share with the care team
- **Medications** – daily checklist
- **Appointments** – with a list of questions to ask
- **Support circle** – tasks friends and family can take on
- **Ask AI (optional, off by default)** – chat with a local Ollama model or an OpenAI-compatible service you choose. Fixed safety rules run before the model; your logs are never sent. See `SAFETY_AND_PRIVACY.md` §3a
- **Backup / print** – export JSON, print a summary for the doctor

All data stays in the browser (`localStorage`). No server, no tracking. The only exception is the optional AI chat, which you must switch on and consent to.

## Test
`node tests/safety.test.js`

Languages: English and Македонски (switch top-right; auto-detected from the browser). Add more in `src/i18n.js`.

## Run
Open `index.html`, or `python3 -m http.server` and visit http://localhost:8000.

## Disclaimer
Not medical advice. It does not diagnose or treat anything.

## Ethics
See [ETHICS_CHARTER.md](ETHICS_CHARTER.md) for our principles, red lines and governance, and [SAFETY_AND_PRIVACY.md](SAFETY_AND_PRIVACY.md) for how we handle safety and data.

## Ideas
Reminders/notifications, translations, clinical-trial finder (clinicaltrials.gov API), accessibility audit.

## Deploy (GitHub Pages)
`.github/workflows/pages.yml` deploys on every push to `main`. One-time setup: repo **Settings → Pages → Source: GitHub Actions**. The site will be at https://ljupcho1982.github.io/CancerCure/
