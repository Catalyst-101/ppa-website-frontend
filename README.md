# Pen & Page Academia

React, Tailwind CSS, and Vite website for Pen & Page Academia.

## Run locally

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The production output is in `dist/`. The build creates direct-entry HTML files for the seven public routes, so those pages can be opened or refreshed on static hosting.

## Pages

| Page | Route |
| --- | --- |
| Home | `/` or `/index.html` |
| About | `/about.html` |
| Admissions | `/admissions.html` |
| Academics | `/academics.html` |
| Student life | `/student-life.html` |
| News | `/news.html` |
| Contact us | `/contact.html` |

## Content and interactions

- Contact links and address are sourced from the existing school project.
- The News page links to the school's social channels. Dated articles are not displayed without confirmed source material.
- The visit planner stores preferences on the visitor's device; it does not book an appointment.
- The admissions checklist stores notes on the visitor's device; it does not submit an application.
- The contact form prepares a message for copying; it does not send email.
- Animations run by default and respect the device's reduced-motion preference.
- Accreditation names are not displayed until their details can be confirmed.

Stock photo sources and font licenses are documented in `CREDITS.md` and `licenses/`.
