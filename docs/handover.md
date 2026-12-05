# Hand-over

Everything the next owner of this site needs. Never write a
password, a secret or a connection string in this file.

Written by: Lennert.

## Who owns what

- **Live site:** https://reserveringsplatform-bib-nu.vercel.app
- **Repository:** https://github.com/Lennert82/Reserveringsplatform-BIB
- **Admin screen:** https://reserveringsplatform-bib-nu.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code | Lennert82 |
| Vercel | the live site and its settings | the team "ugent1" on the Hobby plan, opened by Lennert |
| Neon | the database (connected through Vercel) | the same Vercel team, because Neon is connected through Vercel |
| Vercel Blob | the images | Nothing is stored there yet: the media list in `/admin` is empty. We did not check whether a Blob store is connected. |

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | Content model and data | One admin account in `/admin` | 30 November 2026: rooms, time slots, topics, activities and three pages were created and read back on the live site |
| Access | Releases and repository | One admin account in `/admin`; GitHub and Vercel through their own accounts | 30 November 2026: logged in to `/admin` |
| Updates | Releases and repository | The team members who can merge on GitHub | 30 November 2026: two pull requests merged and live |
| Monitoring | Research and testing | Whoever has access to the Vercel project | 30 November 2026: the analytics script was found on the live Contact page; on 3 December 2026 the page views (home, rooms, activities and the booking confirmation page) were read in Vercel Web Analytics |
| Backup and restore | Releases and repository | Whoever has access to the Neon project through Vercel | Not tested yet |
| Ownership | Releases and repository | Lennert, as owner of the repository and the Vercel team | Not tested yet |

- **Who edits which content in `/admin`:** The desk staff edit rooms, time slots, activities, topics and the text of the pages. Nobody edits bookings: users create them through the reservation form, and the desk reads them.
- **How a new editor gets an account:** An existing admin opens `/admin`, then Users, and creates the account. At the moment there is one admin account.
- **What needs a developer:** A new field or collection (it needs a migration, made by the content-model pair), a new page type, a change to the menu or the footer, and any change to the design.

## Left out, and in which order

1. More time slots: the slots we made end on 11 February 2027 (each room has them on its own weekday, four hours a day). Without new ones, users find no free room after that date. Users lose the most here, because task 1 stops working.
2. A retest of the new home page with one person who has not seen the site (round 3 of the test report): the change was made from one report only.
3. A test with a screen reader on the reservation form, the error summary and the activities page: a user of a screen reader may not hear which fields are wrong.
4. Cancelling or changing a reservation (not in this version, see the brief): needs a way to prove who made it. Look at it again if a reservation has to be undone more than once.
5. A confirmation e-mail and reminders: the site sends none, so a user must keep the booking number. Look at it again if many booked rooms stay empty.
6. Signing up for a lecture or tutoring session (not in this version, see the brief): a second reservation system with its own rules.
7. A clearer sign that the form is sending (finding 4 of the test report, not fixed): the button already says "Saving your booking…", and nobody was blocked.
8. A second admin account and a tested restore of the database: today one account holds everything.

- **What does not work yet, or could break:** There is no way for a user to cancel or change a reservation, and no confirmation e-mail. The site has one admin account only. Backup and restore have not been tested.
- **What to do about it:** Add time slots for later dates in `/admin` before 11 February 2027. Create a second admin account. Test a restore of the database before the site is used for real.

## How you will know it works

- **Reservations:** the number of bookings in `/admin` under Bookings, read once a week. The number that makes the owner act: fewer than 3 bookings in a week with open rooms. Then the owner looks at the reservation form on the live site first.
- **Visits:** page views in the Analytics tab of the Vercel project, read once a week. On the Hobby plan we expect page views only (see `docs/decisions/analytics.md`). The number that makes the owner act: fewer than 20 page views in a week, two weeks in a row. Then the owner checks that the site still answers.

How to run, change and deploy the site safely:

- On your own computer: `docs/guides/local-setup.md`.
- Nothing different.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use
  Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request
  with its preview and its AI note. Its author waits for the starter's checks, reads what they say,
  and merges it into `main`.
- **Exceptions:** six small changes to code and settings files went straight to `main` without a pull request: `a052bf6` (a link to the privacy page on the booking form), `6780197` (the home page text in the seed), `c51bd12` (removal of the comments that were added to the code after the starter), `ceec52e` (the README and the package description), `a3aa4d2` (the footer link to the room rules, when that page was merged into How it works) and `35b4458` (the pull request template). Every other code change went through a pull request with its AI note.
- **Photos:** the site's photos are files in `public/images`, not records in `/admin`; their credits are in `src/content/photos.ts` and on the About page.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on
  GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its
  build runs. A revert leaves the database as it is: a migration that has already run stays.
