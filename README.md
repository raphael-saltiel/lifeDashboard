# CODING AGENTS: READ THIS FIRST

This is a **handoff bundle** from Claude Design (claude.ai/design).

A user mocked up designs in HTML/CSS/JS using an AI design tool, then exported this bundle so a coding agent can implement the designs for real.

## What you should do — IMPORTANT

**Read the chat transcripts first.** There are 1 chat transcript(s) in `chats/`. The transcripts show the full back-and-forth between the user and the design assistant — they tell you **what the user actually wants** and **where they landed** after iterating. Don't skip them. The final HTML files are the output, but the chat is where the intent lives.

**Read `project/Dashboard Vie.dc.html` in full.** The user had this file open when they triggered the handoff, so it's almost certainly the primary design they want built. Read it top to bottom — don't skim. Then **follow its imports**: open every file it pulls in (shared components, CSS, scripts) so you understand how the pieces fit together before you start implementing.

**If anything is ambiguous, ask the user to confirm before you start implementing.** It's much cheaper to clarify scope up front than to build the wrong thing.

## About the design files

The design medium is **HTML/CSS/JS** — these are prototypes, not production code. Your job is to **recreate them pixel-perfectly** in whatever technology makes sense for the target codebase (React, Vue, native, whatever fits). Match the visual output; don't copy the prototype's internal structure unless it happens to fit.

**Don't render these files in a browser or take screenshots unless the user asks you to.** Everything you need — dimensions, colors, layout rules — is spelled out in the source. Read the HTML and CSS directly; a screenshot won't tell you anything they don't.

## Bundle contents

- `README.md` — this file
- `chats/` — conversation transcripts (read these!)
- `project/` — the `Crée le design d'un dashboard de vie personnel, usage quotidien, mobile-first ma` project files (HTML prototypes, assets, components)

---

## Implementation (React + Vite + TypeScript)

The `Cadence` design is implemented as a **real, data-backed app**, not a static
mock. Every section reads and writes a per-user backend: you sign up, then add /
edit / delete your own habits, notes, calendar events, training sessions, projects
and budget — and it all persists and (with a cloud backend) syncs across devices.
Each account only sees its own data.

### Run it — the app auto-selects a backend

```bash
npm install
npm run dev
```

| Mode | When | Persistence | Sync across devices |
|------|------|-------------|---------------------|
| **firebase** | `.env` has Firebase config | Firestore + accounts | **yes** |
| **supabase** | `.env` has Supabase URL + key | PostgreSQL + accounts | **yes** |
| **local** (default) | no env vars | this browser's `localStorage` | no (single device) |
| **demo** | `VITE_DEMO=1` | in-memory, resets on reload | no |

- **Zero-setup:** `npm run dev` → works immediately, data persists locally.
- **Cross-device sync (recommended → Firebase):** `cp .env.example .env`, fill in
  your Firebase config → the app switches to the synced backend on next start.

`npm run build` typechecks + builds; `npm run preview` serves the build.

**Sync setup guides** (each ~5 min, both end with pasting keys into `.env`):
- [`FIREBASE_SETUP.md`](./FIREBASE_SETUP.md) — Firestore + Firebase Auth, no
  "project limit". Security via [`firestore.rules`](./firestore.rules).
- [`SUPABASE_SETUP.md`](./SUPABASE_SETUP.md) — Postgres; run `supabase/schema.sql`.

On first login you can seed realistic starter data or start blank. All backends
expose the same tiny query surface (see `src/lib/`), so sections and the data
store are backend-agnostic.

### What's real

- **Agenda** — week/month calendar on real dates; add/complete/delete events; event
  dots and quick-cards derive live from your data.
- **Entraînement** — this week's sessions, load and discipline split derived from
  calendar events tagged nage/velo/course; mark sessions done.
- **Habitudes** — tap to check; streaks and the 30-day heatmap are computed from
  the real check log; add/remove habits.
- **Santé** — Whoop card (device sample) + Dexcom connect/connected state persisted
  in settings; glycemia unit toggle persists.
- **Finances** — editable monthly budget and spend-by-category; "reste à dépenser"
  computed live.
- **Projets pro** — add/edit/delete missions, cycle status, track progress.
- **Brain dump** — add/delete notes, reachable anywhere via the floating button.
- **Réglages** — preferences + sign out; sidebar on desktop ≥900px, bottom tabs on mobile.

### Source layout

- `src/Root.tsx` — gates: config-needed → login → data-load → welcome → app
- `src/App.tsx` — dashboard shell: routing, sidebar, bottom nav, FAB, note overlay
- `src/auth/` — Supabase auth context + login/signup screen
- `src/data/store.tsx` — loads all entities and exposes CRUD actions (the data layer)
- `src/data/derive.ts` — streaks, heatmap, training-week computed from raw rows
- `src/sections/` — one component per screen, each consuming the store
- `src/lib/` — backend selector (`supabase.ts`) + adapters: Firebase
  (`firebaseClient.ts`), Supabase, and the in-memory/localStorage client
  (`memoryClient.ts`); plus date helpers
- `src/screens/` — config / loading / welcome gate screens
- `src/components/kit.tsx`, `src/ui.tsx` — shared UI primitives
- `src/theme.ts` — the warm palette and tag/status colors
- `supabase/schema.sql` — tables, RLS policies, and the seed function
