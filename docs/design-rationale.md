# Design rationale

Why the Boekenbrug site looks and behaves the way it does. It is read by whoever changes the design
later, so they know what each choice protects.

Written by: Martijn (design and accessibility), drafted with an AI assistant.

## Sketches

- **Our sketches:** Martijn drew the room page by hand, once for a laptop (`docs/Schets_Laptop_Rooms.pdf`) and once for a phone (`docs/Schets_Telefoon_Rooms.pdf`). Both show the path "Rooms > Room name", the room's name, a picture, a short "about the room" (places, how many people it suits, location), the opening hours (8:00 to 16:00), and the booking: a time, a name and the button "Book this slot". On the laptop the text is on the left and the picture on the right; on the phone everything is one column, with the picture under the title. The built room page keeps this order and the path. It differs in two ways: the time is chosen from a list with one radio button per free hour instead of a drop-down, and the form also asks for an e-mail address. The other pages are built from the starter's layouts, and the pictures of the pages are the live pages themselves: `/`, `/rooms` and `/rooms/room-durme`.
- **What we changed between the sketches and the starter:** We changed the words, the topic, the pictures and the look: the starter's bicycle photo was removed from the home page (pull request #9), the bicycle icon in the header became a book icon (#10), the example texts on the room pages were replaced (#5), the colours were changed (#20, #22 and #23), and the shapes were made flat (#21).

## Palette and type

| Colour (its name and value) | What it is used for |
| --- | --- |
| Ink (dark blue), #1e3a8a | Text, the header and headings |
| Ink soft, #506499 | Secondary text, such as the labels in the "At a glance" box |
| Canvas, #ffffff | The background of every page |
| Line, #d3ddf0 | Thin dividing lines |
| Link and focus, #2563c9 | Links, and the 3 px outline that shows where the keyboard focus is |
| Blue tint (a very light blue), #eef3fc | The background of the footer |
| Mint, #8fd9c4 | The brand colour and the colour of success; its wash, #eefaf6, is the home page's hero panel |
| Yellow, #ffd96a | Warnings and notes, such as "Please note" on the confirmation page; its wash is #fff8e1 |
| Coral, #ff9aa8 | Errors, such as "Not saved"; its wash is #fff2f4 |
| Purple (accent name), #8fd9c4 | Since pull request #23 the accent called purple in the code has the same value as mint, so the parts that use it (the activities and topic pages) look mint; decoration only |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| Ink, #1e3a8a | Canvas, #ffffff | 10.36 : 1 | The WCAG 2 formula, calculated in a script |
| Ink soft, #506499 | Canvas, #ffffff | 5.79 : 1 | The WCAG 2 formula, calculated in a script |
| Link, #2563c9 | Canvas, #ffffff | 5.67 : 1 | The WCAG 2 formula, calculated in a script |
| Ink, #1e3a8a | Mint, #8fd9c4 | 6.36 : 1 | The WCAG 2 formula, calculated in a script |
| Ink, #1e3a8a | Blue tint, #eef3fc | 9.30 : 1 | The WCAG 2 formula, calculated in a script |
| Ink, #1e3a8a | Yellow wash, #fff8e1 | 9.75 : 1 | The WCAG 2 formula, calculated in a script |
| Ink, #1e3a8a | Coral wash, #fff2f4 | 9.50 : 1 | The WCAG 2 formula, calculated in a script |
| Canvas (white menu text), #ffffff | Ink (the header), #1e3a8a | 10.36 : 1 | The WCAG 2 formula, calculated in a script |
| Mint (the focus outline in the header), #8fd9c4 | Ink (the header), #1e3a8a | 6.36 : 1 | The WCAG 2 formula, calculated in a script |

All of the text pairs are above 4.5 : 1, the level web.dev calls "good" for normal text, and the focus outline in the dark header is above the 3 : 1 that WCAG asks for the edge of a control. We did not measure them in a browser tool; the CI's accessibility check (axe) passes on every page at 390 and 1100 px.

- **Our fonts and sizes:** One font, Hanken Grotesk, for headings and body text. Body text is 1.0625 rem (17 px) with a line height of 1.65; small text is 0.875 rem. A page title (`text-3xl`) grows with the screen, from 2.125 rem to 3 rem. Lines of text are at most about 68 letters wide.
- **Why these colours and fonts fit our users:** Our users are students, often on a phone and in a hurry. Dark blue text on white is easy to read, the colour never carries a meaning alone (a full time slot says "Full" in words, an error says "Not saved"), and the focus ring is a strong blue that is visible on every background. A large, plain font keeps the reservation form readable at arm's length.

