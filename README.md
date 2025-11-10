## E‑Commerce Demo (React + Express + MongoDB)

A minimal e‑commerce web app to browse products, view details, and manage a shopping cart.

### Tech Stack
- Frontend: React (Vite), React Router
- Backend: Node.js, Express
- Database: MongoDB (Atlas recommended)

### Monorepo Layout
```
backend/   # Express API + MongoDB (Mongoose)
frontend/  # React SPA (Vite) + Router + Context
docs/      # Architecture and prompts
```

### Prerequisites
- Node.js 18+ and npm
- MongoDB connection string (Atlas or local)

### 1) Backend Setup
1. Create `backend/.env` with:
   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/ecommerce?retryWrites=true&w=majority
   PORT=5000
   ```
2. Install and run:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. (Optional) Seed demo data:
   - Script: `npm run seed`
   - Or endpoint: `POST http://localhost:5000/api/dev/seed`

### 2) Frontend Setup
1. Create `frontend/.env` with:
   ```
   VITE_API_URL=http://localhost:5000
   ```
2. Install and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. Open the URL shown by Vite (default `http://localhost:5173`).

### API Summary
- `GET /api/products` – list (query: `q`, `category`)
- `GET /api/products/:id` – details
- `POST /api/products` – create (demo)
- `GET /api/cart` – current cart
- `POST /api/cart/add` – add item
- `POST /api/cart/update` – update qty (0 to remove)
- `POST /api/cart/clear` – clear cart

Cart identity is tracked via an anonymous `x-client-token` header; the frontend sets it automatically and stores a token in `localStorage`. For production, replace with real authentication and persistent storage.

### Documentation
- See `docs/ARCHITECTURE.md` for design decisions and topology.
- See `docs/PROMPTS.md` for the prompts that generated this project.

### Notes
- This is a teaching/demo app: input validation and security are intentionally minimal. Do not use as-is in production.


