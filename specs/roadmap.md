# Roadmap

Phases are small: each one is a slice of the app that can be built, checked and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/01-home.png`: restaurant name, photo placeholder, opening hours, large "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category with name, price in UZS, and prep time
- [x] Dish details screen with quantity selector and "Add to pre-order"

## Phase 3 — Book a table
- [x] `Table` mock data and `BookingService.findFreeTable(date, time, guests)`
- [x] Book a table screen (`date`, `time`, `guests`, customer `name` & `phone`)
- [x] Decision handling: if no table is free, suggest alternative times (matches `alt` frame in sequence diagram)

## Phase 4 — Pre-order
- [x] Pre-order screen showing chosen dishes, quantities, editable steppers, total in UZS
- [x] Kitchen start cooking time calculation based on max `prepTimeMin`
- [x] Booking confirmation flow and `Booking confirmed` screen with confirmation code (`#SRK-XXXX`)

## Phase 5 — My Bookings
- [x] My bookings screen listing confirmed and cancelled bookings
- [x] Cancel booking action updating status to `cancelled`
- [x] Quick "+ New booking" button

## Phase 6 — Fixes & Expo SDK upgrade
- [x] Upgrade to Expo SDK 58 and add web support (`w` in `npx expo start`)
- [x] Require name and phone on Book a table
- [x] Pre-order without a table asks the guest to choose one first
- [x] All our buttons ≥ 56 px, tab bar icons and readable labels
- [x] No back arrow on Booking confirmed; unique confirmation codes

Later (not planned yet): online payment, reviews, loyalty points, backend server.
