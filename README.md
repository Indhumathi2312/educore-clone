# Educore — Online UI/UX Design Course Platform

Production Next.js (App Router + TypeScript) application built with modular section components and centralized typed data files.

## Project Structure

- `src/app/` — App Router pages (`/`, `/contact`, `/legal/privacy-policy`, `/legal/terms-and-conditions`, `not-found.tsx`) and global styles
- `src/components/layout/` — Navigation (`Navbar`) and `Footer`
- `src/components/sections/` — Modular page sections (Hero, Featured, Overview Bento, Career Deck, Curriculum Accordion, Project Build Coverflow, Process, Student Showcase, Testimonials Carousel, Pricing Toggle, Stats, Instructor, Starter Kit, Community Coverflow, FAQ)
- `src/components/icons/` — Crisp SVG icon components
- `src/data/` — Centralized typed content and configuration files
- `public/` — Production fonts (`Satoshi`, `Satoshi Variable`, `Inter`, `Poppins Variable`) and image assets

## Scripts

```bash
npm run dev     # Start development server
npm run build   # Build production bundle
npm run start   # Start production server
```
