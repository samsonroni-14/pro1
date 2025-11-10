## E‑Commerce Demo – Architecture

### Overview
This project is a minimal, production‑inspired e‑commerce web app that lets users:
- Browse products
- View product details
- Manage a shopping cart (client‑scoped, in-memory demo)

### Tech Stack
- Frontend: React + Vite, React Router
- Backend: Node.js + Express
- Database: MongoDB (MongoDB Atlas recommended)

### Topology
```
React SPA (Vite)  <—HTTP—>  Express API  <—Mongoose—>  MongoDB
```

### Key Decisions
- Cart state is persisted per-client using an `x-client-token` header and an in‑memory map on the server. This keeps the backend lightweight for the exercise while demonstrating stateful operations. In production, prefer user auth + DB or Redis cart storage.
- Product catalog stored in MongoDB; includes seeding for demo data.

### Backend
- Entrypoint: `backend/src/server.js`
- Endpoints:
  - `GET /api/products` – list products with optional `q` and `category`
  - `GET /api/products/:id` – product details
  - `POST /api/products` – create product (for demo/admin use)
  - `GET /api/cart` – get current cart
  - `POST /api/cart/add` – add item to cart
  - `POST /api/cart/update` – update quantity or remove (qty=0)
  - `POST /api/cart/clear` – clear cart
  - `POST /api/dev/seed` – seed demo products
- Environment:
  - `MONGODB_URI` – Mongo connection string
  - `PORT` – API port (default 5000)

### Frontend
- Routes:
  - `/` – product listing with client-side search
  - `/product/:id` – product details with add-to-cart
  - `/cart` – cart view, update quantities, clear cart
- `CartContext` handles cart calls and derived totals.
- API base URL from `VITE_API_URL` (defaults to `http://localhost:5000`).

### Security & Limits (Demo)
- No auth; cart uses anonymous token header. Not suitable for production.
- Input validation is minimal. For production, add DTO validation and rate limits.
- In-memory cart resets on server restart; switch to DB/Redis for persistence.

### Local Development
1) Backend
   - Set `MONGODB_URI` in a `.env` (see README).
   - `npm install && npm run dev` in `backend`.
   - Seed products via `POST /api/dev/seed`.
2) Frontend
   - In `frontend`, set `VITE_API_URL=http://localhost:5000` in `.env`.
   - `npm install && npm run dev`.

### Future Enhancements
- Authenticated users and persistent carts
- Orders/checkout flow
- Image hosting and categories/filters
- Server-side validation and error normalization


