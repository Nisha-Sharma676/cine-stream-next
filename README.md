# Cine-Stream

**Cine-Stream** is a movie discovery web application built using Next.js 15, React, Redux Toolkit, and the TMDB API. It allows users to explore popular movies, search for movies, view detailed movie information, manage favorite movies, apply filters, and switch between Dark Mode and Light Mode.

## Features

- **Popular Movies:** Browse popular movies fetched from the TMDB API.
- **Movie Search:** Search for movies by title.
- **Movie Details:** View movie posters, release dates, ratings, and descriptions.
- **Favorites:** Add or remove movies from your personal favorites list.
- **Dynamic Routing:** Access individual movie pages using dynamic routes.
- **SEO Metadata:** Dynamic page titles and descriptions for movie detail pages.
- **Movie Filters:** Filter movies by genre and minimum rating.
- **Reset Filters:** Reset all movie filters to their default values.
- **Theme Management:** Switch between Dark Mode and Light Mode.
- **Responsive UI:** Clean and user-friendly movie browsing interface.
- **Component Testing:** Test React components using Jest and React Testing Library.
- **API Mocking:** Test API requests without depending on an active internet connection.

## Tech Stack

- Next.js 15 (App Router)
- React 19
- JavaScript
- Redux Toolkit
- React Redux
- CSS
- TMDB API
- Next.js Server and Client Components

## Project Structure

```text
cine-stream-next/
├── app/
│   ├── api/
│   │   └── search/
│   │       └── route.js
│   ├── components/
│   │   ├── __tests__/
│   │   │   ├── MovieSearch.test.js
│   │   │   └── Navbar.test.js
│   │   ├── MovieSearch.js
│   │   └── Navbar.js
│   ├── __tests__/
│   │   └── Home.test.js
│   ├── favorites/
│   │   └── page.js
│   ├── movie/
│   │   └── [id]/
│   │       └── page.js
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
├── .storybook/
│   ├── main.mjs
│   └── preview.jsx
├── stories/
│   ├── Button.jsx
│   ├── Button.stories.js
│   ├── Input.jsx
│   ├── Input.stories.js
│   ├── MovieCard.jsx
│   ├── MovieCard.stories.js
│   └── *.css
├── public/
├── jest.config.js
├── jest.setup.js
├── Prompts.md
├── README.md
├──vitest.config.ts
├──vitest.shims.d.ts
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

Open http://localhost:3000 in your browser.

## Redux Toolkit Implementation

Redux Toolkit is used to manage global application state.

The application uses three Redux slices:

- **Favorites Slice:** Manages adding, removing, and clearing favorite movies.
- **Filters Slice:** Manages selected genres, minimum ratings, and resetting filters.
- **Theme Slice:** Manages Dark Mode and Light Mode.

React Redux hooks are used in Client Components:

- `useSelector()` to access Redux state.
- `useDispatch()` to dispatch Redux actions.

Favorite movies are persisted using localStorage.

## Testing

Cine-Stream uses Jest and React Testing Library to test React components and application functionality.

### Testing Features

- Component rendering tests.
- Navbar navigation tests.
- Dark/Light Mode interaction tests.
- Movie search input tests.
- Add to Favorites interaction tests.
- Genre filtering tests.
- API success and error handling tests.
- Homepage rendering tests.

### Run Tests

Run all test suites:

```bash
npm test -- --runInBand
```

### Generate Coverage Report

```bash
npm test -- --coverage --runInBand
```

### Test Coverage Results

The following results were achieved across the two audited UI components:

| Metric | Coverage |
|---|---:|
| Statements | 92.75% |
| Branches | 78.78% |
| Functions | 85.71% |
| Lines | 93.84% |

All four metrics exceed the required 70% coverage threshold.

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

## Storybook Component Development

Cine-Stream uses Storybook to develop, document, and test reusable UI components independently from the main Next.js application.

### Storybook Components

Three reusable UI components have been created:

1. **Button**
   - Primary, Secondary, and Disabled states.
   - Configurable label, size, and background color.
   - Interactive properties using Storybook Controls.

2. **Input Field**
   - Configurable label and placeholder.
   - Text, Email, and Password input types.
   - Default, Disabled, and Error states.

3. **MovieCard**
   - Displays movie title, release year, rating, and genre.
   - Supports configurable movie descriptions and poster URLs.
   - Includes Default, Popular Movie, and Custom Movie stories.

### Storybook Features

- Interactive Args and Controls.
- Light and Dark theme preview.
- Component documentation using Autodocs.
- Accessibility addon.
- Independent component development without running the Next.js application.

### Run Storybook Locally

Start the Storybook development server:

```bash
npm run storybook
```

Open http://localhost:6006/ in your browser.

### Build Storybook

Generate a static Storybook build:

```bash
npm run build-storybook
```

The generated static files are available in the `storybook-static` directory.

### Live Storybook

**Storybook URL:** https://cine-stream-next-89sd-13i6hwadb-vision-demo1.vercel.app/

## Live Demo

**Live Application:** https://cine-stream-next-psi.vercel.app/

## GitHub Repository

**GitHub:** https://github.com/Nisha-Sharma676/cine-stream-next

## Project Information

**Project:** Cine-Stream  
**Framework:** Next.js 15  
**Architecture:** App Router  
**Data Source:** TMDB API

---

