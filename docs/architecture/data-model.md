# Initial Data Model Draft

This is the practical target model for the first Supabase migration. It is documentation only; the kickoff storefront still uses typed mock data.

## Tables

### `tracks`

| Column | Suggested type | Notes |
| --- | --- | --- |
| `id` | `uuid primary key` | Generated server-side. |
| `title` | `text not null` | Customer-facing title. |
| `slug` | `text unique not null` | Stable public route key. |
| `artist_name` | `text not null` | Producer/artist credit. |
| `description` | `text not null default ''` | Catalog/detail copy. |
| `bpm` | `smallint` | Validate a practical positive range. |
| `musical_key` | `text` | Human-readable key. |
| `genre`, `mood` | `text` | Promote to reference tables only if the admin workflow needs it. |
| `tags` | `text[] not null default '{}'` | Indexed catalog discovery terms. |
| `duration_seconds` | `integer` | Positive duration. |
| `preview_url` | `text` | Public, safe preview only; never a deliverable. |
| `lease_price_cents`, `exclusive_price_cents` | `integer not null` | Non-negative integer money values. |
| `currency` | `text not null default 'USD'` | ISO currency code. |
| `status` | enum/text check | `draft`, `available`, `sold_exclusive`, `hidden`. |
| `exclusive_sold_at` | `timestamptz` | Set in the exclusive fulfillment transaction. |
| `created_at`, `updated_at` | `timestamptz not null` | Database-managed timestamps. |

### `track_assets`

`id`, `track_id`, `asset_type`, `storage_key`, nullable `public_url`, and `created_at`. Asset types are `preview`, `lease_package`, `exclusive_package`, `stems`, and `artwork`. Deliverables use private storage keys; only public-safe previews may have a public URL.

### `license_templates`

`id`, `license_type`, `version`, `title`, `body`, `active`, and `created_at`. Enforce one active template per license type. Updating terms creates a new version rather than mutating the historical version.

### `purchases`

`id`, nullable `customer_id`, `customer_email`, unique `stripe_checkout_session_id`, nullable unique `stripe_payment_intent_id`, `total_cents`, `currency`, `status`, `stripe_event_id`, and `created_at`. The Stripe event/session uniqueness constraints make retries idempotent.

### `purchase_items`

`id`, `purchase_id`, `track_id`, `license_type`, `price_cents`, `license_template_id`, `license_template_version`, `license_snapshot`, delivery asset references, and `created_at`. The snapshot is mandatory and immutable after fulfillment.

### `download_tokens`

`id`, `purchase_item_id`, `token_hash`, `expires_at`, `max_uses`, `used_count`, `revoked_at`, and `created_at`. Store a hash rather than the bearer token. Successful validation issues a short-lived signed object-storage URL and increments usage server-side.

### `customers`

`id`, unique normalized `email`, optional Supabase Auth user id, and timestamps. Checkout may begin as guest email; account linking can follow without changing purchase ownership.

## Critical Invariants

### Exclusive purchase atomicity

Stripe Checkout creation may request an exclusive purchase, but it does not fulfill it. Payment-confirmed webhook fulfillment must run a database transaction that conditionally changes the track from `available` to `sold_exclusive`, sets `exclusive_sold_at`, and inserts the immutable purchase item. The conditional update must affect exactly one row. A disabled frontend button is only presentation and is never the lock.

The checkout/session metadata should carry the track id, requested license type, and server-calculated price reference. The webhook must re-read authoritative database values rather than trusting client-supplied metadata.

### Idempotent fulfillment

Verify the Stripe signature against the raw request body. Record the Stripe event id and give the checkout session id a unique constraint. A duplicate event returns success after confirming the existing fulfilled purchase. Never fulfill from the success redirect.

### License preservation

At purchase time, copy the exact active template body and version into `purchase_items`. Historical receipts and downloads read the snapshot, not the mutable active template.

### Secure delivery

Preview media may be public if it is safe, compressed, and optionally watermarked. Lease packages, exclusive packages, and stems stay in private R2/S3-compatible storage. A server route validates a hashed purchase-bound download token, usage/expiry/revocation, and item ownership before returning a short-lived signed URL.

## Indexing for a 1,000-track Catalog

Start with indexes on `tracks(status)`, `tracks(genre)`, `tracks(mood)`, `tracks(bpm)`, and a GIN index on `tags`. Add a generated text-search vector across title, artist, description, genre, mood, and tags only when real query behavior is available to tune it.
