---
name: wrap-up
description: End-of-session hand-over. Rewrites docs/STATUS.md so the next session knows where things stand, then commits it on the current branch. Use when the owner says "wrap up", "let's stop here", "end the session" or types /wrap-up.
---

# Wrap up the session

The next session starts with no memory of this one. `docs/STATUS.md` is the only hand-over it gets, besides the code and git history. Write it for an agent that knows nothing about today.

## Steps

1. **Check the branch.** Run `git branch --show-current`. If it is `main`, stop: create a branch first (`git switch -c <short-name>`), since `main` must never get commits directly.

2. **Check for unsaved work.** Run `git status`. If there are changes from this session that aren't committed, list them for the owner and ask whether they belong in the wrap-up commit. If the session changed code, run `npm run build` first. It must pass before committing (CLAUDE.md rule). If it fails, say so and don't commit the broken code.

3. **Rewrite `docs/STATUS.md`.** Update it in place. Don't append a diary.
   - Set `Last updated` to today's date.
   - Replace **Last session** with 2–4 lines: what was done, the branch name, and anything left half-finished (be specific: which file, what's missing).
   - Update **Current state**: move anything that stopped being a placeholder, remove what is no longer true.
   - **Decisions**: add any decision the owner made this session, with the date and a short reason ("Dark mode uses neutral grey: warm grey failed contrast"). Include options that were tried and rejected, so they aren't suggested again.
   - **Open items, Questions, Gotchas**: remove what's resolved, add what's new.
   - Keep it to about one page. Cut detail that the code or git log already shows.
   - Never write passwords, secrets, the owner's personal details, or NDA project details. The repo may be public.

4. **Show the owner a short summary** of what changed in STATUS.md (a few bullets, not the whole file).

5. **Commit** STATUS.md (and any approved session work) on the current branch with a clear message, e.g. `Wrap up session: add About page text`.

6. **Ask before pushing.** Pushing sends the branch to GitHub and creates a Vercel preview. Ask the owner whether to push. Remind them that if they start the next session before merging this branch, it should continue on this branch (the start-of-session check in CLAUDE.md will catch it).
