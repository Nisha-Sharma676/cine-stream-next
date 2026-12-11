import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MovieSearch from "../MovieSearch";
import { renderWithProviders } from "../../test-utils";

const movies = [
  {
    id: 1,
    title: "Inception",
    release_date: "2010-07-16",
    vote_average: 8.8,
    genre_ids: [28],
    poster_path: null,
  },
  {
    id: 2,
    title: "Frozen",
    release_date: "2013-11-27",
    vote_average: 7.5,
    genre_ids: [16],
    poster_path: null,
  },
];

describe("MovieSearch Component", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders initial movies", () => {
    renderWithProviders(
      <MovieSearch initialMovies={movies} />
    );

    expect(
      screen.getByRole("heading", { name: "Inception" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("heading", { name: "Frozen" })
    ).toBeInTheDocument();
  });

  test("updates search input when user types", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <MovieSearch initialMovies={movies} />
    );

    const input = screen.getByRole("textbox", {
      name: "Search movies",
    });

    await user.type(input, "Batman");

    expect(input).toHaveValue("Batman");
  });

  test("adds a movie to favorites", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <MovieSearch initialMovies={movies} />
    );

    await user.click(
      screen.getAllByRole("button", {
        name: /Add Favorite/,
      })[0]
    );

    expect(
      screen.getByRole("button", {
        name: /Remove Favorite/,
      })
    ).toBeInTheDocument();
  });

  test("filters movies by genre", async () => {
    const user = userEvent.setup();

    renderWithProviders(
      <MovieSearch initialMovies={movies} />
    );

    const genreSelect = screen.getAllByRole("combobox")[0];

    await user.selectOptions(genreSelect, "28");

    expect(
      screen.getByRole("heading", { name: "Inception" })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("heading", { name: "Frozen" })
    ).not.toBeInTheDocument();
  });

  test("fetches movies when user searches", async () => {
    const user = userEvent.setup();

    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        results: [
          {
            id: 3,
            title: "Batman",
            release_date: "2022-03-04",
            vote_average: 7.8,
            genre_ids: [28],
            poster_path: null,
          },
        ],
      }),
    });

    renderWithProviders(
      <MovieSearch initialMovies={movies} />
    );

    await user.type(
      screen.getByRole("textbox", { name: "Search movies" }),
      "Batman"
    );

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Batman" })
      ).toBeInTheDocument();
    });

    expect(global.fetch).toHaveBeenCalled();
  });

  test("shows error when API request fails", async () => {
    const user = userEvent.setup();

    global.fetch.mockRejectedValue(new Error("Network error"));

    renderWithProviders(
      <MovieSearch initialMovies={movies} />
    );

    await user.type(
      screen.getByRole("textbox", { name: "Search movies" }),
      "Batman"
    );

    expect(
      await screen.findByText(
        "Unable to search movies. Please try again.",
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument();
  });
});
