# Pen & Page Academia — React + Tailwind CSS

The latest seven-page school website converted into native React components with Tailwind CSS and Vite. The existing layout, colours, typography, photographs, cartoon characters, and animation styles are retained. Branding now uses **Pen & Page Academia** and the supplied SVG emblem.

## Run locally

Extract the ZIP. Open a terminal in the extracted project folder, then run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. These commands work from Windows PowerShell, macOS, or Linux when Node.js and npm are installed. The project was built and checked with Node.js 24.

React uses a development/build server; double-clicking the HTML file is not the way to run this version.

## Build and preview

```sh
npm run build
npm run preview
```

The production output is in `dist/`. The build also creates entry files for the existing `.html` URLs, so all seven routes support direct visits and page refreshes on ordinary static hosting. Serve the contents of `dist/` from the site root.

## Pages

| Page | Route | Component |
| --- | --- | --- |
| Home | `/` or `/index.html` | `src/pages/Home.jsx` |
| About | `/about.html` | `src/pages/About.jsx` |
| Admissions | `/admissions.html` | `src/pages/Admissions.jsx` |
| Academics | `/academics.html` | `src/pages/Academics.jsx` |
| Student life | `/student-life.html` | `src/pages/StudentLife.jsx` |
| News | `/news.html` | `src/pages/News.jsx` |
| Contact us | `/contact.html` | `src/pages/Contact.jsx` |

React Router handles navigation without reloading the document. The original section anchors are retained.

## Source structure

- `src/App.jsx`: shared layout, routes, page titles, and scroll handling.
- `src/components/`: header/footer, original SVG artwork, galleries, academic tabs, day timeline, admission planner, contact form, news cards, counters, and dialogs.
- `src/context/SchoolContext.jsx`: shared dialog state, motion preference, and short mascot confetti effects.
- `src/hooks/`: scoped reveal animation, keyboard tab movement, admissions checklist, and contact draft behaviour.
- `src/data/`: routes, school name, programs, sample articles, and school-day content.
- `src/styles.css`: original design CSS and Tailwind entry directives, plus emblem sizing.
- `tailwind.config.js`: original palette, font families, and content scanning.
- `public/assets/`: original local photographs, fonts, decorative assets, and the supplied school logo.
- `scripts/copy-route-shells.mjs`: production entry files for the seven existing page URLs.
- `licenses/` and `CREDITS.md`: asset notices and attribution.

The implementation uses JSX, props, React state, and hooks. It does not embed the old HTML in an iframe or inject complete pages through `dangerouslySetInnerHTML`. The old standalone DOM scripts have been replaced with React behaviour.

## Design preservation

The original CSS rules have been retained, with font URLs adapted to the React public-assets directory. The only additional visual rules size the new school emblem. The original photographs, local fonts, and supplied logo were checked for byte-for-byte identity. Mascot SVG paths and page structure were converted to JSX while keeping their existing classes and geometry.

The header displays the supplied logo with “Pen & Page” and “Academia”. The footer wordmark, page titles, copyright, and school-name mentions are updated. The logo SVG itself is unchanged.

## Interaction and accessibility

Includes the existing affiliation marquee and pause control, animated school statistics, floating characters, scroll reveals, global animation pause/play, accessible academic/day tabs, program/visit/photo/article dialogs, news filtering and search, gallery filtering, and responsive navigation.

Keyboard navigation, Escape dismissal, dialog focus return, native form validation, reduced-motion preferences, animation cleanup, and React Strict Mode are handled in the React components and hooks.

## Sample data and forms

Affiliations, statistics, sample articles, contact placeholders, and other illustrative school information remain labelled as in the previous version. Add verified school information before using them as real claims.

- The sample visit planner saves a name, program, and preferred date in this browser. It does not make an appointment.
- The admissions planner saves a personal checklist in this browser. It does not apply for a school place or upload documents.
- Both saved plans can be cleared from their controls. If storage is unavailable, they remain usable for the current page session.
- The contact form validates and previews a message. It does not send email or store the message. The copy button acts only when clicked.

Connect real booking, application, or enquiry services when ready. No backend integration is included in this source conversion.
