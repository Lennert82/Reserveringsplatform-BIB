@AGENTS.md

# Working notes for AI agents on this project

This file is the one place for notes about how to work here. Do not put such notes in the code.

- **Where a change goes:** a change in `docs/` or in `CLAUDE.md` is committed straight to `main`, without a pull request (the course asks for this). For every other change, ask the owner first whether a pull request is needed; never decide that alone. The one exception is a change that is exactly what the course's group task asks for: that goes through a branch and a pull request, as the course asks, without asking first.
- **Pull request text:** every description has the heading `## AI note: what I asked AI, and what I checked`. Keep the note short and simple: one line **What I asked AI** and one line **What I checked**. Write only what was really checked, and do not add a part about what was not checked. A migration that removes or renames something also gets a section `## Why this removes or renames`.
- **Never:** put AI attribution lines (such as `Co-Authored-By` or session links) in a commit or a pull request description; open a pull request in someone else's name; merge a new pull request without the owner's explicit go; click "Hand in" in the course app. Four old commits on `main` have `Co-Authored-By` lines; leave them, do not rewrite history.
- **Database text:** the text of pages, site facts, rooms, time slots, topics and activities is changed in `/admin`, not in code.
- **Names:** the collection `clinics` is shown as "Rooms" in `/admin`; the slug stays `clinics` in code.
- **Generated files:** `src/payload-types.ts` repeats the field descriptions as comments. After changing a field or its description, run `npm run generate` and commit the result, or the CI job `types-fresh` fails. Do not edit that file by hand: the generator writes no final newline, and the GitHub web editor adds one.
- **Comments in code:** the starter's own comments and the W4 to W6 marker comments stay exactly as they are. AI writes no new comments in code; a note worth keeping goes in this file (see "Why the code is like this" below).
- **Leftovers check:** it stays off until the owner sets the repository variable `CAMPUS_CYCLE_LEFTOVERS` to `fail`.
- **Before a team hand-in:** one booking made on the live site with the team code in its name (for example `Test group T01-E8NL`), so that the course check finds it.

## Why the code is like this

Notes that used to be comments in the code:

- **Activities and topics:** the link is stored once, on the activity (`topics`). A topic's page (`/topics/<slug>`) only reads it back, so the two sides can never disagree. An activity's page links to its topics, and a topic's page links back to each of its activities. The filter at `/activities?topic=<slug>` is a plain link, so it works without JavaScript and the address can be shared.
- **Rooms:** the collection `clinics` is shown as "Rooms"; one room has many time slots (a join, stored on the time slot), and one time slot has bookings.
- **Photos:** every photo on the site is listed in `src/content/photos.ts` with its source and licence, and the About page credits them (`PhotoCredits`). A photo that is not in that list is not credited. Photos that only decorate a card get `alt=""`.
- **Pages that read one record:** `/activities/<slug>` and `/topics/<slug>` use `cache()` so the page and its browser-tab title ask for the record once, and they call `notFound()` for a slug that does not exist.
- **`src/lib/activities.ts`:** small helpers shared by the activities pages: the label of a kind, the topics of an activity as records (read with depth 1), the filtered-list address and the topic-page address.

