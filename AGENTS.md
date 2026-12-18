# Instructions for coding agents

This project is built with spec-driven development.

## Before you do anything
- Read `specs/mission.md`, `specs/tech-stack.md` and `specs/roadmap.md`.
- The design is in `docs/`: wireframes in `docs/wireframes/`, the UML class diagram and sequence diagram in `docs/uml/`. Follow them.

## Rules
- Work on one roadmap phase at a time, on its own git branch.
- Every feature has a folder `specs/YYYY-MM-DD-feature-name/` with `plan.md`, `requirements.md` and `validation.md`.
- Do not add a new library that is not listed in `specs/tech-stack.md` without asking first.
- If the code and the spec disagree, update both the spec and the code.
- Keep the code simple enough for a first-year student to read.

## Accessibility & UX
- All primary buttons are at least `56px` tall with `18pt` bold text (for Aziza's parents).
- All prices are formatted clearly in Uzbek som (`UZS`).

## Checks
- `npx tsc --noEmit` must pass before completing any task.
