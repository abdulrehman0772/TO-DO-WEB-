import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

const links = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "Sign Up", href: "/signup" },
];

export default function Navbar() {
  const [, setRefresh] = useState(0);
  const user = auth.currentUser;
  const active = "Home";

  const visibleLinks = user ? links.filter((l) => l.label !== "Sign Up") : links;

  const handleLogout = async () => {
    await signOut(auth);
    setRefresh((n) => n + 1); // re-render so the Logout button disappears
  };

  return (
    <header className="navbar">
      <a className="navbar__logo" href="/">Exclusive</a>

      <nav aria-label="Main">
        <ul className="navbar__links">
          {visibleLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className={label === active ? "navbar__link is-active" : "navbar__link"}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navbar__actions">
        <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            className="search__input"
            type="text"
            placeholder="What are you looking for?"
            aria-label="Search products"
          />
          <button className="search__btn" type="submit" aria-label="Search">
            <img src="/Search.png" alt="" width="24" height="24" />
          </button>
        </form>

        <button className="icon-btn" type="button" aria-label="Wishlist">
          <img src="/Heart.png" alt="" width="20" height="17.83" />
        </button>
        <button className="icon-btn" type="button" aria-label="Cart">
          <img src="/Cart.png" alt="" width="32" height="32" />
        </button>

        {user && (
          <button className="logout-btn" type="button" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </header>
  );
}