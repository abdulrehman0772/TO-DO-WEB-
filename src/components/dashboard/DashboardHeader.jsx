import { useState } from "react";
import { Link } from "react-router-dom";
import { isMenuOpen, toggleMenu, watchMenu } from "../../menuState";

export default function DashboardHeader() {
  const [query, setQuery] = useState("");
  const [, setTick] = useState(0);
  watchMenu(setTick);

  const open = isMenuOpen();

  const today = new Date();
  const weekday = today.toLocaleDateString("en-US", { weekday: "long" });
  const dateText = today.toLocaleDateString("en-GB");

  return (
    <header className="dash__header">
      <Link className="dash__logo" to="/dashboard">
        <span>Dash</span>board
      </Link>

      <form className="dash__search" role="search" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Search your task here..."
          aria-label="Search your task"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" aria-label="Search">
          <img src="/Search2.png" alt="" width="20" height="20" />
        </button>
      </form>

      <div className="dash__header-right">
        <button
          className={open ? "dash__menu-btn is-open" : "dash__menu-btn"}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span />
        </button>

        <button className="dash__icon-btn" type="button" aria-label="Notifications">
          <img src="/notify.png" alt="" width="20" height="20" />
        </button>
        <button className="dash__icon-btn" type="button" aria-label="Calendar">
          <img src="/calendar.png" alt="" width="20" height="20" />
        </button>
        <div className="dash__date">
          <span>{weekday}</span>
          <span>{dateText}</span>
        </div>
      </div>
    </header>
  );
}