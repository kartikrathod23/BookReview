
# BookLib — Frontend

This is the frontend for the BookLib application — a React + Vite app that calls the backend API to list books, view details, add/edit books, and manage reviews.

Tech stack
- React 19 + React Router
- Vite (dev server + build)
- Tailwind CSS
- Axios

This README explains how to run the frontend locally, the project structure, and common troubleshooting steps (Tailwind/Vite).

---

## Prerequisites
- Node.js 18+ and npm installed
- Backend server running (the frontend expects an API on `http://localhost:5000` by default)

Start the backend first (if needed):

```powershell
cd D:\projects\BookLib\backend
npm install
node server.js
```

---

## Install & run frontend

```powershell
cd D:\projects\BookLib\frontend
npm install
npm run dev
```

- Visit the local URL Vite prints (usually `http://localhost:5173`).
- To build for production: `npm run build` and preview: `npm run preview`.

---

## Project structure

```
frontend/
	public/                # static assets (logo, svgs, placeholders)
	src/
		components/          # NavBar, ProtectedRoute, etc.
		context/             # AuthContext
		pages/               # BookList, BookDetails, AddEditBook, Login, Signup
		services/            # api.js (axios instance)
		index.css            # global styles + Tailwind directives
		main.jsx             # app entry
	package.json
	index.html
```

---

## Tailwind / CSS notes

- Tailwind directives must be processed by the Vite plugin. If you see errors like "Cannot apply unknown utility class" or "Package path ./components is not exported", check `src/index.css` for `@apply` usage and prefer plain CSS for complex rules.
- If the editor shows Tailwind-related lint warnings but the dev server works, install Tailwind IntelliSense in your editor to reduce noise.

If you hit a Tailwind error, paste the terminal stack trace here and I will fix the offending CSS.

---

## How the frontend talks to the backend

Open `src/services/api.js` to see the base URL and endpoints. The app expects standard REST endpoints for books and reviews.

---

## Troubleshooting

- Ensure you run `npm run dev` from `D:\projects\BookLib\frontend`.
- If Vite chooses another port, open the printed URL.
- For Tailwind errors, share the terminal error output and offending `src/index.css` lines so I can correct them.

---

If you'd like, I can also:
- Add a `tailwind.config.cjs` and tune fonts/colors
- Polish mobile responsiveness and navbar behavior
- Produce a repo-level README covering frontend + backend together

Tell me which of those you'd like next and I will apply it.

---

## Backend (server) — setup & run

The backend for this project is a Node.js + Express API that uses MongoDB (mongoose) and exposes endpoints used by the frontend under `/api/*`.

### Prerequisites
- Node.js 18+ and npm
- A running MongoDB instance (local or cloud URI)

### Environment variables
Create a `.env` file in the `backend/` folder with at least the following values:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/booklib
JWT_SECRET=your_jwt_secret_here
```

Adjust `MONGO_URI` if you're using MongoDB Atlas or a different host.

### Install and run backend (development)

```powershell
cd D:\projects\BookLib\backend
npm install
npm run dev # if you have nodemon configured, or
node server.js
```

You should see `Server running on port 5000` in the console and `MongoDB connected` if the DB connection is successful.

### Routes overview
- `POST /api/auth/signup` — create a new user
- `POST /api/auth/login` — login and receive a JWT
- `GET /api/books` — list books
- `POST /api/books` — add a book (protected)
- `GET /api/books/:id` — book details
- `POST /api/reviews/:bookId` — add a review (protected)

Refer to the `backend/routes` folder for the full implementation details.

---

## Run both services locally

1. Start the backend (in one terminal):

```powershell
cd D:\projects\BookLib\backend
npm install
node server.js
```

2. Start the frontend (in another terminal):

```powershell
cd D:\projects\BookLib\frontend
npm install
npm run dev
```

Open the frontend URL printed by Vite (default `http://localhost:5173`). The frontend calls the API at `http://localhost:5000` by default; change `src/services/api.js` if you run the backend on a different port/host.

---

If you want I can also:
- Add a `docker-compose.yml` to run MongoDB + backend + frontend together
- Add a seed script to populate the DB with sample books/reviews
- Add tests for a few critical endpoints

Tell me which you'd like and I'll implement it.
