# 🎮 Pokemon Task

A modern, responsive Pokemon task built with React, TypeScript, and Tailwind CSS. Browse Pokemon with traditional pagination or infinite scroll, and view detailed stats for each Pokemon.

---

## 🚀 Features

- **Two Browsing Modes:**
  - Pagination View with page controls
  - Infinite Scroll with "Load More" button
- **Detailed Pokemon Pages:** Stats, abilities, types, height, weight, and more
- **Responsive Design:** Works on desktop, tablet, and mobile
- **Loading & Error States:** Graceful UX with skeletons and error boundaries
- **TypeScript:** Full type safety
- **Clean Architecture:** Modular, maintainable codebase

---

## 🛠️ Tech Stack

- **React 19** + **TypeScript**
- **Vite** (fast dev/build)
- **Tailwind CSS v4**
- **React Router**
- **PokéAPI** for data

---

## 📦 Project Structure

```text
src/
├── components/     # Reusable UI components
├── pages/          # Route-specific page components
├── hooks/          # Custom React hooks for data fetching
├── services/       # API service layer
├── types/          # TypeScript type definitions
└── App.tsx         # Main application with routing
```

---

## 🎯 Key Components

- **PokemonCard**: Card for displaying Pokemon
- **PaginationControls**: Page navigation
- **Skeleton**: Shimmer loading states
- **Layout**: Responsive header & navigation

---

## 📡 API Integration

- Uses [PokéAPI](https://pokeapi.co/)
- Error handling & retry logic
- TypeScript interfaces
- Optimized image loading with fallbacks

---

## 🎨 Design Features

- **Responsive Grid:** 2 columns (mobile) → 3 (tablet) → 4 (desktop)
- **Type-based Colors:** Pokemon detail pages use primary type color
- **Smooth Animations:** Hover & loading transitions
- **Accessibility:** ARIA labels, keyboard navigation

---

## 📱 Usage

1. **Home Page:** Choose Pagination or Infinite Scroll
2. **Pagination View:** Navigate with page controls
3. **Infinite Scroll:** Load more Pokemon
4. **Details:** Click a card for full Pokemon info

---

## 🏗️ Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

```bash
git clone <repository-url>
cd pokemon-browser
npm install
npm run dev
```

Open [http://localhost:5174](http://localhost:5174) in your browser.

### Build for Production

```bash
npm run build
```

### Linting

```bash
npm run lint
```

---

## 🚀 Deployment

- **Vercel** (recommended, includes `vercel.json`)
- **Netlify**
- **Cloudflare Pages**

Connect your repo to your platform for automatic deployments.

---

## 📄 License

MIT License – free to use and modify.
