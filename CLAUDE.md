@AGENTS.md

# Working notes for AI agents on this project

This file is the one place for notes about how to work here. Do not put such notes in the code.

- **Where a change goes:** a change in `docs/` or in `CLAUDE.md` is committed straight to `main`, without a pull request (the course asks for this). For every other change, ask the owner first whether a pull request is needed; never decide that alone. The one exception is a change that is exactly what the course's group task asks for: that goes through a branch and a pull request, as the course asks, without asking first.
- **Pull request text:** every description has the heading `## AI note: what I asked AI, and what I checked`. Keep the note short and simple: one line **What I asked AI** and one line **What I checked**. Write only what was really checked, and do not add a part about what was not checked. A migration that removes or renames something also gets a section `## Why this removes or renames`.
- **Never:** put AI attribution lines (such as `Co-Authored-By` or session links) in a commit or a pull request description; open a pull request in someone else's name; merge a new pull request without the owner's explicit go; click "Hand in" in the course app. Four old commits on `main` have `Co-Authored-By` lines; leave them, do not rewrite history.
- **Database text:** the text of pages, site facts, rooms, time slots, topics and activities is changed in `/admin`, not in code.
- **Names:** the collection `clinics` is shown as "Rooms" in `/admin`; the slug stays `clinics` in code.
- **Generated files:** `src/payload-types.ts` repeats the field descriptions as comments. After changing a field or its description, run `npm run generate` and commit the result, or the CI job `types-fresh` fails. Do not edit that file by hand: the generator writes no final newline, and the GitHub web editor adds one.
- **Comments in code:** leave the existing comments and the W4 to W6 marker comments as they are (see `AGENTS.md`).
- **Leftovers check:** it stays off until the owner sets the repository variable `CAMPUS_CYCLE_LEFTOVERS` to `fail`.
- **Before a team hand-in:** one booking made on the live site with the team code in its name (for example `Test group T01-E8NL`), so that the course check finds it.
