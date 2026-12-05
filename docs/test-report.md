# Test report

Boekenbrug room booking. What we learned by watching people use the site. It is read by whoever decides
whether the site can go live, and later by whoever improves it.

Written by: Martijn (with an AI assistant). Round 1 (participant A) and round 2 (participant B, after the fix) are done. Round 3 is a test with a person outside the team, found by Barre, about finding the activities.

## What was tested, and how

| | Participant A (round 1) | Participant B (round 2, after the fix) |
| --- | --- | --- |
| Who took part | An adult outside the team (a relative of a team member); she had never seen the site and got no help | An adult outside the team (a relative of a team member); he had never seen the site and got no help |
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
| 4 | Clicks "Book this slot"; the confirmation page loads quickly | The booking is saved | The button changes to "Saving your booking…", but the page loaded too fast to notice it |
| 5 | Reads the confirmation: room, time, place and booking number (4). Also reads that the booking is under the name and e-mail address entered, that these are not shown, that no confirmation e-mail is sent, and that the person should keep the number and come at the time shown | Done, and it is clear what to do next: keep the number and come at the time | The participant has to remember which name and e-mail they used, since the page does not show them |

Result for B: confirmation reached: yes. Time: not noted, the session started at about 14:55. Help needed: no. Was the problem from A gone: yes (the page now shows a booking number and says what to do next).

## Round 3: finding the activities (a person outside the team, found by Barre)

A person outside the team, found by Barre, who did not know the site, tried to find the activities and needed 41 seconds. Barre reported what happened to the team in the group chat, and we wrote down what he reported.

| # | Behaviour (what we saw) | Interpretation (what we think it means) | Uncertainty (what we are not sure of) |
| --- | --- | --- | --- |
| 1 | At the start the person had trouble finding the activities | The home page did not mention them; "Activities" was only in the menu bar at the top | We do not know the exact task, or which page the person looked at first |

- **Change:** pull request #17. The home page now has two buttons, "Reserve a room" and "Find an activity", and two cards: one for the rooms and one for the activities, with a button for each topic. The earlier "Rooms" button and "Rooms" card that said the same thing are gone, which also removes finding 1 of rounds 1 and 2.
- **Retest:** not done yet. We did not watch anyone use the new home page.

## What we changed, and the retest

- **Finding 5 (no reference, no next step):** fixed in pull request #14. The confirmation page now shows a booking number and says that the booking is under the name and e-mail address entered, that we do not show those details and send no confirmation e-mail, so the person keeps the number and comes at the time shown. The name and e-mail stay off the page on purpose: the link can be shared.
- **Finding 4 (no sign of sending):** not fixed. The button already changes to "Saving your booking…"; participant B also did not notice it, because the page loaded too fast. We leave it as it is.
- **Finding 1 ("Rooms" three times):** not fixed in round 2: it did not block anyone. It is fixed later in pull request #17 (see round 3).
- **Retest:** 1 December 2026. Participant B tried the same task (with 11:00) on the new version and reached the confirmation without help. The booking number was shown and the problem from A was gone.

## The release check

Done on the live site on 1 December 2026. The first part ran on commit d3ae9a8, before the fix of pull request #14; the keyboard-only booking ran on the live site after that fix. The fix only changed the confirmation page.

- **Device and browser:** a 390 × 844 px window in the built-in browser of the Claude desktop app, keyboard only (Tab, Shift+Tab, Enter, Space), for the first part. A laptop with Chrome, at normal width, for the keyboard-only booking. The two participants used a laptop with Chrome. Task 2 (the activities page) was done on a laptop with Chrome, keyboard only, and at phone width in a 390 px wide frame in the same browser.
- **What we found with the keyboard only, and at phone width:**
  - The room page does not scroll sideways at 390 px.
  - The tab order is logical: skip link, logo, menu links, breadcrumb, time slots, name, e-mail, note, "Book this slot". The hidden spam-trap field is skipped.
  - Every focused element shows a visible 3 px outline; links and fields are at least 44 px high.
  - The empty form shows an error summary ("Your booking was not saved. Check the 3 fields marked below.") with a link to each field, and focus moves to it.
  - An error link puts focus on the group of time slots, not on its first radio button; one more Tab reaches it. Minor.
  - A complete booking with the keyboard only works: the free slot (15:00) was chosen with Space, name and e-mail were typed after Tab, and Enter on "Book this slot" saved the booking (booking number 5). Nothing blocked the path. After saving, the keyboard focus is back at the top of the page, not on the confirmation. Minor.
  - The main menu now has an "Activities" link, because task 2 is live; the activities page itself was checked in the section below.
  - On 3 December 2026 a complete room reservation was done at phone width, in a frame 388 px wide in Chrome, by the team's AI assistant: the page did not scroll sideways, every control worked and the confirmation showed booking number 10. The team has also done the booking at phone width itself and found no problem.
- **Recheck after the new colours (5 December 2026):** the colours changed after the checks above (pull requests #22 and #23, on 4 December). On 5 December 2026 the team's AI assistant did a room reservation on the live site in Chrome on a laptop (Room Leie, booking number 11, the confirmation was shown) and opened twelve pages in a frame 390 px wide (home, rooms, a room, activities, a filtered list, an activity, a topic, About, Contact, How it works, Privacy and the page-not-found page): none scrolled sideways. The keyboard-only walk was not repeated after the colour change; the focus outline is now blue (`#2563c9`, 5.67 : 1 on white, see the design rationale).
- **Our decision:** release with a named follow-up. Participant B reached the confirmation without help, the problem from A is gone, and a booking with the keyboard only works. Task 2 passed the same two checks, keyboard only and phone width (section below). The follow-up is a test with a screen reader on the booking form.

## The activities page (task 2), checked on 1 December 2026

These checks were done by the team with an AI assistant, on the live site after pull request #15, with no test participant. They are a check by the team, not a usability test.

| What we did | What we saw |
| --- | --- |
| Opened `/activities`, `/activities` with a topic chosen, and one activity's page in a window 390 px wide | No page scrolls sideways (R7 for task 2) |
| Only the keyboard: Tab through the page, then Enter on the topic "Digital skills" | Every control is reached in a sensible order, a visible outline shows the focus, and the list shows "2 on Digital skills" with the topic in the address (R6 for task 2) |
| Opened the address with the topic in a new load | The same list of 2 activities (R4) |

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Screen reader (VoiceOver, NVDA) on the form and the error summary | A user of a screen reader may not hear which fields are wrong |
| Safari and Firefox, and phones other than the one used | The form may look or behave differently there |
| The activities page with a screen reader, and with a real phone or touch screen | A user of a screen reader or a touch screen may meet a problem we have not seen |
| A slot taken by someone else while a user is filling in the form | A user on a phone with a keyboard may get stuck, or see an error we have not looked at |
| Widths other than 390 px, zoomed text (200%), dark mode and high-contrast settings | Text may overlap or be hard to read |
