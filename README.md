# Portfolio

Personal product design portfolio. Next.js 16, Tailwind, MDX, Motion. Deployed on Vercel.

## Run it locally

```bash
npm install
cp .env.example .env.local   # then set CASE_STUDY_PASSWORD
npm run dev
```

Open http://localhost:3000.

## Add a case study

1. Copy `content/case-studies/sample-public.mdx` to `content/case-studies/<your-slug>.mdx` and edit the `meta` block and text.
2. Add `<your-slug>` to the list in `src/lib/case-studies.ts`.
3. Put images in `public/images/case-studies/<your-slug>/`.
4. Set `protected: true` for NDA work.

## Before going live

- Fill in your email and LinkedIn in `src/lib/site.ts` and your name and intro in `messages/en.json`.
- In Vercel → Project → Settings → Environment Variables, set `CASE_STUDY_PASSWORD` and `NEXT_PUBLIC_SITE_URL`.
- Delete the two sample case studies.

Project rules for Claude Code are in `CLAUDE.md`.
