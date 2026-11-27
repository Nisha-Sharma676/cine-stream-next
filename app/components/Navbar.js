
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
        <h1>CINE-STREAM</h1>
      </Link>

      <p>Discover Your Next Favourite Movie</p>

      <nav>
        <Link href="/">Home</Link>
        {" | "}
        <Link href="/favorites">❤️ Favorites</Link>
      </nav>
    </header>
  );
}
