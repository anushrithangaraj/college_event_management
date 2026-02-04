# KEC Event Management

A simple event management system for Kongu Engineering College (KEC) — backend (Express + MongoDB) and frontend (React).

## About the Project

College Event Management is a lightweight event management application designed for college use. Admins can create, edit, and manage events and view or export registrations; users can browse events by type and register. The project emphasizes straightforward CRUD flows, secure admin authentication with JWTs, and an easy developer workflow for local setup and seeding default admin accounts for testing.

### Key features
- Admin: create / edit / delete events, view registrations, export registration data as CSV.
- User: browse events, view details, and register using a dynamic registration form.
- Authentication: JWT-based admin authentication and middleware-protected admin routes.
- Tech stack: Node.js + Express backend, MongoDB for persistence, React frontend with Tailwind CSS.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16+
- MongoDB (Atlas or local)

### Setup
1. Clone the repo

   ```bash
   git clone <your-repo-url>
   cd kec-event-management
   ```

2. Backend

   ```bash
   cd backend
   npm install
   cp .env.example .env    # fill in MONGO_URI, JWT_SECRET, PORT
   npm run create-admins   # (optional) seeds default admin accounts if they don't exist
   npm run dev             # starts server with nodemon
   ```

3. Frontend

   ```bash
   cd frontend
   npm install
   cp ../.env.example .env # or create frontend/.env with REACT_APP_API_URL
   npm start
   ```

Open the frontend at http://localhost:3000 and the backend at the configured port (default 5000).

---

## 🔐 Environment
- Do NOT commit real secrets. Use `.env.example` as a template and fill `.env` locally.
- `backend/.env` should contain:
  - `MONGO_URI`
  - `JWT_SECRET`
  - `PORT` (optional)
- `frontend/.env` should contain:
  - `REACT_APP_API_URL` (e.g. `http://localhost:5000/api`)

---

## ⚙️ Useful Commands
- `npm run create-admins` (from `backend`) — create default admin accounts (see `backend/scripts/createDefaultAdmins.js`).
- `npm run dev` (from `backend`) — run backend in dev mode.
- `npm start` (from `frontend`) — run React dev server.

---

## ✅ What to ignore
This repo already contains a `.gitignore`. Ensure you do not commit:
- `.env` files or any secrets
- `node_modules/` folders
- `frontend/build/` and other build artifacts

---

## Contributing
- Fork, make changes, and open a PR. Keep secrets out of commits and follow standard commit hygiene.

---

## License
MIT

---

If you'd like, I can also add a short `CONTRIBUTING.md` with PR/branch rules. 🔧