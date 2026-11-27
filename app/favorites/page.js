"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const savedFavorites = JSON.parse(
      localStorage.getItem("cine-stream-favorites") || "[]"
    );

    setFavorites(savedFavorites);
  }, []);

  return (
     <>
    <Navbar />

    <main className="container">
      <h1>My Favorite Movies ❤️</h1>

      {favorites.length === 0 ? (
        <p>No favorite movies added yet.</p>
      ) : (
        <div className="movie-grid">
          {favorites.map((movie) => (
            <Link
              href={`/movie/${movie.id}`}
              className="movie-card"
              key={movie.id}
            >
              {movie.poster_path && (
                <Image
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  width={500}
                  height={750}
                />
              )}

              <h3>{movie.title}</h3>
              <p>{movie.release_date?.slice(0, 4) || "Year N/A"}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
     </>
  );
}
