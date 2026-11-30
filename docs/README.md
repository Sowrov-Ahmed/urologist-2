# Dr. Tanvir Rahman — Urology Portfolio

Static front-end built with HTML, Tailwind CSS (v4 browser build) and vanilla JavaScript.

## Structure
- `*.html` — thin page shells (head, header/footer mount points, scripts)
- `assets/js/tailwind-config.js` — theme tokens (palette, fonts, motion). Loaded before Tailwind.
- `assets/js/data.js` — all content (services, chambers, posts, FAQs, testimonials)
- `assets/js/images.js` — image registry with local-first fallback
- `assets/js/shared.js` — layout (header, drawer, footer, floating buttons) and reusable UI builders
- `assets/js/pages/*.js` — page-specific rendering

## Editing content
Change text, fees and chamber details in `data.js` only. Pages re-render automatically.

## Design tokens
Palette: ink `#141413`, clay `#c96442`, coral `#d97757`, ivory `#faf9f5`, sand `#e8e6dc`.
Typography: Fraunces (display) and Plus Jakarta Sans (body).

## Deployment
Upload the folder to any static host. No build step is required.

## Revision notes
- **Images:** `assets/js/images.js` maps local doctor photos and the service/article AVIFs in `assets/images/`; the registry adds dimensions, lazy loading and a gradient fallback. See [`IMAGE-SYSTEM.md`](../IMAGE-SYSTEM.md) for the image inventory and content assignments.
- **Navbar and menu:** rebuilt in `assets/js/shared.js`. Compact header on phones and tablets, a right slide-out drawer with a focus trap, and a doctor card, quick actions and expandable Services and More. The old phone bug came from `inline-flex` overriding `hidden` on the header button, plus the hero's off-screen rings widening the page.
- **Home hero:** new editorial layout in `assets/js/pages/home.js` (inline photo capsules in the headline, portrait, live "Next openings").
- **Booking:** `assets/js/booking.js` is used by the home page (compact) and the appointment page. Only the chamber's real days, 30-minute slots (2 seats each), no past slots, and a booked slot is stored in the browser so it shows as taken. Prefill: `?chamber=&service=&date=&time=`.
- **Overflow and layout:** global `overflow-x: clip`, a grid and flex min-width rule, a mobile card version of the chambers table, a contact page column fix, and correct nav highlighting on the booking, sign-in, FAQ and testimonial pages.
