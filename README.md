# Clarity Website

A responsive business landing page built with HTML, CSS (SCSS), Bootstrap, and vanilla JavaScript.

## Sections

- **Navbar** — sticky navigation with dropdown menus (including nested dropdown)
- **Landing** — hero section with animated counters
- **About** — company story with stats card
- **Services** — service cards
- **Portfolio** — filterable gallery with image slider
- **Team** — team members
- **Testimonials** — Swiper.js slider
- **Contact** — contact form
- **Footer**

## Features

- Responsive design (Bootstrap grid)
- Animated number counters on load
- Portfolio filter by category (with fade transition)
- Image slideshow overlay on portfolio items
- Nested dropdown menu with custom toggle
- Mobile navbar toggler
- Scroll-to-top button
- Swiper.js testimonials slider

## Tech Stack

- HTML5
- SCSS / CSS3
- Bootstrap 5
- Font Awesome
- Swiper.js
- Vanilla JavaScript

## Project Structure

```
├── index.html
├── scss/
│   ├── main.scss
│   ├── main.css
│   ├── bootstrap.min.css
│   └── all.min.css
├── css/
│   └── swiper-bundle.min.css
├── js/
│   ├── main.js
│   ├── bootstrap.bundle.min.js
│   ├── swiper-bundle.min.js
│   └── all.min.js
└── img/
    ├── portfolio/
    ├── about/
    └── misc/
```

## Getting Started

Just open `index.html` in a browser — no build step needed.

If you want to edit styles, compile `main.scss`:

```bash
sass scss/main.scss scss/main.css --watch
```
