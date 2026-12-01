# Test report

Boekenbrug room booking. What we learned by watching people use the site. It is read by whoever decides
whether the site can go live, and later by whoever improves it.

Written by: Martijn (with an AI assistant). Round 1 (participant A) and round 2 (participant B, after the fix) are done.

## What was tested, and how

| | Participant A (round 1) | Participant B (round 2, after the fix) |
| --- | --- | --- |
| Who took part | Sandra, mother of Martijn; she had never seen the site and got no help | Jens, father of Martijn; he had never seen the site and got no help |
| Device and browser | Laptop, Chrome | Laptop, Chrome |
| Place and date | 1 December 2026, about 14:25 | 1 December 2026, about 14:55 |
| Version of the site | Commit d3ae9a8 | Commit d59c077 (pull request #14 merged) |

- **Task (A):** "Reserve a meeting room for your group on Thursday 17 December at 10:00." Use made-up details; the site says it is a practice project. Do not say where to click.
- **Task (B):** the same words, but with 11:00 instead of 10:00, because the booking of A took the 10:00 slot (each slot has one place).
- **Success:** the participant reaches the confirmation page without help, in under 3 minutes. That page is titled "Booking saved", has the label "Saved" and says "Your booking is saved. This is a practice project: use made-up details; no one will contact you."
- **Slots:** the time slots are fixed (Thursday 17 December, 10:00, 11:00, 14:00 and 15:00).

## What we saw

We sat next to the participant, asked them to think aloud and did not intervene. One row per moment.

**Participant A**

| # | Behaviour (what we saw) | Interpretation (what we think it means) | Uncertainty (what we are not sure of) |
| --- | --- | --- | --- |
| 1 | Opens the home page, sees the hero button "Rooms" and a card "Rooms" (Room Durme) with "Book a time slot", and clicks that | The card is the direct way to book | "Rooms" appears three times (menu, hero button, card); it was not clear at first which was the faster way |
| 2 | Lands on Room Durme, scrolls a little to the form and picks "Thursday 17 December, 10:00" | The list of times is the first step; "Full" on 14:00 shows that it cannot be chosen | None |
| 3 | Fills in name and e-mail with made-up values and skips the optional note | The "practice project" text says made-up details are fine | The "practice project" text was only noticed after filling in the fields, because it sits near the button |
| 4 | Clicks "Book this slot"; the confirmation page loads after about 2 seconds | The booking is saved | Nothing showed that the form was sending during those 2 seconds |
| 5 | Reads the confirmation: room, time and place | Done, the slot is theirs | The summary showed no booking reference, no next step, and not which e-mail address the booking is under |

Result: confirmation reached, in about 2 minutes from the home page, without help.

**Participant B** (same task, new version)

| # | Behaviour (what we saw) | Interpretation (what we think it means) | Uncertainty (what we are not sure of) |
| --- | --- | --- | --- |
| 1 | Opens the home page and clicks the card "Rooms" (Room Durme) with "Book a time slot" | The card is the clearest way to book | "Rooms" still appears three times (menu, hero button, card); it was not clear which button is the fastest |
| 2 | Lands on Room Durme and picks "Thursday 17 December, 11:00" | The list of times is clear; 10:00 and 14:00 show "Full", so they cannot be chosen | None |
| 3 | Fills in a made-up name and e-mail and skips the optional note | The form is clear | The "practice project" text was only noticed after filling in the fields, because it sits near the button |
| 4 | Clicks "Book this slot"; the confirmation page loads quickly | The booking is saved | The button changes to "Saving your booking…", but the page loaded too fast to notice it. What happens on a slow connection is unknown |
| 5 | Reads the confirmation: room, time, place and booking number (4). Also reads that the booking is under the name and e-mail address entered, that these are not shown, that no confirmation e-mail is sent, and that the person should keep the number and come at the time shown | Done, and it is clear what to do next: keep the number and come at the time | The participant has to remember which name and e-mail they used, since the page does not show them |

Result: confirmation reached, without help. Time: not timed; the session started at about 14:55. The problem from A was gone: yes, the page now shows a booking number and says what to do next.

## What we changed, and the retest

- **Finding 5 (no reference, no next step):** fixed in pull request #14. The confirmation page now shows a booking number and says that the booking is under the name and e-mail address entered, that we do not show those details and send no confirmation e-mail, so the person keeps the number and comes at the time shown. The name and e-mail stay off the page on purpose: the link can be shared.
- **Finding 4 (no sign of sending):** not fixed. The button already changes to "Saving your booking…"; participant B also did not notice it on a fast connection, so we first test with a slow connection.
- **Finding 1 ("Rooms" three times):** not fixed. It is a choice of wording for the team, and it did not block anyone. Participant B saw it again but was not blocked.
- **Retest:** 1 December 2026. Participant B tried the same task (with 11:00) on the new version and reached the confirmation without help. The booking number was shown and the problem from A was gone.

## The release check

The keyboard-only and phone-width checks were done on the live site at commit d3ae9a8, before the fix, at 390 × 844 px (Tab, Shift+Tab, Enter, Space), in the built-in browser of the Claude desktop app, on 1 December 2026. The fix only changed the confirmation page. Both participants used a laptop with Chrome.

- **Device and browser:** a 390 px wide window in the built-in browser of the Claude desktop app for the keyboard and phone-width checks; a laptop with Chrome for both participants.
- **What we found with the keyboard only, and at phone width:**
  - The room page does not scroll sideways at 390 px.
  - The tab order is logical: skip link, logo, menu links, breadcrumb, time slots, name, e-mail, note, "Book this slot". The hidden spam-trap field is skipped.
  - Every focused element shows a visible outline.
  - The empty form shows an error summary ("Your booking was not saved. Check the 3 fields marked below.") with a link to each field, and focus moves to it.
  - An error link puts focus on the group of time slots, not on its first radio button; one more Tab reaches it. Minor.
  - The main menu has no entry for the activities page, which is not finished yet.
  - A complete booking with the keyboard only is not done yet, and the new confirmation page was not checked with the keyboard.
- **Our decision:** release, with a named follow-up: test a booking on a slow connection, and a complete booking with the keyboard only. Reason: participant B reached the confirmation without help and the problem from A is gone; the two follow-up tests are not done yet.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Screen reader (VoiceOver, NVDA) on the form and the error summary | A user of a screen reader may not hear which fields are wrong |
| A slow connection (throttled 3G) | A user may press the button again, or think nothing happens, while the form is sending |
| Safari and Firefox, and phones other than the one used | The form may look or behave differently there |
| The activities page and its topic filter and shareable link | The second task has no test at all |
| A complete booking with the keyboard only, and a slot taken by someone else in the meantime | A user without a mouse may get stuck, or see an error we have not looked at |
| Widths other than 390 px, zoomed text (200%), dark mode and high-contrast settings | Text may overlap or be hard to read |
