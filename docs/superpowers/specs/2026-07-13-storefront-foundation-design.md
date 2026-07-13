# Beats Brewery Storefront Foundation Design

## Scope

Build the first working storefront slice for an otherwise empty repository. The slice includes a branded landing hero, an interactive mock catalog, clear lease-versus-exclusive education, and a practical data-model draft. Authentication, Supabase, Stripe, object storage, admin tooling, and real fulfillment remain intentionally out of scope.

## Architecture

Use the Next.js App Router with strict TypeScript and plain CSS. Keep catalog content in a typed data module, put filtering in a pure tested helper, and use a small client component only for search, genre filtering, and mock preview state. Server-rendered layout and page components own the surrounding brand and explanatory content.

## Visual System

The visual reference is [`docs/design/storefront-reference.png`](../../design/storefront-reference.png). The page uses a dark aubergine background, brass/gold actions, copper rules, parchment content bands, and subtle wood/grain effects. Editorial serif display type is paired with a modern sans-serif body and compact monospace metadata. The signature visual move is a large vinyl-groove circle crossed by a waveform; it is decorative CSS, not a production image.

The container model is open bands and horizontal catalog rails. Cards do not float in a generic grid. Controls use thin brass borders and square-to-soft corners. Motion is limited to small entrance and hover transitions and is disabled when reduced motion is requested.

## Page Structure

1. A simple header with the Beats Brewery wordmark, Catalog and Licensing links, and one catalog CTA.
2. A split hero with the exact heading “Music with character. Rights without guesswork.”, supporting copy, two CTAs, and the vinyl/waveform motif.
3. A parchment filter rail with search and genre selection.
4. An “On tap” catalog of three sample tracks, including an available lease/exclusive state and a sold-exclusive state.
5. A lease-versus-exclusive explanation that states leases may be sold repeatedly and that an exclusive purchase removes future availability while prior leases remain valid unless final terms say otherwise.
6. A restrained footer with the brand promise and implementation-status note.

## Interaction and State

Search matches track title, genre, mood, and tags. Genre selection narrows the same mock list. Preview buttons switch the currently selected track and expose an accessible text status; because the repository contains no audio files, the control is explicitly labeled as a demo preview rather than pretending playback has occurred. Purchase CTAs are non-transactional in this slice and link to the licensing explanation. Sold-exclusive tracks expose no purchase actions.

## Data Boundaries

The initial TypeScript `Track` model covers the storefront fields used by mock data. A separate SQL-oriented architecture document defines the future tables and preservation rules for license snapshots, exclusive-sale atomicity, webhook idempotency, and private delivery assets. No database client is installed yet.

## Testing and Verification

Vitest tests the pure catalog filtering and availability behavior. ESLint and `next build` validate production code. Browser QA covers desktop and mobile layouts, search/filter behavior, preview selection, focus visibility, and the sold state. The rendered page is compared directly with the accepted reference for hierarchy, palette, type, spacing, container model, and responsive collapse.

## Explicit Non-goals

- No real audio, checkout, authentication, database, storage, email, or admin screens.
- No public deliverable URLs.
- No frontend claim that an exclusive sale is reserved or fulfilled.
- No speculative marketplace, royalties, producer, affiliate, or social features.
