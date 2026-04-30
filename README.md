# LowTide Penthouse

Booking-inquiry website for the LowTide Penthouse. Single-page Next.js site with an availability calendar driven by the Airbnb iCal feed and a `mailto:`-based inquiry flow.

## Quick start

```bash
npm install
cp .env.example .env.local   # then paste your Airbnb iCal URL into .env.local
npm run dev
```

Open http://localhost:3000.

## Configuration

Two places to edit before going live:

1. **`.env.local`** — set `AIRBNB_ICAL_URL` to your Airbnb listing's iCal export URL. Get it from
   *Airbnb listing → Calendar → Availability settings → Sync calendars → Export calendar*.
   The site refreshes blocked dates hourly (see `revalidate` in `app/page.tsx`).
   If left empty, the site still runs — only past dates are disabled in the calendar.

2. **`lib/site.ts`** — single source of truth for property details: name, tagline, email,
   nightly price, cleaning fee, address, amenities, gallery URLs, etc.

## How the booking flow works

1. Visitor picks a date range and party size in the calendar.
2. Past dates and Airbnb-booked ranges are disabled.
3. Clicking **Request to book** opens the visitor's email app with a pre-filled message
   (dates, guests, name, estimated total) addressed to `SITE.email`.
4. You reply manually to confirm. No payments handled by this site.

## Structure

```
app/page.tsx              landing page (server component, fetches iCal)
app/layout.tsx            root layout, fonts, metadata
app/globals.css           Tailwind v4 + DayPicker styles
lib/site.ts               owner-editable content & constants
lib/availability.ts       fetches & parses the Airbnb iCal feed
components/Hero.tsx
components/Gallery.tsx
components/About.tsx
components/Amenities.tsx
components/Location.tsx
components/BookingForm.tsx  client component — DayPicker + mailto builder
components/Footer.tsx
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · `react-day-picker` · `node-ical` · `lucide-react`.
