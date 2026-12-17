# Instructions for AI agents

One-page static portfolio built with Astro. No framework components, no client-side JavaScript, no CSS library.

## Layout

| Path | What it holds |
| --- | --- |
| `src/data/content.js` | All site content. Start here. |
| `src/pages/index.astro` | Page structure and `<head>` |
| `src/components/` | `Section`, `ProjectCard` (a native `<details>` element) and `Icon` (inline SVG line icons) |
| `src/styles.css` | All styling: frosted "glass" panels over a smooth navy-to-graphite gradient with a faint speckle, one muted steel-blue accent, dark theme only; the headshot stays in color; fonts are Fraunces (headings) and Manrope (body), self-hosted via Fontsource |
| `.github/workflows/deploy.yml` | Build and deploy to GitHub Pages |

## Rules from the owner

- **Facts come only from the owner's resume and direct answers.** Never invent or exaggerate results, numbers, dates, skills or roles. If something is missing, ask.
- **Never commit the resume PDF** (or any PDF) without the owner's explicit OK. `.gitignore` blocks `*.pdf`.
- **Show a local preview and get the owner's OK before pushing.** A push to `main` publishes immediately.
- Leave out high school, high school jobs and volunteering.
- The tibial impactor redesign stays labeled as a student team project. No company logos, and keep the owner's own part (the strike cap model) distinct from the team's work.
- Keep it fast to scan and good on phones.
- The public contact details are the email, LinkedIn, GitHub and Instagram in `content.js`. Do not add a phone number or street address.

## Check a change

1. `npm run build` must succeed.
2. `npm run preview`, then look at a phone width (about 375 px) and a desktop width, with a project card opened.
3. After an approved push, confirm the workflow run passed (`gh run watch`) and that <https://shfq-sk.github.io> shows the change.

## Keeping it current

- `profile.intro` says "Sophomore": revisit each school year.
- Dates ending in "Present" and ongoing projects: confirm with the owner before changing.
