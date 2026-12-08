# Azmat Homestay Boys Hostel Website

A responsive front-end website presenting hostel accommodation, amenities, rooms, reviews and contact information for prospective residents.

**Live preview:** https://zulqarnain-saeed.github.io/Azmat-Homestay-Boys-hostel-/

## Features

- Landing page and accommodation overview
- Room and amenities sections
- Review and contact presentation
- Responsive navigation, animated sections and scrolling effects
- WhatsApp-oriented inquiry interaction

## Technologies

- HTML5 and CSS3
- JavaScript for navigation, animations and form interactions
- Local image assets

## Run locally

Open `index.html` in a browser or serve the project directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Repository structure

- `index.html` — page structure
- `style.css` — styling and responsive layout
- `script.js` — UI effects and inquiry behavior
- `hero.jpg`, `room.jpg` — images

## Scope and limitations

The contact form is **front-end only**: the JavaScript simulates a send state and opens WhatsApp; there is no backend that submits or stores inquiries. Form data handling and WhatsApp prefill behavior should be tested before production deployment. Ratings, availability and business details should be confirmed with the operator.
