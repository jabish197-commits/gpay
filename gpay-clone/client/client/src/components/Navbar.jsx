import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import { getWallet } from "../services/walletService";
import { searchUsers } from "../services/userService";
import {
  getNotifications,
  getUnreadNotifications,
} from "../services/notificationService";

import NotificationPanel from "./NotificationPanel";

import "./Navbar.css";

function Navbar({ openSidebar }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const searchRef = useRef(null);

  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [walletBalance, setWalletBalance] = useState(0);

  const [notifications, setNotifications] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  // ===============================
  // Search Users
  // ===============================
  useEffect(() => {
    if (!search.trim()) {
      setUsers([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const data = await searchUsers(search);

        setUsers(data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(e.target)
      ) {
        setUsers([]);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  // ===============================
  // Wallet
  // ===============================
  const loadWallet = async () => {
    try {
      const wallet = await getWallet();

      if (wallet) {
        setWalletBalance(wallet.balance);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // ===============================
  // Notifications
  // ===============================
  const loadNotifications = async () => {
    try {
      const all = await getNotifications();

      setNotifications(all || []);

      const unread =
        await getUnreadNotifications();

      setNotificationCount(
        unread?.length || 0
      );
    } catch (error) {
      console.error(error);
    }
  };

  // ===============================
  // Initial Load
  // ===============================
  useEffect(() => {
    loadWallet();
    loadNotifications();
  }, []);

  // ===============================
  // Refresh Every 5 Seconds
  // ===============================
  useEffect(() => {
    const interval = setInterval(() => {
      loadWallet();
      loadNotifications();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // ===============================
  // Logout
  // ===============================
  const handleLogout = () => {
    logout();

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  // ===============================
  // Select User
  // ===============================
  const handleUserClick = (selectedUser) => {
    navigate("/transfer", {
      state: {
        receiverEmail:
          selectedUser.email,
      },
    });

    setSearch("");
    setUsers([]);
  };

  return (
    <nav className="navbar">

      {/* LEFT */}

      <div className="navbar-left">

       <button
  className="menu-btn"
  onClick={openSidebar}
>
  ☰
</button>

        <div className="navbar-logo">
          💳 GPay Clone
        </div>

      </div>

      {/* SEARCH */}

      <div
        className="navbar-search"
        ref={searchRef}
      >

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {loading && (
          <div className="search-loading">
            Searching...
          </div>
        )}

        {users.length > 0 && (
          <div className="search-dropdown">

            {users.map((item) => (
              <div
                key={item._id}
                className="search-user"
                onClick={() =>
                  handleUserClick(item)
                }
              >
                <img
                  src={
                    item.profilePic ||
                    "https://i.pravatar.cc/100"
                  }
                  alt={item.name}
                />

                <div>
                  <h4>{item.name}</h4>
                  <p>{item.email}</p>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>

      {/* RIGHT */}

      <div className="navbar-right">

        <div className="user-info">
          <h4>
            {user?.name || "User"}
          </h4>

          <p>{user?.email}</p>
        </div>

        <div className="wallet-balance">
          ₹{walletBalance}
        </div>

        {/* Notification */}

        <div className="notification-wrapper">

          <button
            className="notification-btn"
            onClick={() =>
              setShowNotifications(
                !showNotifications
              )
            }
          >
            🔔

            {notificationCount > 0 && (
              <span className="notification-badge">
                {notificationCount}
              </span>
            )}

          </button>

          {showNotifications && (
            <NotificationPanel
              notifications={notifications}
              refreshNotifications={
                loadNotifications
              }
              onClose={() =>
                setShowNotifications(false)
              }
            />
          )}

        </div>

        {/* Profile */}

        <Link
          to="/profile"
          className="profile-btn"
        >
          👤
        </Link>

        {/* Logout */}

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;