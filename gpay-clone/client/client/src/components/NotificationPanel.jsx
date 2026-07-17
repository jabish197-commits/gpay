
import {
  markAllNotificationsRead,
} from "../services/notificationService";

import "./NotificationPanel.css";

function NotificationPanel({
  notifications = [],
  refreshNotifications,
  onClose,
}) {
  const markAllAsRead = async () => {
    try {
      await markAllNotificationsRead();

      if (refreshNotifications) {
        await refreshNotifications();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "received":
        return "💰";

      case "sent":
        return "💸";

      case "wallet":
        return "💳";

      case "offer":
        return "🎁";

      default:
        return "🔔";
    }
  };

  const formatTime = (date) => {
    if (!date) return "";

    const now = new Date();

    const created = new Date(date);

    const diff =
      Math.floor(
        (now - created) / 1000
      );

    if (diff < 60)
      return "Just now";

    if (diff < 3600)
      return `${Math.floor(
        diff / 60
      )} min ago`;

    if (diff < 86400)
      return `${Math.floor(
        diff / 3600
      )} hr ago`;

    return created.toLocaleDateString();
  };

  return (
    <div className="notification-panel">

      <div className="notification-header">

        <h3>
          Notifications
        </h3>

        <button
          className="close-btn"
          onClick={onClose}
        >
          ✖
        </button>

      </div>

      {notifications.length === 0 ? (

        <div className="notification-empty">

          <div className="empty-icon">
            🔔
          </div>

          <h4>
            No Notifications
          </h4>

          <p>
            You're all caught up.
          </p>

        </div>

      ) : (

        <>

          <div className="notification-list">

            {notifications.map(
              (item) => (

                <div
                  key={item._id}
                  className={`notification-item ${
                    !item.isRead
                      ? "unread"
                      : ""
                  }`}
                >

                  <div className="notification-icon">
                    {getIcon(
                      item.type
                    )}
                  </div>

                  <div className="notification-content">

                    <h4>

                      {item.title}

                      {!item.isRead && (
                        <span className="unread-dot"></span>
                      )}

                    </h4>

                    <p>
                      {item.message}
                    </p>

                    {item.amount && (
                      <p>
                        💵 Amount :
                        ₹{item.amount}
                      </p>
                    )}

                    {item.balance !==
                      undefined && (
                      <p>
                        💳 Balance :
                        ₹{item.balance}
                      </p>
                    )}

                    {item.sender &&
                      item.receiver && (
                        <p>
                          👤{" "}
                          {item.sender
                            ?.name ||
                            "Sender"}{" "}
                          →{" "}
                          {item.receiver
                            ?.name ||
                            "Receiver"}
                        </p>
                      )}

                    <span className="notification-time">
                      {formatTime(
                        item.createdAt
                      )}
                    </span>

                  </div>

                </div>

              )
            )}

          </div>

          <div className="notification-footer">

            <button
              className="mark-read-btn"
              onClick={markAllAsRead}
            >
              ✓ Mark all as Read
            </button>

            <button
              className="view-all-btn"
            >
              View All
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default NotificationPanel;

