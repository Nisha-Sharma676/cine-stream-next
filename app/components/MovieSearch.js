"use client";
import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import Link from "next/link";
import {
  addFavorite,
  removeFavorite,
} from "../../lib/features/favorites/favoritesSlice";
import {
  setSelectedGenre,
  setMinRating,
  resetFilters,
} from "../../lib/features/filters/filtersSlice";
import { useEffect, useState, useMemo, useCallback } from "react";

export default function MovieSearch({ initialMovies }) {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.favorites);
  const selectedGenre = useSelector(
    (state) => state.filters.selectedGenre
  );

  const minRating = useSelector(
    (state) => state.filters.minRating
  );

  // Search movies
  useEffect(() => {
    if (!query.trim()) {
      setSearchResults([]);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api/search?query=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) throw new Error("Search failed");

        const data = await response.json();
        setSearchResults(data.results || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to search movies. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  // Add or remove favorites
  const toggleFavorite = useCallback((movie) => {
    const exists = favorites.some(
      (item) => item.id === movie.id
    );

    if (exists) {
      dispatch(removeFavorite(movie.id));
    } else {
      dispatch(addFavorite(movie));
    }
  }, [favorites, dispatch]);
    

  const baseMovies = query.trim() ? searchResults : initialMovies;

  const movies = useMemo(() => {
    return baseMovies.filter((movie) => {
      const matchesGenre =
        selectedGenre === "all" ||
        movie.genre_ids?.includes(Number(selectedGenre));

      const matchesRating = movie.vote_average >= minRating;

      return matchesGenre && matchesRating;
    });
  }, [baseMovies, selectedGenre, minRating]);

  return (
    <section>
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search movies"
      />

    <select
      value={selectedGenre}
      onChange={(e) => dispatch(setSelectedGenre(e.target.value))}
    >
      <option value="all">All Genres</option>
      <option value="28">Action</option>
      <option value="12">Adventure</option>
      <option value="16">Animation</option>
      <option value="35">Comedy</option>
      <option value="80">Crime</option>
      <option value="18">Drama</option>
      <option value="27">Horror</option>
      <option value="10749">Romance</option>
      <option value="878">Science Fiction</option>
      <option value="53">Thriller</option>
    </select>

    
    <select
      value={minRating}
      onChange={(e) => dispatch(setMinRating(Number(e.target.value)))}
    >
      <option value={0}>All Ratings</option>
      <option value={5}>5+ Rating</option>
      <option value={6}>6+ Rating</option>
      <option value={7}>7+ Rating</option>
      <option value={8}>8+ Rating</option>
    </select>

    <button onClick={() => dispatch(resetFilters())}>
      Reset Filters
    </button>
      {loading && <p>Searching movies...</p>}
      {error && <p>{error}</p>}

      {!loading && query.trim() && movies.length === 0 && !error && (
        <p>No movies found.</p>
      )}

      <div className="movie-grid">
        {movies.map((movie) => {
          const isFavorite = favorites.some(
            (item) => item.id === movie.id
          );

          return (
            <div className="movie-card" key={movie.id}>
              <Link href={`/movie/${movie.id}`}>
                {movie.poster_path && (
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    width={500}
                    height={750}
                  />
                )}
                <h3>{movie.title}</h3>
              </Link>

              <p>{movie.release_date?.slice(0, 4) || "Year N/A"}</p>
              <span>⭐ {movie.vote_average?.toFixed(1) || "N/A"}</span>

              <button onClick={() => toggleFavorite(movie)}>
                {isFavorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
