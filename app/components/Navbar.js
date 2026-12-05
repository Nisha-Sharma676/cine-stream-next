"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../lib/features/theme/themeSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);

  return (
    <header className={`navbar ${theme}`}>
      <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
        <h1>CINE-STREAM</h1>
      </Link>

      <p>Discover Your Next Favourite Movie</p>

      <nav>
        <Link href="/">Home</Link>
        {" | "}
        <Link href="/favorites">❤️ Favorites</Link>
        {" | "}
        <button onClick={() => dispatch(toggleTheme())}>
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </nav>
    </header>
  );
}
