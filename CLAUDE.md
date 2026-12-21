# Portfolio: project rules

Product designer portfolio. Audience: recruiters and hiring managers at German and international companies.

@AGENTS.md

## Sessions and hand-over
The owner is a product designer, not a developer. Explain technical things in plain language.

Current project status (decisions, open items, last session):
@docs/STATUS.md

- **Start of a session:** run `git fetch`, then `git branch -a --no-merged main`. If any branches aren't merged yet, tell the owner which ones and ask whether to continue on one of them or start fresh from `main`. Their copy of `docs/STATUS.md` may be newer than the one above.
- **Branches:** never commit to `main`; it deploys straight to the live site. Do each piece of work on its own branch. The owner checks the Vercel preview and decides when to merge.
- **End of a session:** when the owner says "wrap up" (or types `/wrap-up`), rewrite `docs/STATUS.md` and commit it with the session's work. Follow `.claude/skills/wrap-up/SKILL.md`.

## Stack
Next.js 16 (App Router, Cache Components on), TypeScript, Tailwind CSS v4, MDX (@next/mdx), Motion (`motion/react`), next-themes, next-intl. Deployed on Vercel from `main`.

- Next.js 16 differs from older versions: `src/proxy.ts` replaces `middleware.ts`, and `PageProps` / `LayoutProps` are global types. Check `node_modules/next/dist/docs/` before using an API you're unsure about.
- Run `npm run build` before committing. It must pass.

## Structure
- `src/app/[locale]/...`: every route lives under a locale. Only `en` exists now; `de` comes later.
- `content/case-studies/<slug>.mdx`: one file per case study. Each starts with `export const meta = { title, summary, year, role, cover?, protected }`.
- `src/lib/case-studies.ts`: the list of slugs. Its order is the order on the home page. A new MDX file must be added here.
- `public/images/case-studies/<slug>/`: case study images.
- `messages/en.json`: all interface text. Never hard-code UI strings in components; add a key here.
- `src/components/`: shared UI. Reuse what's there before creating new components.
- `src/lib/site.ts`: email, LinkedIn and site URL.

## Design rules
- Every color is a semantic token in `src/app/globals.css` (`bg`, `bg-subtle`, `fg`, `fg-muted`, `border`, `accent`, `accent-fg`), defined for both light (`:root`) and dark (`.dark`). Use Tailwind classes like `bg-bg` or `text-fg-muted`. Never hard-code hex values in components.
- Token values will come from the Figma variables. Ask before inventing new tokens.
- Only three animation patterns: hero intro (`Hero`), project card hover (`ProjectCard`), and case study scroll reveals (`<Reveal>` in MDX). Don't add others without asking.
- Reduced motion: `MotionConfig reducedMotion="user"` handles Motion animations. CSS transitions need `motion-reduce:` variants.
- Accessible by default: semantic HTML, visible focus states, alt text on every content image, WCAG AA color contrast in both modes, keyboard-usable everything.

## Protected case studies
- `protected: true` in an MDX file's `meta` puts its body behind the password form. Title, summary, role and year stay public on the card and page header.
- The check happens in `src/app/[locale]/work/[slug]/page.tsx`, which reads the cookie inside `<Suspense>` so protected content is never in the static HTML. Keep it that way.
- The password lives in the `CASE_STUDY_PASSWORD` environment variable (Vercel project settings, and `.env.local` for local work). Never commit it. If it's not set, protected pages stay locked.
- Protected pages must not leak content in metadata, link previews or the sitemap. Images in `public/` are not protected.

## Out of scope for now
Chatbot, analytics, contact form, German translations.
