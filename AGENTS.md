# AGENTS.md — Beats Brewery Project Rules

## Project Identity

This project is a custom website for a professional musician with a large catalog of tracks/songs to lease and sell.

Working project name: **Beats Brewery**

Core vibe:
- Gold and purple brand palette.
- Craft beer / down-home / professional feel.
- Warm metal, copper, dark wood, worn brass, clean but lived-in surfaces.
- Slight steampunk influence through materials and craftsmanship only.
- Avoid kitschy gears, cosplay steampunk, goofy tavern UI, or anything that feels dorky.
- The site should feel like a premium music cellar / craft licensing house, not a generic beat marketplace.

The business model:
- Tracks can be leased non-exclusively for a smaller price, for example `$20`.
- Multiple customers may lease the same track.
- Tracks can be purchased exclusively for a larger price, for example `$200`.
- Once a track is purchased exclusively, it must be removed from future sale/lease.
- Prior non-exclusive leases generally remain valid unless the final legal agreement says otherwise.

## Global Workflow Rules

Use exactly **one Codex/AI agent/context** for this project by default.

Do not spawn subagents, parallel agents, or multiple AI contexts unless the user explicitly asks for that.

Prefer direct, incremental work:
- Small, verifiable changes.
- Frequent commits at natural milestones.
- Do not over-architect.
- Do not add speculative future-proofing.
- Do not build abstractions before there is a clear need.
- Do not create mock enterprise systems for a small business storefront.

When unsure, choose the simpler implementation that still protects money, files, and licensing correctness.

## Technical Direction

Preferred custom stack unless the user changes direction:

- **Next.js / React** for the app.
- **TypeScript**.
- **Supabase Postgres** for database/auth/admin data.
- **Cloudflare R2** or equivalent object storage for audio files and delivery packages.
- **Stripe Checkout** for payments.
- **Stripe webhooks** for fulfillment.
- Signed, expiring download URLs for purchased files.
- Admin dashboard for catalog management.
- Minimal styling system at first, but with a clear design-token foundation for gold/purple/copper/wood.

If the existing repo already has a different stack, inspect it first and adapt rather than blindly replacing it.

## What Matters Most

The hard part is not the pretty UI.

The hard parts are:
1. Correct lease vs exclusive logic.
2. Preventing exclusive purchase race conditions.
3. Secure file delivery.
4. Clear purchase/license records.
5. Good catalog metadata and search/filtering.
6. Admin tools that can handle roughly 1,000 tracks.
7. Webhook-based fulfillment so paid orders are not lost.

Prioritize these over decorative UI flourishes.

## MVP Scope

Build toward an MVP that supports:

### Customer-facing
- Home / landing page.
- Track catalog.
- Track detail page.
- Audio previews.
- Filters/search by useful music metadata.
- Lease purchase flow.
- Exclusive purchase flow.
- Clear explanation of lease vs exclusive.
- Post-purchase download access.
- Receipt/license confirmation email if email service is configured.

### Admin-facing
- Add/edit tracks.
- Upload or reference preview audio.
- Upload or reference deliverable files.
- Set lease price.
- Set exclusive price.
- Set availability status.
- Set metadata such as:
  - title
  - artist/producer
  - BPM
  - key
  - genre
  - mood
  - tags
  - duration
  - explicit/clean if applicable
  - preview URL
  - lease package file
  - exclusive package file
- View purchases.
- See whether a track is still available for exclusive sale.

## Commerce and Licensing Rules

### Lease / Non-Exclusive

A lease:
- Can be sold repeatedly.
- Does not remove the track from the site.
- Grants rights according to the selected license template.
- Should create a permanent purchase/license record.

### Exclusive Purchase

An exclusive purchase:
- Can only happen if the track is still exclusive-available.
- Must atomically mark the track as no longer available for lease or sale.
- Must not rely on client-side checks.
- Must be enforced by the database/server.
- Must preserve a purchase/license record.

Use a transaction, constraint, or conditional update so two customers cannot successfully buy the same exclusive track.

### License Snapshots

Store the exact license terms accepted at purchase time.

Do not rely only on the current license template, because the template may change later.

Each purchase/license should include:
- track id
- buyer/customer id or email
- license type
- price paid
- currency
- Stripe session/payment id
- purchase timestamp
- license text snapshot or license template version
- delivery file references
- download/access token history if implemented

## File Security Rules

Do not expose full-resolution purchased audio files through public URLs.

Use:
- Private object storage.
- Signed expiring URLs.
- Download tokens tied to purchases.
- Preview files that are lower-bitrate, watermarked, tagged, or otherwise safe for public streaming.

Never use frontend-only logic to protect downloads.

## Stripe Rules

Use Stripe Checkout for MVP unless the user asks otherwise.

Fulfillment must be driven by Stripe webhooks, not only by return/success page redirects.

Webhook fulfillment should:
1. Verify the Stripe event signature.
2. Check idempotency so the same event is safe to receive more than once.
3. Create purchase/license records.
4. For exclusive purchases, atomically mark the track unavailable.
5. Generate download access.
6. Send confirmation email if email is configured.

Do not mark purchases fulfilled before payment is confirmed.

## Database Design Guidance

Start with a small practical schema. Suggested tables:

- `tracks`
- `track_assets`
- `license_templates`
- `customers`
- `purchases`
- `purchase_items`
- `download_tokens`

Do not add marketplace, multi-producer, royalties, affiliate, or social features unless requested.

## Design Rules

The UI should feel:
- Warm.
- Premium.
- Clean.
- Human.
- Slightly worn.
- Trustworthy.
- Music-first.

Use the craft brewery metaphor lightly:
- “On Tap” may mean available tracks.
- “Reserve” may mean exclusive or featured tracks.
- “Flight” may mean playlist/cart.
- “Brew Notes” may mean BPM/key/mood/instrumentation.

Do not overdo the metaphor.

Avoid:
- Gear icons everywhere.
- Fake pipes all over the UI.
- Brown unreadable sludge.
- Excessive distressed textures.
- Generic nightclub beat-store aesthetics.
- Random AI art as production assets unless explicitly requested.

## Coding Standards

- TypeScript strictness preferred.
- Keep components small and purposeful.
- Avoid giant files.
- Avoid premature generalization.
- Use clear names over clever names.
- Make errors visible in development.
- Protect secret keys and webhook secrets.
- Keep `.env.example` updated when adding required environment variables.
- Never commit secrets.

## Commit Guidance

Commit at natural, reviewable milestones.

Examples:
- Initial scaffold.
- Data schema.
- Track catalog UI.
- Audio preview player.
- Stripe Checkout setup.
- Webhook fulfillment.
- Admin track editor.
- Signed download flow.

For long import/catalog tasks, commit after each meaningful batch.

## Before Building

First inspect the repository.

Report:
- Existing stack.
- Package manager.
- App structure.
- Whether a database/storage/payment system already exists.
- Gaps between existing code and the MVP described here.

Then propose the smallest useful first implementation step and proceed.
