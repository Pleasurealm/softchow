# SoftChow — Data model

Minimum entities and relationships for V1.

## Entities

### `users`
Account + profile.
- `id`, `name`, `username`, `avatar_url`, `bio`
- Roles surfaced in search: *taste maker*, *taste supplier*

### `follows`
Directed follow graph.
- `follower_id → users.id`
- `followee_id → users.id`

### `restaurants`
Seeded from open data (Google Places / OSM), starting with London.
- `id`, `name`, `address`, `opening_hours`, `lat`, `lng`, `source`

### `dishes`
User-contributable.
- `id`, `restaurant_id → restaurants.id`, `name`, `photo_url`, `created_by → users.id`

### `lists`
A Wishlist or a Chowlist.
- `id`, `owner_id → users.id`, `title`, `cover_url`
- `type`: `wishlist` (want to try) | `chowlist` (tried, rated & recommended)
- `privacy`: `private` (closed) | `open` (visible to all) | `gated` (approved few)

### `list_items`
Membership of a restaurant/dish in a list.
- `id`, `list_id → lists.id`, `restaurant_id → restaurants.id`, `dish_id → dishes.id?`
- `rating`, `note`

### `list_access`
Approved viewers for `gated` lists.
- `list_id → lists.id`, `user_id → users.id`

### `likes`
Bookmark-style, thematically categorised.
- `user_id → users.id`, `target_type` (restaurant | dish | list), `target_id`, `theme`

### `activity`
Powers the Following feed.
- `id`, `actor_id → users.id`, `verb`, `object_type`, `object_id`, `created_at`
- e.g. *actor=Alan, verb=added, object=River Cafe, to Chowlist*

### `notifications`
- `id`, `user_id → users.id`, `type`, `payload`, `read_at`

## Key flows

- **Save** → creates/updates a `list_items` row (choose existing list or create new).
- **Resonance loop** → query users whose `list_items` reference *my* recommendations;
  surface them for vetting → follow.
- **List change** → writes an `activity` row and fans out `notifications` to followers.
