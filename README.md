# MediConnect – Community Wellbeing Hub (Prototype)

A web-based prototype for a local Community Wellbeing Hub. Residents can find wellbeing services, register for free community events, read community news and see a doctor online.

Built with **HTML5, CSS3 and plain JavaScript**. No installation or server is needed.

## How to view

1. Download or unzip the project folder.
2. Open `html/index.html` in any modern browser (Chrome, Edge, Firefox, Safari).
3. For the full look, stay connected to the internet so the icons, font and hero image load. The site still works offline, but those three things won't show.

To check the mobile layout, resize the browser window or open Developer Tools (F12) and turn on the device toolbar (Ctrl+Shift+M).

## How to navigate and test

| Feature | What to try |
|---|---|
| **Navigation** | The site has seven pages: Home, Services, Doctors, Booking, My Appointments, Events and Help & Contact. The menu highlights the page you are on. On small screens, tap the ☰ button. |
| **Home** | Read what the hub offers, the four steps for an online consultation, community news and success stories. |
| **Services** | Service directory: Mental Health Support, Physical Activity, Family Support and Online Doctor Consultations. |
| **Doctors** | Filter by specialty, or search by name. Click **Book Consultation** on a card to open the booking form with that doctor selected. |
| **Booking** | Go through the 3-step form: patient details → doctor, date, time and type (video/audio/chat) → confirm. Leave a field empty to see the error messages. After booking, you go to My Appointments. |
| **My Appointments** | Booked appointments appear here and are still there after a page refresh. Click **Cancel** to remove one. |
| **Consultation Room** | Click **Join** on an appointment. The call connects (simulated), and you can chat with the doctor. Close it with **End Consultation**, ✕ or the Esc key. |
| **Events** | See upcoming free community events. Click **Register** on an event to fill in the registration form below; leave a field empty or type a bad email to see the errors. |
| **Help & Contact** | Send a message (empty fields are highlighted), then open a question in the FAQ below the form. |

## Files

Each page is its own HTML file in `html/` with its own CSS and JS. `base.css`, `theme.css` and `common.js` are shared.

| Page | HTML | CSS | JS |
|---|---|---|---|
| Home (hero, How It Works, news & stories) | `index.html` | `css/home.css` | - |
| Services | `services.html` | `css/home.css` | - |
| Doctors | `doctors.html` | `css/doctors.css` | `js/doctors.js` |
| Booking | `book.html` | `css/book.css` | `js/book.js` |
| My Appointments + Consultation Room | `appointments.html` | `css/appointments.css` | `js/appointments.js` |
| Events + registration | `events.html` | `css/home.css`, `css/contact.css` | `js/events.js` |
| Help & Contact + FAQ | `contact.html` | `css/contact.css`, `css/faq.css` | `js/contact.js` (FAQ uses native `<details>`) |
| Shared (nav, buttons, forms, footer, toast) | all pages | `css/base.css`, `css/theme.css` | `js/common.js` |

## Accessibility features

- "Skip to main content" link, and every form field has a label
- The whole site can be used with the keyboard (Tab, Enter and Esc), with visible focus outlines
- ARIA attributes on the menu, FAQ, filters, consultation window and notifications
- Responsive layout for mobile, tablet and desktop

## Notes

This is a prototype. Doctors, the video call and the doctor's chat replies are simulated. Appointments are saved only in your browser (localStorage).




## Design references

- Teal telehealth template with doctor profiles and appointment booking (closest to our teal/navy look): https://dorik.com/template/wellbe-telehealth-website-template
- Original template reference: https://www.canva.com/templates/EAFr2QpTblE-healthcare-website-in-pastel-purple-light-blue-neon-green-simple-vibrant-minimalism-style/
"# hcl_and_web_devlopment" 
"# hcl_and_web_devlopment" 
