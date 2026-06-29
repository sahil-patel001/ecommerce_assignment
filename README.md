# MERN Shopping Cart Assignment

Shopping cart feature implementation for the MERN practical assignment. The app includes a product listing page, product detail page with a multi-image gallery, and a cart drawer with quantity controls, remove action, totals, loading states, error states, and typed Redux flows.

## Tech Stack

- Frontend: React, TypeScript, Vite, Redux Toolkit, React Router
- Backend: Node.js, Express, TypeScript, Mongoose, Zod
- Database: MongoDB Atlas
- Tests: Vitest, React Testing Library

## Project Structure

```text
client/   React app, Redux state, reusable UI components, component tests
server/   Express API, Mongoose models, validation, routes, seed script
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure server environment:

```bash
cp server/.env.example server/.env
```

Set `MONGODB_URI` to your MongoDB Atlas connection string.

3. Configure client environment:

```bash
cp client/.env.example client/.env
```

4. Seed demo products:

```bash
npm --workspace server run seed
```

5. Start the API:

```bash
npm run dev:server
```

6. Start the React app in a second terminal:

```bash
npm run dev:client
```

Open `http://localhost:5173`.

## Scripts

```bash
npm run test
npm run typecheck
npm run build
npm run dev:server
npm run dev:client
```

## API

- `GET /api/products` returns active products for the listing page.
- `GET /api/products/:slug` returns one product with full description and all images for PDP.
- `GET /api/cart` returns the anonymous cart.
- `POST /api/cart/items` adds a product to cart.
- `PATCH /api/cart/items/:productId` updates item quantity.
- `DELETE /api/cart/items/:productId` removes an item.

Cart APIs require an `X-Cart-Id` header. The frontend creates and stores this anonymous cart id in `localStorage`.

## Schema Design

### Product

- `name`: required string
- `slug`: required unique indexed string
- `description`: required string for PDP
- `price`: required number, min `0`
- `images`: required string array, minimum one image
- `stock`: required number, min `0`
- `category`: optional string
- `isActive`: boolean, default `true`
- timestamps enabled

The product listing uses `images[0]`; PDP renders the full `images` gallery.

### Cart

- `cartId`: required unique indexed string
- `items`: array of `{ productId, quantity }`
- `productId`: MongoDB ObjectId ref to `Product`
- `quantity`: positive integer
- timestamps enabled

Cart responses populate product data needed by the drawer: name, slug, price, images, stock, and category.

## Quality Notes

- Redux Toolkit slices separate product list, product details, and cart workflows.
- Cart count and totals are derived through memoized selectors or local component derivation.
- Repeated UI pieces such as product cards, cart rows, gallery thumbnails, price formatting, loading, and error states are reusable.
- `React.memo` and `useCallback` are used where stable handlers are passed to memoized repeated children.
- Zod validates API request bodies and route params.
- Express has centralized async and error handling.
- Product image failures fall back to a local placeholder.

## Tests

Implemented tests cover:

- Product schema rejects empty image arrays.
- Cart validation rejects invalid quantities.
- PDP image gallery switches selected image.
- Cart drawer total, quantity controls, and remove callback behavior.

Run all tests:

```bash
npm run test
```

## Assumptions

- Authentication is out of scope; cart identity is anonymous through `X-Cart-Id`.
- MongoDB Atlas is used for review convenience.
- Placeholder image URLs are acceptable per the assignment.
- Prices are displayed in INR for demo consistency.
