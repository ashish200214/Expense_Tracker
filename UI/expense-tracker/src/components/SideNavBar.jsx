import { NavLink, useNavigate } from "react-router-dom";
import "./expense.css";

const navItems = [
  { label: "Dashboard", path: "/home", icon: "⌂" },
  { label: "Expenses", path: "/expense", icon: "▣" },
  { label: "Categories", path: "/category", icon: "▦" },
  { label: "Budget", path: "/budget", icon: "▤" },
  { label: "Reports", path: "/reports", icon: "⌁" },
  { label: "Profile", path: "/profile", icon: "♙" },
];

export default function SideNavBar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  }

  return (
    <aside className="expense-sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">▰</span>
        <span>Expense Tracker</span>
      </div>

      <nav className="sidebar-navigation" aria-label="Main navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="sidebar-link logout-button" type="button" onClick={logout}>
        <span className="sidebar-icon">↪</span>
        <span>Logout</span>
      </button>
    </aside>
  );
}
