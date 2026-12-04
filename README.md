# Solace Dental Studio — Landing Page with Online Booking (concept demo)

A conversion-focused website for a fictional dental clinic. The page is built to turn visitors
into booked appointments: a clear call to action, transparent prices, social proof, and a
booking flow that takes under a minute.

![Hero](docs/d-hero.png)

## Features

- Hero with primary and secondary calls to action and trust signals
- Services grid with prices and durations
- Team profiles, patient reviews and FAQ
- **3-step online booking**: treatment → date and free time slot → contact details (with validation) → confirmation
- Fully responsive, mobile-first layout
- All copy in one file (`src/lib/content.ts`) so the owner can edit text without touching layout

| Booking: date & time | Booking: confirmation | Mobile |
|---|---|---|
| ![Date and time](docs/d-book2.png) | ![Confirmation](docs/d-book4.png) | ![Mobile](docs/m-book.png) |

![Services](docs/d-services.png)

## Tech stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · lucide-react · next/font (Fraunces + Plus Jakarta Sans)

## Run locally

```bash
npm install
npm run dev     # http://localhost:3202
```

## Reuse

The same template fits any appointment-based business, such as salons, clinics, studios or
consultants. Change `src/lib/content.ts` and the color palette in `tailwind.config.ts`.

---

Concept demo for portfolio purposes. The clinic, staff, reviews and contact details are fictional.
