import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "🏠",
    },
    {
      name: "Send Money",
      path: "/transfer",
      icon: "💸",
    },
    {
      name: "Wallet",
      path: "/wallet",
      icon: "💳",
    },
    {
      name: "Transactions",
      path: "/transactions",
      icon: "📄",
    },
    {
      name: "Notifications",
      path: "/notifications",
      icon: "🔔",
    },
    {
      name: "Profile",
      path: "/profile",
      icon: "👤",
    },
    {
      name: "Settings",
      path: "/settings",
      icon: "⚙",
    },
    {
      name: "Help",
      path: "/help",
      icon: "❓",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("profilePic");

    logout();

    onClose();

    navigate("/", { replace: true });
  };

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      {/* Header */}
      <div className="sidebar-header">

        <div className="sidebar-top">
          <h2>💳 GPay Clone</h2>

          <button
            className="close-sidebar"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="sidebar-user">
          <div className="sidebar-avatar">
            {user?.name
              ? user.name.charAt(0).toUpperCase()
              : "👤"}
          </div>

          <div>
            <h4>{user?.name || "Guest"}</h4>
            <p>{user?.email || ""}</p>
          </div>
        </div>

      </div>

      {/* Menu */}
      <div className="sidebar-menu">

        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={`menu-item ${
              location.pathname === item.path
                ? "active"
                : ""
            }`}
          >
            <span className="menu-icon">
              {item.icon}
            </span>

            <span className="menu-text">
              {item.name}
            </span>
          </Link>
        ))}

      </div>

      {/* Footer */}
      <div className="sidebar-footer">

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

        <p className="sidebar-version">
          Version 1.0.0
        </p>

      </div>
    </aside>
  );
}

export default Sidebar;