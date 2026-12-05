# Cine-Stream

**Cine-Stream** is a movie discovery web application built using Next.js 15, React, Redux Toolkit, and the TMDB API. It allows users to explore popular movies, search for movies, view detailed movie information, manage favorite movies, apply filters, and switch between Dark Mode and Light Mode.

## Features

- **Popular Movies:** Browse popular movies fetched from the TMDB API.
- **Movie Search:** Search for movies by title.
- **Movie Details:** View movie posters, release dates, ratings, and descriptions.
- **Favorites Management:** Add or remove movies from the favorites list.
- **Persistent Favorites:** Favorite movies remain saved after refreshing the page using localStorage.
- **Genre Filters:** Filter movies according to their genres.
- **Rating Filters:** Filter movies based on minimum ratings.
- **Reset Filters:** Reset selected genre and rating filters.
- **Dark Mode and Light Mode:** Switch between light and dark themes.
- **Redux Toolkit:** Manage global application state using Redux Toolkit.
- **Redux DevTools:** Monitor Redux actions and application state.
- **Performance Optimization:** Use React's useMemo and useCallback hooks.
- **Dynamic Routing:** Access individual movie pages using dynamic routes.
- **SEO Metadata:** Dynamic page titles and descriptions for movie detail pages.
- **Responsive UI:** Clean and user-friendly movie browsing interface.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- JavaScript
- Redux Toolkit
- React Redux
- CSS
- TMDB API
- React Hooks (useState, useEffect, useMemo, useCallback)
- localStorage

## Project Structure

```text
cine-stream-next/
├── app/
│   ├── api/
│   │   └── search/
│   │       └── route.js
│   ├── components/
│   │   ├── MovieSearch.js
│   │   └── Navbar.js
│   ├── favorites/
│   │   └── page.js
│   ├── movie/
│   │   └── [id]/
│   │       └── page.js
│   ├── StoreProvider.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── lib/
│   ├── features/
│   │   ├── favorites/
│   │   │   └── favoritesSlice.js
│   │   ├── filters/
│   │   │   └── filtersSlice.js
│   │   └── theme/
│   │       └── themeSlice.js
│   ├── store.js
│   └── tmdb.js
├── public/
├── Prompts.md
├── README.md
├── next.config.mjs
├── package.json
└── package-lock.json
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Nisha-Sharma676/cine-stream-next.git
```

### 2. Navigate to the Project

```bash
cd cine-stream-next
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root and add your TMDB API Read Access Token:

```env
TMDB_API_KEY=your_tmdb_read_access_token
```

Replace the placeholder with your actual TMDB token.

**Important:** Never upload `.env.local` or expose your API token publicly.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Application Routes

| Route | Description |
|---|---|
| `/` | Homepage with popular movies, search, and filters |
| `/favorites` | Displays favorite movies |
| `/movie/[id]` | Dynamic movie details page |
| `/api/search` | Movie search API endpoint |

## Redux Toolkit State Management

Cine-Stream uses Redux Toolkit to manage global application state.

The application contains three Redux slices:

### 1. Favorites Slice

- Manages adding and removing favorite movies.
- Prevents duplicate favorite entries.
- Supports clearing and updating favorites.
- Saves favorite movies in localStorage.

### 2. Filters Slice

- Manages the selected movie genre.
- Manages the minimum movie rating.
- Provides a reset functionality for all filters.
- Updates the displayed movie list according to selected filters.

### 3. Theme Slice

- Manages the application's global theme.
- Supports Dark Mode and Light Mode.
- Uses Redux actions to switch between themes.

### Redux Store and Provider

The Redux Store combines all three slices:

- Favorites
- Filters
- Theme

The application is wrapped with React Redux Provider through `StoreProvider.js`, making the Redux state accessible across Client Components.

Redux DevTools is used to inspect dispatched actions and monitor application state changes.

## Performance Optimization

Cine-Stream uses React hooks to improve application performance:

- **useMemo:** Memoizes filtered movie results to avoid unnecessary recalculations.
- **useCallback:** Memoizes the favorite toggle function to maintain a stable function reference between renders.

## API Integration

Cine-Stream uses the [TMDB API](https://developer.themoviedb.org/docs) to retrieve popular movies, search results, and movie details.

Movie data is fetched on the server where appropriate, while interactive features are handled using Client Components.

## Testing and Build

Run ESLint to check the code:

```bash
npm run lint
```

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Live Demo

**Live Application:** https://cine-stream-next-psi.vercel.app/

## GitHub Repository

**GitHub:** https://github.com/Nisha-Sharma676/cine-stream-next

## Project Information

- **Project:** Cine-Stream
- **Framework:** Next.js 15
- **Architecture:** App Router
- **State Management:** Redux Toolkit
- **Data Source:** TMDB API
- **Deployment:** Vercel


