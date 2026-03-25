# MyApp

A React Native shopping app built with Expo, TypeScript, and Expo Router. Displays a product catalogue from [Fake Store API](https://fakestoreapi.com) with search, sort, and filter functionality.

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React Native 0.83 + Expo SDK 55 |
| Language | TypeScript 5.9 (strict mode) |
| Routing | Expo Router 55 (file-based) |
| HTTP | Axios |
| List | FlashList (@shopify/flash-list) |
| Navigation UI | react-native-safe-area-context |

---

## Features

- **List screen** — vertical product list with lazy-loaded images and skeleton loading state, pull to refresh
- **Detail screen** — full product info with hero image, stats strip, and details table
- **Search** — real-time search with 400ms debounce
- **Sort** — Price low→high, Price high→low, Name A→Z, Name Z→A
- **Filter** — filter by category (fetched from API)
- **Combined** — search, sort, and filter all work together
- **Persistent state** — filter/sort state is preserved when navigating back from detail
- **Error handling** — connection error screen with retry button

---

## Project Structure

```
MyApp/
├── app/                        # Expo Router — file-based routes
│   ├── _layout.tsx             # Root layout (SafeAreaProvider + ProductsProvider + Stack)
│   ├── index.tsx               # Route "/"  → List screen
│   └── detail/
│       └── [id].tsx            # Route "/detail/:id" → Detail screen
│
├── src/
│   ├── api/
│   │   └── service.ts          # Axios calls (fetchProducts, fetchCategories)
│   ├── components/
│   │   ├── ProductCard.tsx     # Horizontal row card with lazy-load fade-in image
│   │   ├── UserCard.tsx        # Card component for reqres.in Users API
│   │   ├── SearchBar.tsx       # Controlled search input with clear button
│   │   └── FilterSortModal.tsx # Bottom sheet: sort radio + category chips
│   ├── context/
│   │   └── ProductsContext.tsx # Fetches & shares products/categories globally
│   ├── hooks/
│   │   ├── useDebounce.ts      # Generic debounce hook
│   │   └── useFilterSort.ts    # Memoised filter + sort logic
│   └── types/
│       └── index.ts            # Product, Rating, SortOption, FilterState
│
├── app.json
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Yarn
- Expo Go (for physical device) or Android/iOS Simulator

### Install

```bash
yarn install
```

### Run

```bash
# Start dev server
yarn start

# Android
yarn android

# iOS
yarn ios
```

---

## API

Data is fetched from [Fake Store API](https://fakestoreapi.com):

| Endpoint | Usage |
|---|---|
| `GET /products` | Populates the product list |
| `GET /products/categories` | Populates category filter chips |

---

## Routing

Expo Router maps filenames to URL paths:

| File | Route | Screen |
|---|---|---|
| `app/index.tsx` | `/` | Product list |
| `app/detail/[id].tsx` | `/detail/3` | Product detail |

Navigation from list to detail:
```ts
router.push(`/detail/${product.id}`)
```

Reading the param in the detail screen:
```ts
const { id } = useLocalSearchParams<{ id: string }>();
const product = products.find(p => p.id === Number(id));
```
