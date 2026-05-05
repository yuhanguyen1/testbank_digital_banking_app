# TestBank — Digital Banking Prototype

A mobile-first prototype of a retail digital banking app, built to validate UX flows and unblock backlog grooming before engineering hand-off.

> Speed and functionality over perfect code. Mock data, in-memory state, clickable flows that look and behave like the real product.

## Tech Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS 3** with the TestBank design tokens baked into `tailwind.config.ts`
- **Spline Sans** (headings) + **Lexend** (body), loaded from Google Fonts
- **Material Symbols Outlined** for iconography
- No backend, no database — `data/mockData.ts` holds accounts, cards, payees, transactions, notifications

## Features

| Flow | Route | Highlights |
|------|-------|------------|
| 🔐 **Onboarding & Auth** | `/login` | Username + password, show/hide toggle, biometric login button, "forgot password" |
| 🏠 **Home / Dashboard** | `/dashboard` | Total balance with hide toggle, 4 quick actions (Send / Pay / Request / Scan), recent activity, "earn 4.5% APY" promo |
| 💳 **Accounts & Cards** | `/accounts` | Combined balance hero, horizontal card carousel with **freeze/unfreeze**, expandable details, linked accounts list |
| 💸 **Fund Transfer** | `/transfer` | 3-step wizard (account → recipient search → amount with quick presets) → review screen → success receipt with reference number. `?mode=pay\|request\|send` switches copy. |
| 📷 **Scan-to-Pay** | `/scan` | Camera viewfinder mock, animated scan line, flash toggle, auto-detect → routes to payment confirm |
| 🔔 **History & Notifications** | `/history` | Tab toggle, search + income/expense filter, date-grouped transactions, desktop spending sidebar with category breakdown |
| 🛡️ **Security** | `/security` | Biometric & 2FA toggles, alert toggles, expandable security log with per-device sign-out, PIN/password actions, danger zone |
| 👤 **Profile & Settings** | `/profile` | Avatar with photo-change CTA, inline-editable personal details, preference links |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the root redirects to `/login`. Submitting the form (with any credentials) drops you on the dashboard.

### Other commands

```bash
npm run build    # Production build
npm run start    # Run the production build
npm run lint     # Lint
```

## Project Structure

```
.
├── app/                       # App Router pages (one folder per screen)
│   ├── layout.tsx             # Root layout, font + global styles
│   ├── globals.css            # Tailwind directives, font imports, animations
│   ├── page.tsx               # Redirects → /login
│   ├── login/
│   ├── dashboard/
│   ├── accounts/
│   ├── transfer/
│   ├── scan/
│   ├── history/
│   ├── security/
│   └── profile/
├── components/
│   ├── AppShell.tsx           # TopAppBar + BottomNav wrapper
│   ├── TopAppBar.tsx          # Desktop nav + mobile header
│   ├── BottomNav.tsx          # Mobile bottom tab bar
│   ├── Icon.tsx               # Material Symbols wrapper
│   ├── Toggle.tsx             # Accessible switch
│   └── Toast.tsx              # Bottom-anchored toast
├── data/
│   └── mockData.ts            # Accounts, cards, payees, transactions, notifications, formatCurrency
├── wireframes/                # Original static HTML wireframes (visual source of truth)
├── DESIGN.md                  # TestBank design system (colors, type, spacing, components)
├── CLAUDE.md                  # Working agreement for the prototype
├── tailwind.config.ts         # Design tokens → Tailwind theme
└── ...
```

## Design System

All visual decisions follow **`DESIGN.md`** and the existing wireframes in `wireframes/<screen>/code.html`. The design tokens (color, spacing, font sizes) are mirrored into `tailwind.config.ts` so any class like `bg-primary-container`, `text-text-secondary`, `p-md`, or `text-h3` resolves to the documented value.

Quick reference:

- **Primary CTA** — `bg-primary-container` (`#87E64B`) on `text-text-primary`
- **Card surface** — `bg-surface-container-lowest` (`#FFFFFF`) with `shadow-card`
- **Default radius** — `rounded-lg` (8px) for cards/buttons, `rounded-xl` (12px) for prominent containers
- **Body text** — `font-body text-body` (Lexend 15/24)
- **Headings** — `font-h3 text-h3` (Spline Sans 18/28) and up
- **Touch targets** — minimum `h-12` / `w-12` (48×48)

## Mobile-First

The screens are designed at ~390px viewport. Test there first; the desktop layouts add a top nav bar, sidebar columns, and wider containers but no new screens.

- Mobile: bottom tab bar + compact top header
- Desktop (`md:`+): top nav with persistent links, no bottom tab bar

## What's Mocked

- **Auth**: any submission on `/login` lands on the dashboard. No JWTs, no session, no real password check.
- **Money movement**: transfers, payments, and "Add Funds" all show the success state without persisting anywhere — refresh and balances reset.
- **State**: `useState` + React Context only. No Redux, no Zustand, no DB. Reload wipes everything.
- **Notifications & security log**: hard-coded fixtures in `data/mockData.ts`.
- **Scan**: the QR detection is a `setTimeout` — no real camera or QR library.

## Out of Scope

- Real authentication, KYC, or payment integrations
- Persistence, migrations, or any DB
- Admin tooling, analytics, error monitoring, CI/CD
- New visual patterns (always check `DESIGN.md` and the wireframes first)

See `CLAUDE.md` for the full prototyping philosophy and prohibitions.
