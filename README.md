# ✦ PRISM — Smart Product Explorer

A modern, responsive product explorer built with **React + Vite**, featuring real-time data refresh, dark mode, advanced filtering, and cart management.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

## 📦 Build & Deploy

```bash
npm run build    # outputs to /dist
npm run preview  # preview production build locally
```

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

## ✨ Features

| Feature | Details |
|---|---|
| 🔍 Search | Debounced (350ms) search by product title |
| 🏷 Category Filter | Chip-based category filtering |
| ↕ Sorting | Price asc/desc, rating, popularity, name A–Z |
| 🌙 Dark Mode | Toggle with `localStorage` persistence |
| 🔄 Auto Refresh | Fetches fresh data every 45 seconds via `setInterval` |
| 🛒 Cart | Add/remove/qty with Context API + localStorage |
| 📄 Routing | React Router v6 with lazy-loaded pages |
| 💀 Skeletons | Loading skeleton UI for all async states |
| ⚡ Performance | `React.memo`, `useMemo`, `lazy`, debounce |
| 📱 Responsive | Mobile-first, works on all screen sizes |

## 🗂 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky nav with dark mode toggle
│   ├── ProductCard.jsx     # Memoized product card
│   ├── FilterSort.jsx      # Search + category + sort controls
│   ├── SkeletonGrid.jsx    # Loading skeleton
│   ├── StarRating.jsx      # Star display component
│   └── RefreshIndicator.jsx # Live refresh status
├── context/
│   ├── CartContext.jsx     # useReducer cart + localStorage
│   └── ThemeContext.jsx    # Dark/light theme + localStorage
├── hooks/
│   ├── useProducts.js      # Fetch + auto-refresh + error handling
│   └── useDebounce.js      # Debounce hook
├── pages/
│   ├── Home.jsx            # Product listing
│   ├── ProductDetail.jsx   # Single product view
│   ├── Cart.jsx            # Cart with order summary
│   └── NotFound.jsx        # 404 page
├── utils/
│   └── helpers.js          # format, filter, sort utilities
├── App.jsx                 # Routing + Providers
├── main.jsx                # Entry point
└── index.css               # CSS variables theming system
```

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **React Router v6** — client-side routing
- **Context API + useReducer** — cart & theme state
- **Fetch API** — data fetching with `setInterval` refresh
- **CSS Variables** — theming (no Tailwind needed for full control)
- **Google Fonts** — Syne + DM Sans
- **Fake Store API** — `https://fakestoreapi.com`

## 🔑 Key Implementation Notes

- **Auto-refresh**: `setInterval` inside `useEffect` with proper `clearInterval` cleanup
- **Debounce**: Custom `useDebounce(value, 350)` hook prevents excessive filtering
- **Memoization**: `React.memo` on `ProductCard` + `FilterSort`; `useMemo` for filtered/sorted list
- **Lazy loading**: All pages loaded via `React.lazy` + `Suspense`
- **Theme persistence**: `localStorage.getItem('prism_theme')` initialized in state, synced via `useEffect`
- **Cart persistence**: Cart state initialized from `localStorage`, synced on every change
