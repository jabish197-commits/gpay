
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getNotifications,
  getUnreadNotifications,
  createNotification,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} = require("../controllers/notificationController");

// =====================================
// GET ALL NOTIFICATIONS
// =====================================
router.get(
  "/",
  authMiddleware,
  getNotifications
);

// =====================================
// GET UNREAD NOTIFICATIONS
// =====================================
router.get(
  "/unread",
  authMiddleware,
  getUnreadNotifications
);

// =====================================
// CREATE NOTIFICATION
// =====================================
router.post(
  "/",
  authMiddleware,
  createNotification
);

// =====================================
// MARK SINGLE NOTIFICATION READ
// =====================================
router.put(
  "/:id/read",
  authMiddleware,
  markAsRead
);

// =====================================
// MARK ALL READ
// =====================================
router.put(
  "/read-all",
  authMiddleware,
  markAllAsRead
);

// =====================================
// DELETE NOTIFICATION
// =====================================
router.delete(
  "/:id",
  authMiddleware,
  deleteNotification
);

module.exports = router;