## Layout at phone and laptop width

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | One column: the menu on top, then the hero with its title, one sentence and the buttons, then the rooms | The hero is split in two columns: the text takes two thirds, the picture one third |
| Rooms | One column: each room is a card with its day, hours, description and the button "Book a time slot" | The same list, with a reading width of about 48 rem, so lines stay short |
| A room | One column: the "At a glance" box first, then the room text, then the reservation form. The time slots are one under the other | The "At a glance" box moves to the right, next to the text and the form. The time slots sit in two columns |
| Activities | One column: the topic filter, then the activities one under the other | The same single column, with a reading width of about 48 rem |
| An activity | One column: the title, the details and the topics as links | The same single column |
| The information pages | One column of text | One column of text, with a reading width of about 68 letters |

The menu has five short links, so on a phone they wrap onto a second row instead of hiding behind a menu button. The CI's browser check opens every page at both widths and fails when a page scrolls sideways.

## The principles we applied

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| The two tasks come first (UX Patterns and Trade-offs) | One static hero, no carousel, with the main task as a button | The home page |
| One source per fact (Information Architecture) | A room's day, hours and seats are fields of its record in `/admin`, and every page reads them from there | The rooms list, a room's page and the home page |
| System status is visible (Nielsen 1) | The button says "Saving your booking…" while the server works, and "saved" is shown only when it is saved | The reservation form and the confirmation page |
| Errors say what to fix (Form Design) | A box "Not saved" lists each problem, each linked to its field, and nothing the user typed is lost | The reservation form |
| Error prevention (Nielsen 5) | A time slot that is taken stays visible but cannot be chosen, and says "Full" | The list of times on a room's page |
| Keyboard first (Web Accessibility) | A "Skip to main content" link, links and buttons reachable in order, and a 3 px focus ring | Every page |

## Forms and feedback

**Form:** The reservation form, on each room's page (`/rooms/<slug>`)

| State | What the user sees |
| --- | --- |
| Empty | The fields "Your name" and "Your e-mail address" and the list of times, each marked "(required)", and an optional "Note" with "At most 500 characters" |
| Pending | The button changes to "Saving your booking…" and cannot be pressed again |
| Invalid | A box "Not saved" with the message of each wrong field, each a link to that field; what the user typed stays in the form |
| Full | The time slot says "Full" and cannot be chosen. If it fills while the user is typing, the form comes back with "This slot is full. Choose another time." and nothing is saved |
| Failed | A box "Not confirmed": "We could not reach the server, so we cannot say whether your booking was saved", with the advice to check the connection and press "Book this slot" again |
| Repeated | Sending the same form again (for example after a lost answer) returns the same booking and does not book twice, as the "Not confirmed" notice says |
| Saved | The confirmation page "Booking confirmation": "Your booking is saved." with the note that this is a practice project |

**Form:** The topic filter, on the activities page (`/activities`)

| State | What the user sees |
| --- | --- |
| Empty | One list of topics and the button to show the activities; nothing is required, and "all topics" is the default |
| Pending | The page reloads with the topic in the address; there is no separate waiting state because the filter is a plain form sent with GET |
| Invalid | Cannot happen: an address with a topic that does not exist shows all activities |
| Full | Cannot happen: the filter refuses nothing |
| Failed | Cannot happen in the form itself: if the page does not load, the browser shows its own error, and the address with the topic still works when the user tries again |
| Repeated | Sending the same filter twice shows the same list |
| Saved | Nothing is saved: the list shows "N on <topic>" and the address can be shared |

## What makes it our own

- **How we chose:** The team chose one of several homepage mockups in the group chat (the one with flat shapes and a two-column hero), and Martijn chose the colours. Martijn also drew the room page by hand (see Sketches); the other pages were not sketched.
- **What differs from the starter:** Changing the colours alone is not enough, so this list is what we changed besides the colours. The words and the topic (rooms of a library instead of a bicycle clinic), the site's name, the pictures (the bicycle photo is gone; the site now has photos of empty rooms with open licences, credited on the About page), the header icon, the map on the Contact page, and the extra pages (How it works, with the room rules and the questions and answers, and a page for each topic). The home page offers the two tasks as two cards, each with its own buttons (pull request #17). The room page follows Martijn's sketch, with the "At a glance" box beside the text on a laptop.
- **The look of our own:**
  - **Colours:** since pull requests #20, #22 and #23, a dark blue ink and blue links, with soft mint, yellow and coral accents. The starter used a very dark navy and brighter accents.
  - **Flat shapes:** since pull request #21, a corner of 0.25 rem instead of 0.625 to 1.5 rem, a 1 px light frame instead of a 2 px dark one, and no coloured block behind cards and buttons (the starter drew a solid offset of 6 px).
  - **A dark header:** the header is the dark ink with the menu in white. The page you are on has a mint line under it, and the focus outline in the header is mint, because a blue outline would not show on dark blue.
  - **A two-column hero** on the home page, with the text in a wider column next to a photo.
- **What we kept from the starter, and why it fits our users:** The font (Hanken Grotesk), the page layouts and the form behaviour, because they already meet the keyboard and phone-width rules we checked (the new colours meet the contrast rules too, see the table above), and our users need a plain, fast reservation form more than a new look.
