import { screen } from "@testing-library/react";
import Home from "../page";
import { renderWithProviders } from "../test-utils";

jest.mock("@/lib/tmdb", () => ({
  getPopularMovies: jest.fn(),
}));

import { getPopularMovies } from "@/lib/tmdb";

describe("Home Page", () => {
  test("renders popular movies from API data", async () => {
    getPopularMovies.mockResolvedValue({
      results: [
        {
          id: 1,
          title: "Inception",
          release_date: "2010-07-16",
          vote_average: 8.8,
          genre_ids: [28],
          poster_path: null,
        },
      ],
    });

    const page = await Home();

    renderWithProviders(page);

    expect(
      screen.getByRole("heading", { name: "Popular Movies" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Inception" })
    ).toBeInTheDocument();
  });
});
