# Project status

Last updated: 2026-12-21

This file is the hand-over between sessions. It describes what is true now, not the history (git log has that). Keep it to about one page. Rewrite it at the end of every session (`/wrap-up`). Never put passwords, secrets or NDA details here.

## Last session (2026-12-17 to 2026-12-21)

- First local session. Read the whole project and compared it with the plan. No code changed.
- Agreed to work on branches and check Vercel previews before merging.
- Set up this file, the session rules in CLAUDE.md, and the `/wrap-up` command (branch `setup-session-notes`).
- Unfinished: nothing.

## Current state

- Working starter app, deployed from `main` to the owner's custom domain on Vercel.
- Placeholder content: name ("Your Name", in two places in `messages/en.json`: `Site.name` and `Home.heroLine1`), intro, About text, email and LinkedIn in `src/lib/site.ts`.
- Two sample case studies (`sample-public`, `sample-protected`). To be replaced with real ones.
- Colors in `src/app/globals.css` and the Geist font are placeholders until the Figma design exists.
- No `public/` folder yet. Create it when the first image is added.
- Owner has 1–2 real case studies ready and wants 3–4 at launch.

## Decisions (don't reopen unless the owner asks)

- **Stack:** Next.js 16 (App Router, Cache Components), TypeScript, Tailwind v4, MDX, Motion, next-themes, next-intl. Set up 2026-12-07.
- **Password:** only NDA case studies are locked (`protected: true`). Visitors are remembered for 30 days with a cookie. The rest of the site is public.
- **Language:** English only for now. Routes live under `/en/` so German can be added later.
- **Color mode:** light and dark, starting from the visitor's system setting, with semantic color tokens.
- **Animations:** only three (hero intro, project card hover, case study scroll reveals). Reduced motion is respected.
- **Contact:** email and LinkedIn links only, no form.
- **No analytics**, so no cookie banner is needed. **No chatbot** for now (maybe later, as its own case study).
- **Workflow:** every change on a branch; the owner checks the Vercel preview and decides when to merge to `main`. Reason: `main` deploys straight to the live site.

## Open items

1. Design colors, type, spacing and key pages in Figma, then turn them into tokens. (A Figma connector may be used to pull variables.)
2. Replace placeholder text and the sample case studies with real content.
3. Check whether an Impressum and privacy policy are needed (owner is based in Germany).
4. Add link-preview images for the home page and public case studies.

Small issues found in the code, not yet fixed:

- The theme toggle only switches Light/Dark. After one click there is no way back to "follow system". Ask the owner whether to add a "System" option.
- `ThemeToggle` has a CSS color transition without a `motion-reduce:` variant, which breaks the rule in CLAUDE.md.
- Card cover images use empty alt text on purpose (the title below describes the card). Confirm with the owner.
- No custom 404 page.
- No limit on password attempts. Acceptable for a portfolio if the password is long.

## Questions waiting for the owner

- What form are the real case studies in (Figma, Google Doc, PDF, Notion)?
- Images in `public/` are not protected. Is that acceptable for NDA case studies, or do they need protecting?

## Gotchas

- `CASE_STUDY_PASSWORD` and `NEXT_PUBLIC_SITE_URL` are set in Vercel for **Production only**. On preview deploys, protected case studies show "not set up yet" and link previews point to localhost. That is expected. To test protected pages, run `npm run dev` locally (`.env.local` has a test password) or the owner can tick "Preview" for the variable in Vercel.
- `npm install` shows warnings (eslint peer conflict, 2 moderate audit findings, 2 install scripts not approved). No errors. Don't run `npm audit fix` without asking.
- The owner works on Windows (PowerShell, Node 26, npm 11).
