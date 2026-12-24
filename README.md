# Ahmed Temimi — Portfolio

Personal portfolio website of **Ahmed Temimi**, Junior QA Analyst / Manual
Software Tester and Junior Full-Stack Developer based in Montréal, Québec.
Bilingual French/English, dark/light themes, fully responsive.

## Features

- Hero with key figures (42 manual test cases, 52 Postman requests, 7 REST APIs)
- About, skills (Manual QA / Development / Methods), projects, experience
  timeline, education, contact
- Six GitHub projects linked, including HelpDesk Pro (labelled in development)
- FR/EN language toggle with full dictionary, persisted in `localStorage`
- Dark/light theme toggle respecting `prefers-color-scheme`
- Static export — no server required

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # static export to out/
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. On [vercel.com](https://vercel.com): **Add New → Project** and import the repo.
3. **Root Directory**: leave as the repository root (the Next.js app is at the top level).
4. Framework preset: **Next.js** (auto-detected; `vercel.json` is included).
5. No environment variables needed. Click **Deploy**.

Every push to `main` redeploys automatically.

## Content honesty note

All content comes from Ahmed's CVs: manual QA and API testing with Postman,
full-stack development with TypeScript and C#/.NET. No test-automation claims
are made anywhere on the site, matching his professional experience. Phone
number and home address are intentionally not published.

## Author

Ahmed Temimi — Montréal, Québec
[GitHub](https://github.com/ahmeddtemimi) · [LinkedIn](https://linkedin.com/in/ahmed-temimi)
