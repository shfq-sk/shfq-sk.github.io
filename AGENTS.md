# Instructions for AI agents

One-page static portfolio built with Astro. No framework components, no client-side JavaScript, no CSS library.

## Layout

| Path | What it holds |
| --- | --- |
| `src/data/content.js` | All site content. Start here. |
| `src/pages/index.astro` | Page structure and `<head>` |
| `src/components/` | `Section`, `ProjectCard` (a native `<details>` element) and `Icon` (inline SVG line icons) |
| `src/styles.css` | All styling: near-solid panels (frosted glass on the menu only) over a smooth deep forest green gradient with a faint speckle, a soft sage accent, dark theme only; editorial styling with thin spaced capitals and hairlines; the headshot stays in color; the only font is Manrope, self-hosted via Fontsource |
| `.github/workflows/deploy.yml` | Build and deploy to GitHub Pages |

## Rules from the owner

- **Facts come only from the owner's resume and direct answers.** Never invent or exaggerate results, numbers, dates, skills or roles. If something is missing, ask.
- **Never commit the resume PDF** (or any PDF) without the owner's explicit OK. `.gitignore` blocks `*.pdf`.
- **Show a local preview and get the owner's OK before pushing.** A push to `main` publishes immediately.
- Leave out high school, high school jobs and volunteering. The one exception the owner asked for: Website Committee Volunteer, BABDC 2026.
- Experience holds roles with short bullets; Projects holds standalone builds with their own story and screenshots. Never repeat text between them: a role gets one line pointing to its project.
- Never link to the BABDC check-in app or its source repository, or include its keys, URLs or environment details. It handles real attendee data. Use only demo-data screenshots, and check that any QR code in one holds no real link or ID.
- BABDC 2027 is one project card: the website was built by a team of three (the owner is Website Team Lead), the check-in app by the owner alone, using Claude Code. Do not name teammates or write "CI/CD".
- Keep it fast to scan and good on phones.
- The public contact details are the email, LinkedIn, GitHub and Instagram in `content.js`. Do not add a phone number or street address.

## Check a change

1. `npm run build` must succeed.
2. `npm run preview`, then look at a phone width (about 375 px) and a desktop width, with a project card opened.
3. After an approved push, confirm the workflow run passed (`gh run watch`) and that <https://shfq-sk.github.io> shows the change.

## Keeping it current

- `profile.intro` says "Sophomore": revisit each school year.
- Dates ending in "Present" and ongoing projects: confirm with the owner before changing.
