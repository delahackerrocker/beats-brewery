# TASK.md — Codex Kickoff Task for Beats Brewery

## Objective

Kick off the **Beats Brewery** project: a custom website for a professional musician with roughly 1,000 tracks to lease non-exclusively or sell exclusively.

The goal of this first task is **not** to build the whole final product.

The goal is to inspect the repo, confirm the current stack, and create the first working foundation for a track licensing storefront.

## Product Summary

The client is a professional musician with a large song/track catalog.

The site should allow customers to:

1. Browse tracks.
2. Preview tracks.
3. Lease a track non-exclusively for a small price, such as `$20`.
4. Buy a track exclusively for a larger price, such as `$200`.
5. Receive secure access to purchased files.
6. Understand clearly that:
   - leases can be sold to multiple people,
   - exclusive purchases remove the track from future sale,
   - previous non-exclusive leases may remain valid unless final legal terms say otherwise.

## Brand Direction

Visual direction:
- Gold and purple.
- Craft beer vibe.
- Down-home but professional.
- Copper, metal, dark wood, worn brass.
- Clean but worn-in.
- Slightly steampunk-y through materials, not through goofy gears.
- Premium music cellar / craft licensing house.

Avoid:
- Kitschy steampunk.
- Overly literal brewery gimmicks.
- Generic beat marketplace visuals.
- Nightclub-only aesthetics.
- Over-designed UI before the commerce model works.

## Required Workflow

Use one Codex context only.

Do not spawn subagents or parallel workers.

Work incrementally.

Do not over-architect.

Make practical commits at natural milestones.

## Step 1 — Repository Inspection

Inspect the repository and report:

- Framework / app stack.
- Package manager.
- Current folder structure.
- Whether TypeScript is enabled.
- Whether styling is already configured.
- Whether auth exists.
- Whether database code exists.
- Whether Stripe/payment code exists.
- Whether file storage exists.
- Whether any admin/dashboard exists.
- Any obvious risks or cleanup needed before building.

Do not make major changes before this inspection.

## Step 2 — Recommend the First Implementation Slice

After inspection, propose the smallest useful first slice.

Preferred first slice if the repo is empty or flexible:

1. Next.js + TypeScript app foundation.
2. Basic design tokens for the brand:
   - deep purple
   - warm gold
   - copper
   - dark wood / charcoal
   - cream/parchment neutral
3. Static sample track catalog page using mock data.
4. Track detail page or track card with:
   - title
   - genre
   - BPM
   - key
   - mood/tags
   - lease price
   - exclusive price
   - lease button
   - exclusive button
   - sold/exclusive unavailable state
5. Clear explanatory copy for lease vs exclusive.

If the repo already has a working app, adapt to the existing structure.

## Step 3 — Data Model Draft

Create a practical initial data model draft in code or docs, depending on the repo state.

Suggested entities:

### Track

Fields:
- id
- title
- slug
- artist_name
- description
- bpm
- musical_key
- genre
- mood
- tags
- duration_seconds
- preview_url
- lease_price_cents
- exclusive_price_cents
- currency
- status
- exclusive_sold_at
- created_at
- updated_at

Suggested statuses:
- draft
- available
- sold_exclusive
- hidden

### TrackAsset

Fields:
- id
- track_id
- asset_type
- storage_key
- public_url if applicable
- created_at

Asset types:
- preview
- lease_package
- exclusive_package
- stems
- artwork

### LicenseTemplate

Fields:
- id
- license_type
- version
- title
- body
- active
- created_at

License types:
- lease
- exclusive

### Purchase

Fields:
- id
- customer_email
- stripe_checkout_session_id
- stripe_payment_intent_id
- total_cents
- currency
- status
- created_at

### PurchaseItem

Fields:
- id
- purchase_id
- track_id
- license_type
- price_cents
- license_snapshot
- created_at

### DownloadToken

Fields:
- id
- purchase_item_id
- token_hash
- expires_at
- max_uses
- used_count
- created_at

## Step 4 — Build Only the First Useful UI

Build a first usable storefront slice.

Minimum acceptable result:
- A landing page that communicates the brand.
- A track catalog section.
- Track cards.
- Mock audio preview UI or real HTML audio if sample files exist.
- Lease and exclusive CTAs.
- Sold/exclusive-unavailable visual state.
- Lease vs exclusive explanation.

Do not implement real payments until the foundation is clear unless the repo is already prepared for Stripe.

## Step 5 — Document Next Steps

Add or update project docs with:

- How to run the app.
- Current assumptions.
- Environment variables needed, even if not yet implemented.
- Next recommended tasks:
  1. Database setup.
  2. Admin track editor.
  3. Stripe Checkout.
  4. Webhook fulfillment.
  5. Secure file storage.
  6. Signed download links.
  7. Bulk import for 1,000 tracks.
  8. License template review with lawyer.

## Important Gotchas to Preserve

### Exclusive purchase race condition

The app must eventually enforce exclusive purchase with server/database logic.

A frontend disabled button is not enough.

Use a database transaction, conditional update, unique constraint, or equivalent so two buyers cannot both acquire the same exclusive track.

### Fulfillment must be webhook-driven

Stripe success redirects are not enough.

Use verified Stripe webhooks to create license records, mark exclusive tracks sold, and generate delivery access.

### License terms need snapshots

Store the exact license text/version accepted during purchase.

Do not rely only on a mutable current template.

### Secure downloads

Purchased audio files must not be public.

Use signed expiring URLs or tokenized downloads.

Public previews should be safe to stream and should not expose full-quality deliverables.

### Catalog metadata matters

With 1,000 tracks, discovery is a core feature.

Design for useful filtering:
- genre
- mood
- BPM
- key
- energy
- instruments
- use case
- tags
- vocal/instrumental if relevant

## Completion Criteria for This Kickoff Task

This task is complete when:

1. The repo has been inspected and summarized.
2. The first implementation slice has been chosen.
3. A small working storefront foundation exists or the repo has a clear implementation plan if blocked.
4. Brand tokens / design direction are represented in code or docs.
5. Lease vs exclusive behavior is clearly represented in the UI or data model.
6. Gotchas are documented for future implementation.
7. The app runs locally, if code was changed.
8. Changes are committed with a clear commit message.

## Suggested Commit Message

`Initialize Beats Brewery storefront foundation`
