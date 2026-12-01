# Test report

Boekenbrug room booking. What we learned by watching people use the site. It is read by whoever decides
whether the site can go live, and later by whoever improves it.

Written by: Martijn (with an AI assistant). Round 1 (participant A) is done; round 2 (participant B, after the fix) is still to do.

## What was tested, and how

| | Participant A (round 1) | Participant B (round 2, after the fix) |
| --- | --- | --- |
| Who took part | A family member of a teammate, who had never seen the site and got no help | Someone who is not in the team, has never seen the site and gets no help: write who here after the test |
| Device and browser | Laptop, Chrome | Fill in after the test |
| Place and date | 1 December 2026, about 14:25 | Fill in after the test |
| Version of the site | Commit d3ae9a8 | Commit d59c077 (pull request #14 merged). Check in Vercel that it is the live one right before the session |

- **Task (A):** "Reserve a meeting room for your group on Thursday 17 December at 10:00." Use made-up details; the site says it is a practice project. Do not say where to click.
- **Task (B):** the same words, but with 11:00 or 15:00, because the booking of A took the 10:00 slot (each slot has one place). Or clear that booking in /admin first and keep 10:00. Check the free slots on /rooms/room-durme before the session.
- **Success:** the participant reaches the confirmation page without help, in under 3 minutes. That page is titled "Booking saved", has the label "Saved" and says "Your booking is saved. This is a practice project: use made-up details; no one will contact you."
- **Slots:** the time slots are fixed (Thursday 17 December, 10:00, 11:00, 14:00 and 15:00).

## What we saw

Sit next to the participant, ask them to think aloud and do not intervene. One row per moment.

**Participant A**

| # | Behaviour (what we saw) | Interpretation (what we think it means) | Uncertainty (what we are not sure of) |
| --- | --- | --- | --- |
| 1 | Opens the home page, sees the hero button "Rooms" and a card "Rooms" (Room Durme) with "Book a time slot", and clicks that | The card is the direct way to book | "Rooms" appears three times (menu, hero button, card); it was not clear at first which was the faster way |
| 2 | Lands on Room Durme, scrolls a little to the form and picks "Thursday 17 December, 10:00" | The list of times is the first step; "Full" on 14:00 shows that it cannot be chosen | None |
| 3 | Fills in name and e-mail with made-up values and skips the optional note | The "practice project" text says made-up details are fine | The "practice project" text was only noticed after filling in the fields, because it sits near the button |
| 4 | Clicks "Book this slot"; the confirmation page loads after about 2 seconds | The booking is saved | Nothing showed that the form was sending during those 2 seconds |
| 5 | Reads the confirmation: room, time and place | Done, the slot is theirs | The summary showed no booking reference, no next step, and not which e-mail address the booking is under |

Result: confirmation reached, in about 2 minutes from the home page, without help.

**Participant B** (same task, new version). Fill in one row per moment after the test.

| # | Behaviour (what we saw) | Interpretation (what we think it means) | Uncertainty (what we are not sure of) |
| --- | --- | --- | --- |
| 1 | Fill in after the test | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

Result for B: confirmation reached yes or no, time, help needed yes or no. Was the problem from A gone: yes, no or partly.

## What we changed, and the retest

- **Finding 5 (no reference, no next step):** fixed in pull request #14. The confirmation page now shows a booking number and says that the booking is under the name and e-mail address entered, that we do not show those details and send no confirmation e-mail, so the person keeps the number and comes at the time shown. The name and e-mail stay off the page on purpose: the link can be shared.
- **Finding 4 (no sign of sending):** not fixed. The button already changes to "Saving your booking…"; we do not know whether it was seen, so we first test with a slow connection.
- **Finding 1 ("Rooms" three times):** not fixed. It is a choice of wording for the team, and it did not block anyone.
- **Retest:** to be written after participant B: date, who tried the task again and what happened.

## The release check

Done on the live site, commit d3ae9a8, at 390 × 844 px, keyboard only (Tab, Shift+Tab, Enter, Space), in the built-in browser of the Claude desktop app, 1 December 2026.

- **Device and browser:** a phone-width window (390 px) in the built-in browser of the Claude desktop app; laptop with Chrome for participant A.
- **What we found with the keyboard only, and at phone width:**
  - The room page does not scroll sideways at 390 px.
  - The tab order is logical: skip link, logo, menu links, breadcrumb, time slots, name, e-mail, note, "Book this slot". The hidden spam-trap field is skipped.
  - Every focused element shows a visible 3 px outline; links and fields are at least 44 px high.
  - The empty form shows an error summary ("Your booking was not saved. Check the 3 fields marked below.") with a link to each field, and focus moves to it.
  - An error link puts focus on the group of time slots, not on its first radio button; one more Tab reaches it. Minor.
  - The main menu has no entry for the activities page, which is not finished yet.
  - A complete booking with the keyboard only is not done yet.
- **Our decision:** not chosen yet. We choose after participant B: release if B reaches the confirmation without help and the problem from A is gone; release with a named follow-up if something small remains (for example the keyboard-only booking or the slow-connection test); hold if B gets stuck.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Screen reader (VoiceOver, NVDA) on the form and the error summary | A user of a screen reader may not hear which fields are wrong |
| A slow connection (throttled 3G) | A user may press the button again, or think nothing happens, while the form is sending |
| Safari and Firefox, and phones other than the one used | The form may look or behave differently there |
| The activities page and its topic filter and shareable link | The second task has no test at all |
| A complete booking with the keyboard only, and a slot taken by someone else in the meantime | A user without a mouse may get stuck, or see an error we have not looked at |
| Widths other than 390 px, zoomed text (200%), dark mode and high-contrast settings | Text may overlap or be hard to read |
