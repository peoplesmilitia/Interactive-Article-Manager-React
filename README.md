# Interactive Article & Saved Topics Manager

A full-stack React application for discovering news articles and managing curated topic collections. Built with **React**, **Vite**, **TanStack Query**, and **Tailwind CSS / DaisyUI**, backed by a **Node.js / Express** API providing routes for saved topics and article feeds.

## Tech Stack
- **Frontend:** React, Vite, TanStack Query, Tailwind CSS, DaisyUI
- **Backend:** Node.js, Express
- **Testing & Tooling:** Vitest, Playwright, ESLint

## Key Features
- **Saved Topics CRUD:** Create, read, update, and delete topic collections, plus add and remove articles within topics end-to-end.
- **Server State Management (`useTopics`):** Uses **TanStack Query** for centralized caching, background synchronization, query invalidation, and shared state across components without manual prop drilling or boilerplate loading/error states.
- **Optimistic UI & Rollback:** Removing an article from a topic updates the cache immediately for instant feedback and automatically rolls back to the previous state if the server request fails.
- **Accessible, Responsive UI:** Styled with Tailwind CSS and DaisyUI utility classes for clean layout and component consistency.

## Technical Notes & Architecture Reflections
- **Data Flow with TanStack Query:** Replaced manual `fetch` calls and per-component loading/error state management with a centralized query cache, allowing any component to read and update synchronized server state directly.
- **Optimistic Updates:** Implemented on article removal to make user interactions feel instantaneous while preserving data consistency via automatic rollback on network or server errors.
- **SSR Trade-off:** Server-Side Rendering (SSR) could improve initial page load speed by sending pre-rendered HTML so articles appear immediately without a loading state, at the cost of added backend complexity and higher server compute overhead per request.

## Setup & Local Run

### 1. Start the Backend
```bash
cd backend
npm install
npm start
```
The backend runs at `http://localhost:3000/` and exposes routes for topics and article data (see `backend/README.md` for endpoint details).

### 2. Start the Frontend
From the repository root, run:
```bash
npm install
npm run dev
```
Open the local URL printed in the console (typically `http://localhost:5173`).
