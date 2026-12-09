# Wireframes

This folder shows the wireframes of the main parts of the MediConnect UI. Some new components might be added later if necessary.

# Wireframe selection

Three home page layouts were sketched before development started. They are in the `wireframe-options` folder.

**Option A: Multi-page portal** ([wireframe](wireframe-options/wireframe-options%20A.png))

A logo and menu bar, an image next to a title and paragraph, and a search bar. Doctors, booking and appointments would each have their own page. This works like many healthcare portals, but moving between pages interrupts booking and is harder for less confident users.

**Option B: Single booking form** ([wireframe](wireframe-options/wireframe-option-B.png))

A short menu (Home, Doctor, Appointment), intro text with Book and Search buttons, three guide boxes and a footer. Booking happens in one simple form with a drop-down to pick a doctor. It is easy to build and accessible, but errors only show after the whole form is filled in and doctors cannot be compared.

**Option C: Guided single page** ([wireframe](wireframe-options/wireframe-option-C.png))

The same intro, Book and Search buttons and guide boxes as B, but with a full menu bar that jumps to each section of one scrolling page. It adds doctor cards with filters and search, a 3-step booking wizard, a list of saved appointments, a pop-up consultation room and an FAQ.

## Scores

Each option was scored from 1 (worst) to 5 (best).

| Criterion | A: Multi-page portal | B: Single form | C: Guided single page |
|---|---|---|---|
| Accessibility (WCAG 2.2 AA) | 3 | 5 | 4 |
| Low digital literacy | 2 | 4 | 5 |
| Mobile responsiveness | 3 | 4 | 5 |
| Booking error prevention | 3 | 2 | 5 |
| Doctor discovery | 4 | 2 | 5 |
| Trust and reassurance | 4 | 2 | 4 |
| Build complexity (higher = simpler) | 2 | 5 | 3 |
| **Total** | **21/35** | **24/35** | **31/35** |

**Option C was chosen** because it scored highest. The wizard and accordion keep each screen simple. Option B was slightly better on accessibility, but C closes most of that gap with labelled fields, ARIA states and full keyboard support. The wireframes below are all based on Option C.

# Home

[Home page wireframe](Home-wireframe.png)

Navigation bar, an intro section with Book and Search buttons, three guide boxes explaining how the service works, and a footer.

# Doctors

[Doctors page wireframe](doctor-search-wireframe.png)

Search bar, specialty filters and a grid of doctor cards, each with a Book Consultation button.

# Booking

[Booking page wireframe](book-page-wireframe.png)

Step 1 of the 3-step booking form (patient details), with a progress indicator so users know where they are.

The following designs were created using MS Paint.
