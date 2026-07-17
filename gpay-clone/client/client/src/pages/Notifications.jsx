import { useEffect, useState } from "react";
import "./Notifications.css";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Temporary Dummy Data
    setNotifications([
      {
        id: 1,
        title: "Payment Received",
        message: "You received ₹2,500 from John.",
        time: "2 min ago",
        type: "success",
        read: false,
      },
      {
        id: 2,
        title: "Money Sent",
        message: "You sent ₹500 to Rahul.",
        time: "20 min ago",
        type: "primary",
        read: true,
      },
      {
        id: 3,
        title: "Wallet Recharge",
        message: "₹1,000 added to your wallet.",
        time: "Today",
        type: "info",
        read: true,
      },
      {
        id: 4,
        title: "Transaction Failed",
        message: "Payment to Priya failed.",
        time: "Yesterday",
        type: "danger",
        read: false,
      },
    ]);
  }, []);

  const markAllRead = () => {
    const updated = notifications.map((item) => ({
      ...item,
      read: true,
    }));

    setNotifications(updated);
  };

  const getIcon = (type) => {
    switch (type) {
      case "success":
        return "✅";
      case "danger":
        return "❌";
      case "primary":
        return "💸";
      case "info":
        return "💳";
      default:
        return "🔔";
    }
  };

  return (
    <div className="notifications-page">

      <div className="notification-header">

        <div>
          <h2>Notifications</h2>
          <p>Recent account activities</p>
        </div>

        <button
          className="mark-btn"
          onClick={markAllRead}
        >
          Mark All Read
        </button>

      </div>

      {notifications.length === 0 ? (
        <div className="empty-notification">
          <h3>No Notifications</h3>
          <p>You're all caught up.</p>
        </div>
      ) : (
        <div className="notification-list">

          {notifications.map((item) => (
            <div
              key={item.id}
              className={`notification-card ${
                item.read ? "" : "unread"
              }`}
            >
              <div className="notification-icon">
                {getIcon(item.type)}
              </div>

              <div className="notification-content">

                <h4>{item.title}</h4>

                <p>{item.message}</p>

                <span>{item.time}</span>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Notifications;