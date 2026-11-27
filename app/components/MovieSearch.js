"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function MovieSearch({ initialMovies }) {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState([]);

  // Load saved favorites
  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("cine-stream-favorites") || "[]"
    );
    setFavorites(saved);
  }, []);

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
  function toggleFavorite(movie) {
    const exists = favorites.some((item) => item.id === movie.id);

    const updated = exists
      ? favorites.filter((item) => item.id !== movie.id)
      : [...favorites, movie];

    setFavorites(updated);
    localStorage.setItem(
      "cine-stream-favorites",
      JSON.stringify(updated)
    );
  }

  const movies = query.trim() ? searchResults : initialMovies;

  return (
    <section>
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search movies"
      />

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
