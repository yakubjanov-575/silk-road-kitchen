# Phase 6 — Fixes & Expo SDK Upgrade — Validation Checklist

- [x] `npm install` finishes without errors on a fresh clone.
- [x] `npx tsc --noEmit` passes.
- [x] `npx expo export --platform web` builds the app, and pressing `w` after `npx expo start` opens it in a browser.
- [ ] The app opens in Expo Go on a real phone (scan the QR code from `npx expo start`).
- [x] Book a table with an empty name shows "Please enter your name." and does not continue.
- [x] Book a table with an empty phone shows "Please enter your phone number…" and does not continue.
- [x] Empty name and phone fields show their examples in grey, not in the normal text colour.
- [x] Opening Pre-order from the Menu before choosing a table shows "No table chosen yet" and a "Choose a table first" button.
- [x] Table for 4 on Fri, Dec 18 at 19:00 with 1 Samarkand Plov and 2 Achichuk Salads: total 81 000 UZS, kitchen starts at 18:00.
- [x] When all 4+ seat tables are taken at 19:00, the app offers 18:00, 20:00 and 21:00; picking 20:00 continues.
- [x] All our buttons on Home, Dish details, Book a table, Pre-order and My bookings are at least 56 px tall.
- [x] Tab bar shows an icon and the full label for Home, Menu and Bookings.
- [x] Booking confirmed has no back arrow.
- [x] "Cancel booking" changes the status to CANCELLED.
