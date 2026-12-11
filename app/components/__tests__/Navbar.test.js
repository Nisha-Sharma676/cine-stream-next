import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "../Navbar";
import { renderWithProviders } from "../../test-utils";

describe("Navbar Component", () => {
  test("renders website title", () => {
    renderWithProviders(<Navbar />);

    expect(
      screen.getByRole("heading", { name: "CINE-STREAM" })
    ).toBeInTheDocument();
  });

  test("renders navigation links", () => {
    renderWithProviders(<Navbar />);

    expect(screen.getByRole("link", { name: "Home" }))
      .toBeInTheDocument();

    expect(screen.getByRole("link", { name: /Favorites/ }))
      .toBeInTheDocument();
  });

  test("changes theme when button is clicked", async () => {
    const user = userEvent.setup();

    renderWithProviders(<Navbar />);

    const header = screen.getByRole("banner");
    const button = screen.getByRole("button");

    expect(header).toHaveClass("light");

    await user.click(button);

    expect(header).toHaveClass("dark");
  });
});
