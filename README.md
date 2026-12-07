# Logistic Facilitators (LF) — Corporate Holding Group Website Demo

A modern, responsive, front-end-only corporate holding company demo built with zero external npm dependencies so it stays fast, clean, and effortless to maintain.

## Where to Edit Content

Open **`src/data/siteContent.js`** to swap in real company details without touching any HTML, CSS, or rendering code:
- Brand name, meta title, and demo banner (`meta`)
- Hero headline, description, and KPI metrics (`hero`)
- Holding group narrative and pillars (`groupOverview` & `holdingStructure`)
- Operating subsidiaries, photos, and services (`companies`)
- Standards and leadership profiles (`governance`)
- FAQs and contact details (`faqs` & `contact`)

Every placeholder item has `placeholder: true`. Change it to `false` as you replace each section, and set `meta.demoModeDefault = false` before going live.

## Run Locally on Windows (PowerShell)

Prerequisite: [Node.js 18+](https://nodejs.org/) installed.

```powershell
cd path\to\lf-group-website
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build & Verify

```powershell
npm run build
```

This validates `src/data/siteContent.js`, syntax-checks all JavaScript modules, verifies referenced assets exist, and outputs the production static site to `dist/`.

## Deploy to Vercel via GitHub

1. Push the folder to a GitHub repository.
2. In Vercel, click **Add New → Project** and import the repository.
3. Vercel automatically reads `vercel.json` (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.
