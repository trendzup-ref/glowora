# Glowora API Documentation (Milestone 4)

Base URL (local): `http://localhost:3000`
Content-Type: `application/json`
Session Cookie: `glowora_sid` (`HttpOnly`, HMAC-SHA256 signed, `SameSite=Lax`, `Secure` when `NODE_ENV=production` over HTTPS / proxy).

---

## 1. System Health

### `GET /api/health`
Public endpoint checking HTTP server and SQLite connectivity.
- **200 OK**: `{ "status": "ok", "database": "connected", "timestamp": "..." }`
- **500 Error**: `{ "error": "..." }`

---

## 2. Authentication & Session (`/api/auth`)

### `POST /api/auth/register`
Creates a customer account, initializes `user_profiles` and `skin_preferences`, and signs the user in via `glowora_sid`.
- **Body**: `{ "name": string, "email": string, "password": string, "confirmPassword": string, "skinType"?: string, "concerns"?: string[] }`
- **Responses**: `201 Created` (`{ user }`), `400 Validation Error`, `409 Duplicate Email`, `429 Rate Limited`.

### `POST /api/auth/login`
Authenticates an existing active account (`scrypt` + timing-safe compare).
- **Body**: `{ "email": string, "password": string }`
- **Responses**: `200 OK` (`{ user }`), `401 Invalid Credentials`, `403 Disabled Account`, `429 Rate Limited`.

### `POST /api/auth/logout`
Invalidates current session token and clears `glowora_sid`.
- **200 OK**: `{ "loggedOut": true }`

### `GET /api/auth/me`
Returns authenticated user + profile + skin preferences, or `{ "user": null }`.

### `GET /api/auth/session-status`
Returns lightweight session state (`authenticated`, `role`).

### `POST /api/auth/forgot-password`
Generates a single-use expiring password reset token.
- **Body**: `{ "email": string }`
- **200 OK**: `{ "ok": true, "message": "...", "resetTokenPreview"?: string }` (preview only included when `ALLOW_PASSWORD_RESET_PREVIEW=true` or non-production).

### `POST /api/auth/reset-password`
Resets password using valid token and revokes active sessions.
- **Body**: `{ "token": string, "password": string, "confirmPassword": string }`
- **200 OK**: `{ "ok": true }`

---

## 3. User Profile, Skin Preferences & Quiz

All endpoints require authentication (`401 Unauthorized` otherwise).

- `GET /api/profile`: Fetch user account & profile (`name`, `email`, `phone`, `city`, `country`, `bio`, `avatarInitials`, `role`).
- `PUT /api/profile`: Update `name`, `phone`, `city`, `country`, `bio`.
- `GET /api/skin-preferences`: Fetch `skinType`, `concerns`, `ingredientPrefs`, `avoidIngredients`, `quizCompleted`, `quizResultTitle`, `quizSummary`, `lastQuizAt`.
- `PUT /api/skin-preferences`: Update skin profile preferences directly.
- `POST /api/quiz/submit`: Persist Skin Type Finder submission (`skinType`, `concerns`, `ingredientPrefs`, `avoidIngredients`, `quizResultTitle`, `quizSummary`, `quizAnswers`) and return updated profile.

---

## 4. Catalog, Recommendations & Ingredients

### Public Catalog Endpoints
- `GET /api/categories`: Lists normalized skincare & beauty categories (`id`, `slug`, `name`, `description`, `displayOrder`, `productCount`).
- `GET /api/brands`: Lists brands with heritage summaries & counts.
- `GET /api/brands/:id`: Single brand storefront details + products.
- `GET /api/products`: Supports query filters:
  - `q` (search), `category`, `brand`, `concern`, `skinType`, `ingredient`, `collection`, `minPrice`, `maxPrice`, `minRating`, `inStock`, `sort` (`recommended`, `price-asc`, `price-desc`, `rating`, `popular`), `page`, `limit`.
- `GET /api/products/:id`: Single product details including `stockCount`, `inStock`, `rating`, `reviewCount`, linked ingredients, and approved/visible reviews.
- `GET /api/recommendations`: Dynamic database recommendations scored by `skinType`, `concerns`, `ingredientPrefs`, excluding `avoidIngredients` and already-owned products (`limit`). Automatically merges signed-in user preferences when omitted.
- `GET /api/ingredients`: Lists skincare actives catalog + seeded compatibility pairs.
- `POST /api/ingredients/compare`: Compares `{ "ingredientIds": string[] }` (or `{ "ids": string[] }`) against DB compatibility rules and returns cautions, synergies, precautions, and safe layering guidance.

