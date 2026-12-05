import { getPopularMovies } from "@/lib/tmdb";
import MovieSearch from "./components/MovieSearch";
import Navbar from "./components/Navbar";

export default async function Home() {
  const data = await getPopularMovies(1);
  const movies = data.results || [];

  return (
    <div className="app">
      <Navbar />

      <main className="container">
        <h2>Popular Movies</h2>
        <MovieSearch initialMovies={movies} />
      </main>
    </div>
  );
}
