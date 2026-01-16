# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static multi-page website (MPA) for a corporate services company. The site showcases services and captures leads via forms. No e-commerce or payment processing.

**Pages:** Home, About Us, Services (catalog + individual service pages), Contact, Legal (Privacy + Terms)

## Tech Stack

- **Build:** Vite (MPA mode)
- **Markup:** HTML5
- **Styles:** Sass + Bootstrap 5
- **Scripts:** Vanilla JS (ES Modules)

**Prohibited:** React, Vue, Tailwind, jQuery, GSAP, or any heavy libraries.

## Commands

```bash
npm install          # install dependencies
npm run dev          # development server
npm run build        # production build
```

## Architecture

```
/src
  ├── index.html              # home page
  ├── /pages/*.html           # each page as independent HTML
  ├── /scss/main.scss         # single entrypoint, imports Bootstrap
  └── /js/main.js             # entrypoint, conditionally loads modules
/public/img/                  # static images
```

## Critical Rules

### Sass/Bootstrap
- Override Bootstrap variables **before** importing Bootstrap
- Use Bootstrap for grid and components only

### Performance
- Animations: only use `transform` and `opacity` properties
- Images: always add `loading="lazy"`

### UI Effects
- **Scroll animations:** IntersectionObserver + CSS transforms
- **Parallax:** requestAnimationFrame (disable on mobile if it affects FPS)
- **Hovers:** CSS pseudo-elements (::before/::after)
- **Carousels:** Bootstrap Carousel only when necessary

### SEO & Accessibility
- Semantic HTML structure
- One `<h1>` per page
- Unique meta tags per page
- Proper focus states for keyboard navigation

### Forms
- Client-side validation required
- Honeypot field for anti-spam
- Secure endpoint for submission
