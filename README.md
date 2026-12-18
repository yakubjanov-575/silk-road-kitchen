# Silk Road Kitchen — Mobile App

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday evenings every table is taken, and guests wait 40 minutes for plov that takes an hour to cook. This mobile app lets guests browse the menu, book a table, and pre-order dishes so the food is ready when they arrive.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from no-shows, and wants guests to order main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons (≥ 56 px tall, 18 pt text), few steps, clear prices in UZS, working on both Android and iPhone.
- **Guests**: "I want to see the menu with photos and prices, pick a time, and know for sure that my table is booked."

## Project Structure

- `docs/wireframes/` — Wireframes for all 7 screens + User Flow diagram
- `docs/uml/` — Completed UML Class Diagram and Sequence Diagram
- `specs/` — Constitution (`mission.md`, `tech-stack.md`, `roadmap.md`) and feature specs for Phases 1–5
- `app/` — Expo Router screens (Home, Menu, Dish details, Book a table, Pre-order, Booking confirmed, My bookings)
- `types/models.ts` — TypeScript domain model matching `docs/uml/class-diagram.png`
- `data/mockData.ts` — Tashkent menu items (UZS) and restaurant tables
- `services/bookingService.ts` — Table availability check, pre-order total, and kitchen start time calculator

## Running the App

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android/iPhone) or press `w` to open in a browser.
