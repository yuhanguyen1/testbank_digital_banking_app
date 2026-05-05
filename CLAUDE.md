# Project: TestBank Digital Banking App Prototype

## Overview
- **Goal:** Rapidly build a functional prototype of a mobile-first digital banking app (TestBank) that demonstrates core retail banking journeys — login, dashboard overview, account & card management, fund transfers, scan-to-pay, transaction history & alerts, and security/profile settings — for stakeholder demos, usability validation, and refinement of user stories before engineering hand-off.
- **Focus:** Speed and functionality over perfect code or architecture. Ship clickable flows that look and behave like the real product so we can validate UX, gather feedback, and unblock backlog grooming.
- **Rules:** No backward compatibility needed. Data can be regenerated. Use mock data and in-memory state freely; throw away and rebuild screens whenever it's faster than refactoring.

## Tech Stack
- **Framework:** Next.js 15 (App Router) — file-based routing maps cleanly to the existing screen folders (`login_welcome`, `dashboard_overview`, `my_accounts_cards`, `transfer_funds`, `scan_to_pay`, `history_alerts`, `security_profile`).
- **Language:** TypeScript
- **Styling:** Tailwind CSS (matches the existing `code.html` files in each screen folder, which already use Tailwind via CDN with the TestBank design tokens)
- **Database:** None for v1 — use a local `mockData.ts` (accounts, cards, transactions, payees) and React state. If persistence is needed later, drop in SQLite via Prisma; expect to wipe and recreate freely.
- **Fonts:** Spline Sans (headings) + Lexend (body), loaded from Google Fonts per the design system.
- **Icons:** Material Symbols Outlined (already referenced in the existing HTML).

## Prototyping Philosophy
- Choose simplicity over complexity. One file per screen is fine; co-locate components until duplication hurts.
- If a component takes too long, hardcode it first. Real numbers, real-looking transaction lists, real merchant names — fake the data, ship the screen.
- Prioritize UI interactivity in the frontend. Buttons should do *something* (toast, route change, modal, optimistic state update) even when the backend is mocked.
- Reuse the existing static HTML in each screen folder as the visual source of truth — port markup directly into React components rather than redesigning.
- Treat the design system in `testbank_design_system/DESIGN.md` as the contract. Stick to the documented color tokens, spacing scale, and typography hierarchy.
- Mobile-first. The screens are designed at mobile widths; design and test at ~390px viewport before worrying about desktop.

## Key Commands
- **Run app:** `npm run dev`
- **Build:** `npm run build`
- **Lint:** `npm run lint`
- **Run tests:** `npm test` (only if/when we add a test for a critical flow — not required for prototype work)

## Coding Standards
- Use modern syntax: TypeScript, React Server Components where they help, async/await, optional chaining, nullish coalescing.
- Use Tailwind CSS for styling, keep it inline. No CSS modules, no styled-components, no separate stylesheets except `globals.css` for font imports and the Tailwind config extension.
- Pull colors from the design system tokens (`primary`, `primary-container`, `text-primary`, `text-secondary`, `surface`, `error`, etc.) — do not introduce ad-hoc hex values.
- Keep components small and functional. Prefer plain function components with hooks; avoid class components and unnecessary abstraction.
- Default border radius `6px`, default card shadow `rgba(0,0,0,0.1) 0px 5px 25px 0px`, minimum touch target `48×48px` per the design system.
- Type props explicitly; allow `any` only when interop with mock data fixtures makes it pragmatic.
- Co-locate mock data, types, and helpers next to the screen that uses them until something is shared by 2+ screens — only then promote to `/lib` or `/data`.

## Prohibitions
- Do not spend time on authentication unless necessary. The login screen can route straight to the dashboard on submit; no real auth, no JWT, no password hashing.
- Do not create complex database migrations; feel free to drop and recreate. If we add a DB, schema lives in one file and gets reset on every `npm run dev`.
- Do not over-engineer state management — `useState`, `useReducer`, and React Context are enough. No Redux, Zustand, or RTK unless a screen genuinely demands it.
- Do not build out admin tooling, error monitoring, analytics pipelines, CI/CD, or production deployment configuration. This is a prototype.
- Do not invent new visual patterns. If a layout question comes up, check `testbank_design_system/DESIGN.md` and the existing `code.html` first.
- Do not implement real payments, real KYC, or anything that would require an actual financial service integration. Mock everything.
