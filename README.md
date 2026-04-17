# TindiBeka

Food delivery–style web app: browse restaurants, filter by cuisine and dietary preferences, view menus, and use a **smart search** (natural-language “what should I eat?”) backed by **Google Gemini** when configured. Built with **React 19**, **Vite 8**, **React Router 7**, **TanStack Query**, and **Tailwind CSS 4**.

## Features

- **Restaurant listing** with infinite scroll and client-side filtering (search, cuisine, veg-only, optional price hints).
- **Restaurant detail** pages with menu items and cart-friendly flows.
- **Unified header search**: type keywords to filter the list as you type; press **Go** (or Enter) to run **filter parsing** or **AI dish suggestions** depending on the query.
- **Resilient images** via a shared safe-image helper with fallbacks when remote URLs fail.
- **React Query** for data fetching; devtools available in development.

## Requirements

- **Node.js** 20+ recommended (aligns with current Vite / toolchain expectations).
- **npm** (or compatible package manager).

## Getting started

```bash
git clone <your-repo-url>
cd TindiBeka
npm install
```

Create a **`.env`** file in the project root (do not commit real keys). See [Environment variables](#environment-variables) below.

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Environment variables

| Variable | When to use | Notes |
|----------|-------------|--------|
| `GEMINI_API_KEY` or `GOOGLE_API_KEY` | **Local dev** with default API path | Vite reads these from `.env` and configures the **dev proxy** so the browser never sees the key. Also accepts `VITE_GEMINI_API_KEY` for the same proxy setup. |
| `VITE_GEMINI_API_URL` | **Production** or custom backend | Full base URL for `generateContent` (your server should attach the key). Use when static hosting cannot run the Vite proxy. |
| `VITE_GEMINI_API_KEY` | Alternative client/server setups | If set and the request URL is **not** `/api/gemini`, the client sends `x-goog-api-key`. Prefer a backend in production. |
| `VITE_GEMINI_MODEL` | Optional | Overrides default model (`gemini-2.5-flash-lite` in code). |

**Security:** Never commit `.env` or API keys. Add `.env` to `.gitignore` if it is not already ignored.

**Production:** The Vite `/api/gemini` proxy exists only during `npm run dev`. For a static build (`npm run build`), point `VITE_GEMINI_API_URL` at your own endpoint that proxies Gemini, or serve the app behind a reverse proxy that injects the key.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR. |
| `npm run build` | Production build to `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint on the project. |

## Project layout (high level)

```
src/
  App.jsx                 # Routes
  main.jsx                # Entry + providers
  components/             # UI (layout, restaurant, smart search, etc.)
  context/                # Cart and related context
  data/                   # Sample menus, cuisines, generated restaurant data
  hooks/                  # React hooks (search session, queries, cart, scroll)
  pages/                  # Home, restaurant details
  services/               # API + Gemini client helpers
  utils/                  # Filters, intent detection, AI menu mapping, images
public/                   # Static assets (logos, favicon, etc.)
```

## Tech stack

- React 19, React DOM 19  
- Vite 8, `@vitejs/plugin-react`  
- React Router 7  
- TanStack React Query 5  
- Tailwind CSS 4 (`@tailwindcss/vite`)  
- Axios (where HTTP helpers use it)

## License

This repository is marked **private** in `package.json`. Add a `LICENSE` file and update this section if you open-source the project.
