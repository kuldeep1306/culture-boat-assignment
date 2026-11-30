# Cultre Boat — Website Redesign (Task 1)

A modern editorial redesign of two flagship pages for **Cultre Boat** (`cultreboat.com`), a New Delhi-based creative studio specializing in Brand Strategy, Public Relations (PR), Social Media Management, and Digital Creation.

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router v7**
- **Lucide React** icons

## Redesigned Pages

1. **Home Page (`/`)** — Asymmetric editorial hero, client marquee strip, studio philosophy (`#about`), interactive 4-discipline capabilities selector (`#services`), featured case study previews, studio methodology band, and a validated project inquiry form (`#contact`).
2. **Work & Clients Page (`/work`)** — Dedicated portfolio and client directory featuring category filtering (`All`, `Fashion & Apparel`, `Accessories & Lifestyle`, `Beauty & Wellness`, `Food & Hospitality`), live search across brands and services, interactive campaign brief modals, and Cultre Boat's client roster.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Vercel Deployment

`vercel.json` is preconfigured with SPA rewrite rules so `/work` and nested routes resolve cleanly to `index.html`.
# culture-boat-assignment
