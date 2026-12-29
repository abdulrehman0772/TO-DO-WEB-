import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { clearTasks } from "../../tasks";
import { clearProfile, getProfile, watchProfile } from "../../profile";
import { closeMenu, isMenuOpen, watchMenu } from "../../menuState";
import { navItems } from "../../data/dashboardData";

export default function Sidebar({ active = "Dashboard" }) {
  const [, setTick] = useState(0);
  const navigate = useNavigate();
  watchProfile(setTick);
  watchMenu(setTick);

  const open = isMenuOpen();
  const { firstName, lastName } = getProfile();
  const fullName = `${firstName} ${lastName}`.trim() || "User";

  const handleNav = (path) => {
    closeMenu(); // close the dropdown before changing page
    if (path) navigate(path);
  };

  const handleLogout = async () => {
    closeMenu();
    await signOut(auth);
    clearTasks();
    clearProfile();
    navigate("/signin");
  };

  return (
    <>
      {open && <div className="dash__backdrop" onClick={closeMenu} />}

      <aside className={open ? "dash__sidebar is-open" : "dash__sidebar"}>
        <div className="dash__profile">
          <h2>{fullName}</h2>
          <p>{auth.currentUser?.email}</p>
        </div>

        <nav aria-label="Dashboard">
          <ul className="dash__nav">
            {navItems.map(({ label, icon, activeIcon, size, path }) => {
              const isActive = label === active;

              return (
                <li key={label}>
                  <button
                    type="button"
                    className={isActive ? "dash__nav-item is-active" : "dash__nav-item"}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleNav(path)}
                  >
                    <span className="dash__nav-icon">
                      <img
                        src={isActive && activeIcon ? activeIcon : icon}
                        alt=""
                        style={size || { width: 24, height: 24 }}
                      />
                    </span>
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <button className="dash__nav-item dash__logout" type="button" onClick={handleLogout}>
          <img src="/logout.png" alt="" width="24" height="24" />
          Logout
        </button>
      </aside>
    </>
  );
}