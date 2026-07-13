# Beats Brewery

Beats Brewery is a custom track-licensing storefront for a professional musician. This kickoff foundation establishes the brand, a searchable mock catalog, lease/exclusive purchase states, and the data-contract direction for future commerce.

## Current Stack

- Next.js 16 App Router
- React 19
- Strict TypeScript
- Plain CSS with project-specific design tokens
- Vitest for catalog and component behavior
- npm package management

There is no auth, database, Stripe, object storage, email, or admin integration yet. Buttons explain the intended licensing path; they do not initiate payment.

## Run Locally

Requires Node.js 20.9 or newer.

```powershell
npm.cmd install
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000).

Quality checks:

```powershell
npm.cmd test
npm.cmd run lint
npm.cmd run build
```

## Build the FTP Package

```powershell
npm.cmd run build
npm.cmd run verify:dist
```

The production build writes a fully static site to `dist/`. Upload the **contents** of `dist/` into the server directory that is publicly available at:

`https://practitioner.digital/beats-brewery/`

Keep the generated `_next` directory and its nested structure intact. The production build embeds `/beats-brewery` as its base path, while `npm.cmd run dev` continues to run locally at the site root.

This static package includes the current interactive search, genre filter, preview-selection feedback, and sold-exclusive state. It does not include live payments, protected downloads, authentication, or database-backed inventory; those features require the later server-side milestones documented below.

`npm.cmd` is shown because some Windows PowerShell configurations block the `npm.ps1` shim. On macOS/Linux or an unrestricted shell, use `npm` normally.

## Foundation Structure

- `src/app`: page shell, metadata, and global brand styling.
- `src/components`: interactive catalog and focused track-row UI.
- `src/lib`: typed sample catalog and pure catalog rules.
- `docs/architecture/data-model.md`: proposed commerce/storage model and correctness invariants.
- `docs/design/storefront-reference.png`: visual reference used for this implementation.

## Assumptions

- Sample tracks, prices, artist name, and metadata are illustrative.
- Lease and exclusive legal terms require a lawyer-reviewed final template.
- Existing valid leases generally survive a later exclusive purchase unless the final agreement specifies otherwise.
- Public previews will be safe streaming derivatives, not production deliverables.
- Exclusive fulfillment will be atomic and server/database-enforced.
- Purchase fulfillment will be driven by verified, idempotent Stripe webhooks.
- Every fulfilled item will preserve the exact accepted license text/version.

## Environment

The mock storefront needs no environment variables. `.env.example` records the planned Supabase, Stripe, R2, and application URL names so future milestones can keep secrets server-only. Never commit populated environment files.

## Recommended Next Milestones

1. Create the Supabase schema and atomic exclusive-sale fulfillment function.
2. Build the admin track editor and private asset-reference workflow.
3. Add Stripe Checkout using server-calculated products and prices.
4. Add signature-verified, idempotent webhook fulfillment.
5. Configure private R2 storage and safe public preview handling.
6. Add purchase-bound tokens and signed, expiring download links.
7. Add a validated CSV/bulk-import flow for roughly 1,000 tracks.
8. Have a lawyer review and version the lease and exclusive templates.

Do not start real checkout until the database transaction and license snapshot rules are ready; those constraints protect inventory and buyer rights.
