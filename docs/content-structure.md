# Content and structure

What content the Boekenbrug site holds and how it is organised. It is read by everyone who adds a page
or a field, so the site keeps one structure.

Written by: Lennert, with Achiel (content model and data).

The collection our transactional task saves into is `bookings`, with the text field `name` that names a
record. Both are written in `src/course-check.config.ts`, where the course's checks read them.

## Content inventory

| Content | User question | Source | Kept up to date by (a role) | Pages | Status |
| --- | --- | --- | --- | --- | --- |
| Rooms: name, day, opening hours, number of seats, a short description | Which room fits my group, and on which day is it open? | Made up by the team, because Boekenbrug is a fictional library | Desk staff, in `/admin` | Home, the rooms list, each room's page | written |
| Time slots: one fixed hour of a room on one date, and how many groups it takes | Which hours are still free? | Made up by the team; each slot takes one group | Desk staff, in `/admin` | Each room's page | written for 15, 16 and 17 December 2026 and for every week from 5 January to 11 February 2027 (each room on its own weekday: Room Schelde Tuesday, Room Leie Wednesday, Room Durme Thursday) |
| Bookings: name, e-mail address and an optional note | Is my reservation saved? | Created by users through the reservation form | Nobody edits them; desk staff read them in `/admin` | The confirmation page | written |
| Activities: title, kind, day, time, a short description | What does the library offer, and when? | Made up by the team | Desk staff, in `/admin` | The activities list and each activity's page | written in `/admin`; shown on the live activities pages |
| Topics: name and a short description | What is there on a topic I care about? | Made up by the team | Desk staff, in `/admin` | The activities list, each topic's page | written in `/admin`; shown on the live activities and topic pages |
| Plain pages: About, How it works (with the room rules and the questions and answers), Contact, Privacy | How does this work, and what do I agree to? | Written by the team, checked against what the site does | The team's content-model pair, in `/admin` | The page of the same name | written |

## Content model

Our model has five collections of our own topic. Users, media, members and pages are not counted.

![Our content model](content-model.png)

The drawing above was made on a computer, not on paper.

| Collection | Its fields |
| --- | --- |
| Rooms (`clinics`; shown as "Rooms" in `/admin`) | name, slug, day, start time, end time, summary, number of seats (optional), and the list of its time slots |
| Time slots (`timeSlots`) | room, starts at, places (how many groups it takes; 1 for every room), a label for the list in `/admin`, and the list of its bookings |
| Bookings (`bookings`) | time slot, name, e-mail address, note (optional), member (optional), a request id that stops a double save |
| Activities (`activities`) | title, slug, kind (lecture, tutoring, workshop or book club), day, start time, summary, topics |
| Topics (`topics`) | name, slug, description, and the list of its activities |

| Relation between | One-to-many or many-to-many |
| --- | --- |
| Rooms and time slots | One-to-many: a room has many time slots, and each time slot belongs to one room |
| Time slots and bookings | One-to-many: a time slot has bookings, and each booking is for one time slot |
| Activities and topics | Many-to-many: an activity has one or more topics, and a topic has many activities |

- **Our many-to-many:** Activities and topics. The activity's page lists its topics, and each topic has its own page (`/topics/<slug>`) that lists its activities. These pages belong to task 2: an activity's page links to each of its topics, and a topic's page links back to each of its activities.
- **Our drawing:** `![Our content model](content-model.png)`, shown above.

## Sitemap

| Page | Address | Its job | Leads to |
| --- | --- | --- | --- |
| Home | `/` | Says what Boekenbrug is and offers the two tasks: reserve a room and find an activity | Rooms, Activities, About, Contact |
| Rooms | `/rooms` | Lists the three meeting rooms | Each room's page |
| A room | `/rooms/<slug>` | Shows one room, its free hours and the reservation form | The confirmation page |
| Activities | `/activities` | Task 2: lists the activities and filters them by topic; the topic is kept in the address (`/activities?topic=<slug>`) | Each activity |
| An activity | `/activities/<slug>` | Shows one activity and its topics | The page of each topic |
| A topic | `/topics/<slug>` | Shows one topic and the activities on it | Each of its activities, and the filtered list |
| About | `/about` | Says who we are and links to the other information pages | How it works, Contact |
| How it works | `/how-it-works` | Explains reserving a room in four steps, says what a group may and may not do in a room, and answers the questions people ask before they reserve | Privacy, Rooms |
| Contact | `/contact` | Shows how to reach the desk | Home |

| Page that does not count | Address |
| --- | --- |
| The confirmation page | `/rooms/<slug>/booked` |
| The privacy page | `/privacy` |
| The not-found page | Any address that does not exist shows "We could not find that page", with the buttons "Go to the home page" and "See the rooms" |

## Navigation labels

- **The words in our main menu:** Home, Rooms, Activities, About, Contact.
- **Why users will understand these words:** "Rooms" is what a student asks the desk for ("is there a room free?"), and it opens the page where the task starts. "About" and "Contact" are the words users expect for who we are and how to reach us. The three information pages are reached from About, and the privacy page from the footer and from the reservation form.

## Each user task, step by step

**Task 1:** Reserve a meeting room for a free hour

1. On the home page, the user chooses "Rooms" in the menu.
2. The rooms list shows three rooms with their day and hours. The user chooses "Book a time slot" under a room, for example Room Durme.
3. The room's page shows "Choose a time" with the free hours, such as "Thursday 17 December, 10:00 – 1 place left". A taken hour says "Full".
4. The user chooses an hour and fills in "Your name" and "Your e-mail address". "Note" is optional.
5. The user chooses **Book this slot**. The confirmation page says: "Your booking is saved." and that this is a practice project. If the hour was taken in the meantime, the form comes back with a message that the slot is full and nothing is saved.

**Task 2:** Find the lectures and tutoring sessions on one topic and share the list. These are the steps on the live site.

1. On the home page, the user chooses "Activities" in the menu.
2. The activities list shows every activity with its title and topics. The user chooses a topic.
3. The list shows only the activities on that topic, and the address in the browser now holds the topic. The user copies the address, and whoever opens it sees the same list.
