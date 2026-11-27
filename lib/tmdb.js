import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const BASE_URL = "https://api.themoviedb.org/3";

async function tmdbRequest(endpoint) {
  const token = process.env.TMDB_API_KEY;

  if (!token) {
    throw new Error("TMDB_API_KEY is missing");
  }

  const url = `${BASE_URL}${endpoint}`;

  // Windows: use curl.exe
  if (process.platform === "win32") {
    const { stdout } = await execFileAsync("curl.exe", [
      "-sS",
      "--fail",
      "--http1.1",
      "--retry", "3",
      "--retry-all-errors",
      "--retry-delay", "2",
      "--connect-timeout", "15",
      "--max-time", "30",
      "-H", `Authorization: Bearer ${token}`,
      "-H", "accept: application/json",
      url,
    ]);

    return JSON.parse(stdout);
  }

  // Vercel/Linux: use standard fetch
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`);
  }

  return response.json();
}

export async function getPopularMovies(page = 1) {
  return tmdbRequest(`/movie/popular?language=en-US&page=${page}`);
}

export async function searchMovies(query, page = 1) {
  return tmdbRequest(
    `/search/movie?query=${encodeURIComponent(query)}&page=${page}`
  );
}

export async function getMovieDetails(id) {
  return tmdbRequest(`/movie/${id}?language=en-US`);
}
