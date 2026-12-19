# Phase 6 — Fixes & Expo SDK Upgrade — Requirements

## Scope
Review of Phases 1–5 found problems: the app did not open in the current Expo Go or in the browser, and a few screens broke the rules in `AGENTS.md` and the earlier specs. This phase fixes them. No new screens are added.

## Decisions
- Expo SDK 58 (React Native 0.88, React 19, Expo Router 58). Versions are chosen by `npx expo install`, so they match the SDK.
- `@expo/vector-icons` is added for the tab bar icons. It is Expo's own icon set and is listed in `specs/tech-stack.md`.
- A phone number is accepted when it has at least 9 digits; spaces, `+` and dashes are allowed.
- The header back arrow drawn by Expo Router is left as it is: it is standard navigation, not one of our buttons.

## Context
- Rules: `AGENTS.md` (buttons ≥ 56 px, 18 pt text).
- Design: `docs/wireframes/`, `docs/uml/`.
