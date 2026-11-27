# Cine-Stream

**Cine-Stream** is a movie discovery web application built with Next.js 15 and the TMDB API. It allows users to explore popular movies, search for movies, view detailed movie information, and manage their favorite movies.

## Features

- **Popular Movies:** Browse popular movies fetched directly from the TMDB API.
- **Movie Search:** Search for movies by title.
- **Movie Details:** View movie posters, release dates, ratings, and descriptions.
- **Favorites:** Add or remove movies from your personal favorites list.
- **Dynamic Routing:** Access individual movie pages using dynamic routes.
- **SEO Metadata:** Dynamic page titles and descriptions for movie detail pages.
- **Responsive UI:** Clean and user-friendly movie browsing interface.

## Tech Stack

- Next.js 15 (App Router)
- React
- JavaScript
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
│   │   ├── MovieSearch.js
│   │   └── Navbar.js
│   ├── favorites/
│   │   └── page.js
│   ├── movie/
│   │   └── [id]/
│   │       └── page.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── lib/
│   └── tmdb.js
├── public/
├── Prompts.md
├── next.config.mjs
├── package.json
└── README.md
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
| `/` | Homepage with popular movies and search |
| `/favorites` | User's favorite movies |
| `/movie/[id]` | Dynamic movie details page |
| `/api/search` | Movie search API endpoint |

## API Integration

Cine-Stream uses the [TMDB API](https://developer.themoviedb.org/docs) to retrieve popular movies, search results, and movie details.

Movie data is fetched on the server where appropriate, while interactive features are handled using Client Components.

## Project Information

**Project:** Cine-Stream  
**Framework:** Next.js 15  
**Architecture:** App Router  
**Data Source:** TMDB API

---

