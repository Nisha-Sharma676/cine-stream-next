import Navbar from "../../components/Navbar";
import Image from "next/image";
import { getMovieDetails } from "@/lib/tmdb";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = await getMovieDetails(id);

  return {
    title: `${movie.title} | Cine-Stream`,
    description: movie.overview,
  };
}

export default async function MovieDetails({ params }) {
  const { id } = await params;
  const movie = await getMovieDetails(id);

  return (
    <>
    <Navbar />
    <main className="container">
      <h1>{movie.title}</h1>

      {movie.poster_path && (
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          width={300}
          height={450}
        />
      )}

      <p><strong>Release Date:</strong> {movie.release_date}</p>

      <p><strong>Rating:</strong> ⭐ {movie.vote_average.toFixed(1)}</p>

      <h2>Overview</h2>
      <p>{movie.overview || "No overview available."}</p>
    </main>
    </>
  );
}
