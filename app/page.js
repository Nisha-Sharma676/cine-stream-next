import { getPopularMovies } from "@/lib/tmdb";
import MovieSearch from "./components/MovieSearch";

export default async function Home() {
  const data = await getPopularMovies(1);
  const movies = data.results || [];

  return (
    <div className="app">
      <header className="navbar">
        <h1>CINE-STREAM</h1>
        <p>Discover Your Next Favourite Movie</p>
      </header>

      <main className="container">
        <h2>Popular Movies</h2>
        <MovieSearch initialMovies={movies} />
      </main>
    </div>
  );
}
