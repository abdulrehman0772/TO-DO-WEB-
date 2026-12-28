import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { navItems } from "../../data/dashboardData";
import { clearTasks } from "../../tasks";

export default function Sidebar({ active = "Dashboard" }) {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleLogout = async () => {
  await signOut(auth);
  clearTasks();
  navigate("/signin");
};

  return (
    <aside className="dash__sidebar">
      <div className="dash__profile">
        <h2>{user?.displayName || "User"}</h2>
        <p>{user?.email}</p>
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
                  onClick={() => path && navigate(path)}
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
  );
}