---

## 5. Routines & Daily Tracking

All endpoints require authentication (`401`). Routines belong strictly to the authenticated user.

- `GET /api/routines`: Returns `{ am: [...], pm: [...], tracking: [...] }` for the signed-in user.
- `PUT /api/routines/:period` (`am` | `pm`): Replaces full step order for that period (`{ items: [{ productId, notes? }] }`).
- `POST /api/routines/:period/items`: Appends `{ productId, notes? }` in correct layering order (`stepOrder`).
- `DELETE /api/routines/:period/items/:itemId`: Removes an item and re-indexes remaining steps.
- `GET /api/routine-tracking`: Fetches daily checklist logs (optionally filtered by `date`, `days`).
- `PUT /api/routine-tracking`: Upserts daily AM/PM completion (`{ date, amCompleted, pmCompleted, completedProductIds, notes }`).

---

## 6. Newsletter, Cart, Wishlist, Reviews & Orders

### Newsletter & Reviews
- `POST /api/newsletter`: Subscribe email (`{ email, source? }`).
- `GET /api/products/:id/reviews`: Lists approved reviews for a product.
- `POST /api/products/:id/reviews` (**Auth Required**): Submits review (`{ rating, title, comment, skinType? }`); blocks duplicate review per user+product (`409`) and recalculates product `rating` and `review_count` atomically.

### Cart (`/api/cart`) & Wishlist (`/api/wishlist`)
Guest users receive a signed anonymous cart token (`cart_sid`) when managing cart/wishlist, merged cleanly on login/registration.
- `GET /api/cart`
- `POST /api/cart/items`: Validates product existence & available stock (`{ productId, quantity }`).
- `PATCH /api/cart/items`: Updates quantity (`0` removes item) against real stock.
- `DELETE /api/cart/items`: Clears or removes line item (`?productId=...`).
- `POST /api/cart/promo`: Applies/removes promo code (`GLOW10`, `GLOW20`, `FREESHIP`, `WELCOME15`).
- `GET /api/wishlist`
- `POST /api/wishlist/:productId`
- `DELETE /api/wishlist/:productId`

### Orders (`/api/orders`, Auth Required)
- `GET /api/orders`: Lists customer's historical orders & line items.
- `GET /api/orders/:orderRef`: Fetch single order (owner or admin only).
- `POST /api/orders`: Atomic checkout transaction:
  - Validates shipping address (`fullName`, `email`, `phone`, `addressLine`, `city`, `postalCode`, `country`), `paymentMethod` (`cod` = Cash on Delivery, `test_card` = Test Payment Card Simulation), and live product stock inside a SQLite transaction.
  - Deducts stock, logs `inventory_logs`, creates `orders` + `order_items`, clears cart, and returns `{ order }`.

---

## 7. Admin Dashboard Endpoints (`/api/admin`)

Every `/api/admin/*` route enforces `requireAdmin` (`401` unauthenticated, `403` non-admin customer).

- `GET /api/admin/overview`: Totals (products, stock, orders, revenue, users, pending reviews), low-stock alerts, recent orders.
- `POST /api/admin/uploads`: Base64 image upload (`png`, `jpg`, `jpeg`, `webp`) saved under Z`assets/uploads/` with public URL return.
- `GET /api/admin/products` / `POST /api/admin/products` / `PUT /api/admin/products/:id` / `DELETE /api/admin/products/:id`
- `GET /api/admin/inventory` / `PATCH /api/admin/inventory/:productId`: Stock updates + `lowStockThreshold` + audit reason logged to `inventory_logs`.
- `GET /api/admin/categories` / `POST /api/admin/categories` / `PUT /api/admin/categories/:id` / `DELETE /api/admin/categories/:id`
- `GET /api/admin/brands` / `POST /api/admin/brands` / `PUT /api/admin/brands/:id`
- `GET /api/admin/orders` / `PATCH /api/admin/orders/:orderRef/status`: Update status (`confirmed`, `processing`, `shipped`, `delivered`, `cancelled`).
- `GET /api/admin/users` / `GET /api/admin/users/:id` / `PATCH /api/admin/users/:id`: View customer orders/skin profiles & toggle account active state.
- `GET /api/admin/reviews` / `PATCH /api/admin/reviews/:id/status` / `DELETE /api/admin/reviews/:id`: Moderate reviews & recalculate product ratings.
