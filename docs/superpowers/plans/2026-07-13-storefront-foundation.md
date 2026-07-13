# Beats Brewery Storefront Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a tested, responsive Next.js storefront foundation that communicates the Beats Brewery brand and lease-versus-exclusive model.

**Architecture:** Use Next.js App Router server components for the page shell and a focused client catalog component for local filtering and preview selection. Keep sample tracks and pure catalog rules in separate typed modules so the UI can later swap mock data for Supabase without a rewrite.

**Tech Stack:** Next.js 16, React 19, strict TypeScript, CSS, Vitest, ESLint

## Global Constraints

- Use exactly one agent/context and execute inline.
- Do not implement real payments, auth, database, storage, email, or admin tooling.
- Full-quality purchased assets must eventually remain private and use signed, expiring access.
- Exclusive purchase enforcement must eventually be atomic and server/database-side.
- Fulfillment must eventually be driven by verified, idempotent Stripe webhooks.
- Store the accepted license text/version as a purchase-time snapshot.

---

### Task 1: Application Foundation and Catalog Rules

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `vitest.config.ts`, `.gitignore`
- Create: `src/lib/tracks.ts`, `src/lib/catalog.ts`, `src/lib/catalog.test.ts`

**Interfaces:**
- Produces: `Track`, `TrackStatus`, `tracks`, `filterTracks(tracks, query, genre)`, and `canPurchase(track, licenseType)`.

- [ ] Create minimal Next.js, TypeScript, ESLint, and Vitest configuration.
- [ ] Write tests asserting search across metadata, genre filtering, empty results, and unavailable purchase behavior.
- [ ] Run `npm test` and confirm failure because catalog modules do not exist.
- [ ] Implement the typed mock data and minimal pure helpers.
- [ ] Run `npm test` and confirm all tests pass.

### Task 2: Storefront UI

**Files:**
- Create: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Create: `src/components/catalog.tsx`, `src/components/track-row.tsx`, `src/components/icons.tsx`

**Interfaces:**
- Consumes: `Track`, `tracks`, `filterTracks`, and `canPurchase` from Task 1.
- Produces: responsive landing page and interactive mock catalog.

- [ ] Build semantic server-rendered page landmarks and exact approved hero/call-to-action copy.
- [ ] Build a client catalog with labeled search, genre filter, live result count, and demo preview selection.
- [ ] Render available purchase actions and a clear sold-exclusive state from `canPurchase`.
- [ ] Implement brand tokens, responsive layout, focus styles, and reduced-motion behavior in global CSS.
- [ ] Run `npm run lint`, `npm test`, and `npm run build`.

### Task 3: Architecture and Handoff Documentation

**Files:**
- Create: `docs/architecture/data-model.md`, `.env.example`, `README.md`

**Interfaces:**
- Produces: practical future schema, local run instructions, explicit assumptions, and sequenced next tasks.

- [ ] Document the proposed tables and atomic exclusive-sale/webhook/download invariants.
- [ ] Document installation, development, tests, build, current limitations, and environment placeholders.
- [ ] Re-run the complete verification suite.
- [ ] Verify desktop and mobile renderings against `docs/design/storefront-reference.png` and record the fidelity ledger in the final handoff.
- [ ] Commit with `Initialize Beats Brewery storefront foundation`.
