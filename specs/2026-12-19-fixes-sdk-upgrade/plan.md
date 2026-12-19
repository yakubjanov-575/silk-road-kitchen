# Phase 6 — Fixes & Expo SDK Upgrade — Plan

## Task Groups
1. Upgrade the project to the current Expo SDK (58) so it opens in the Expo Go app from the store, and add the web packages (`react-native-web`, `react-dom`, `@expo/metro-runtime`) so `w` opens the app in a browser.
2. Book a table: require the guest's name and a phone number (at least 9 digits) and show a clear message instead of saving placeholder data. Highlight the chosen alternative time. Show the name and phone examples in grey, so they do not look like text the guest already typed.
3. Pre-order: if no table has been chosen yet, say so and replace "Confirm booking" with "Choose a table first" (opens `/book`). Show each dish's subtotal on its own line.
4. Make every button we draw ourselves at least 56 px tall with 18 pt text: quantity steppers (Dish details, Book a table, Pre-order), date/time pills, text inputs and "Cancel booking".
5. Tab bar: add icons (Home, Menu, Bookings) with `@expo/vector-icons`, and make it taller so the labels are not cut off.
6. Booking confirmed: hide the back arrow so the guest cannot go back and confirm the same booking twice. Make sure a new confirmation code is never used twice.
