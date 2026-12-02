# Part 5

# Redesign (Version 2) and Design Critique

# What I did
- Changed the site from separate pages into one single page, so it matches the design I chose (Option C, guided single page)
- Made the whole site use the same calm teal theme
- Made changes from the usability testing feedback
- Checked how the site behaves if JavaScript fails (robustness review, 2 December 2026)

# Changes in Version 2
| Problem (and where it came from) | Change made |
|---|---|
| The site had 6 separate pages, but my design choice was a single guided page (report, section 2) | All sections moved into one page (index.html), menu links now jump to each section (27 Nov) |
| The home page looked different from the other pages | Same teal theme on every section |
| P4 was not sure where to start booking (usability test) | "Book" link added to the menu, plus Book and Find a Doctor buttons on the home page |
| P4 had to find the messaging after booking (usability test) | After booking, the page goes straight to My Appointments, where the chat is |
| Doctor card's "Book Consultation" opened a new page | It now picks that doctor in the booking form and scrolls down to it |

I also tried a lime and orange colour scheme, but I went back to teal because it felt calmer and more like a health website.

# Robustness review (JavaScript turned off)
| What still works | What breaks |
|---|---|
| Menu, footer and all section headings | Doctor list is empty |
| Contact details and the contact form | Booking cannot be finished, the doctor dropdown has no doctors |
| How It Works section | FAQ answers stay hidden |
| | My Appointments is blank and there is no message explaining why |

# Reflection
Version 2 made the site match my design and made booking easier for less confident users like Margaret. The robustness review showed that most of the main features need JavaScript, and if it fails the user just sees empty areas with no explanation.

Next: add a message for when JavaScript is off, put the doctor list in the HTML, and keep the FAQ answers open without JavaScript.
