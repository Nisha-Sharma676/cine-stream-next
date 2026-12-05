"use client";

import { useDispatch, useSelector } from "react-redux";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { removeFavorite } from "../../lib/features/favorites/favoritesSlice";

export default function FavoritesPage() {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites.favorites
  );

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

                  <p>
                    {movie.release_date?.slice(0, 4) || "Year N/A"}
                  </p>
                </Link>

                <button
                  onClick={() => dispatch(removeFavorite(movie.id))}
                >
                  ❤️ Remove Favorite
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
