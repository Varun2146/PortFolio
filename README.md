# Varun J — Portfolio

Production-ready React + TypeScript + Tailwind + Framer Motion portfolio.

## Getting started
```bash
npm install
npm run dev       # local dev server
npm run build     # production build to /dist
```

## Editing content
Everything text-based (name, roles, projects, skills, certifications, experience,
resume link, social links) lives in a single file:

`src/data/portfolio.ts`

Update that file and every section re-renders automatically — no need to touch
component code for content changes.

## Wiring up the contact form (EmailJS)
`src/components/Contact.tsx` uses `@emailjs/browser`. Create a free account at
emailjs.com, then set these three values (service ID, template ID, public key)
either directly in `Contact.tsx` or via a `.env` file + `import.meta.env`.

## Resume file
Drop your PDF at `public/resume/Varun-J-Resume.pdf` — the Download Resume
buttons already point there.

## Folder structure
```
src/
  components/   UI sections (Hero, About, Skills, Projects, ...)
  data/         portfolio.ts — all content
  hooks/        useTheme, useTypewriter, useCountUp
  index.css     design tokens + Tailwind layers
public/
  favicon.svg, robots.txt, sitemap.xml, site.webmanifest
```
