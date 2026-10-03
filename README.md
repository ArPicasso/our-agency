# Agency landing page concept

A landing page for a small international web studio, in Russian and English. It is a **design and front-end concept**: the case studies, testimonials, statistics and contact details are placeholder content.

## What it does

- Sections: hero, services, portfolio with filters, process, pricing, team with a world map, contact
- Language switch between Russian and English, texts kept in `lib/i18n.tsx`
- Content separated from layout: projects, services, pricing and team live in `data/*.ts`
- Static export for GitHub Pages with a deploy workflow

## Stack

Next.js 15 (static export) · React 19 · TypeScript · Tailwind CSS 3 · Framer Motion · Radix UI · react-hook-form with zod

## How to run

```bash
git clone https://github.com/ArPicasso/our-agency.git
cd our-agency
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```
