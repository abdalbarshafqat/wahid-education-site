# Wahid Education website

Plain HTML site, no build step. Netlify publishes this folder as-is.

- `index.html` The whole site: one landing page for the Math Gap Finder Call
- `404.html` Shown for a bad link
- `assets/site.css` All styles
- `assets/site.js` Countdown, booking pop-up, scroll effects, FAQ
- `assets/*.webp` Logo and photos

To edit text, open `index.html` and change it in place; every push to `main` deploys automatically once the repo is linked to Netlify.

Every "Book a call" button opens the booking calendar in a pop-up. The calendar link lives near the bottom of `index.html`, in the `data-src` of the `wb-cal-src` element.

The old pages (`/tutoring`, `/programs`, `/books`, `/about`, `/thanks`) redirect to the home page; see `netlify.toml`.
