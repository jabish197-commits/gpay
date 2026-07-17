
const Notification = require("../models/Notification");

// ======================================
// Helper Function
// Can be called from transactionController
// ======================================
const createNotificationHelper = async ({
  user,
  transactionId = null,
  title,
  message,
  amount = 0,
  balance = 0,
  sender = null,
  receiver = null,
  type = "info",
}) => {
  return await Notification.create({
    user,
    transactionId,
    title,
    message,
    amount,
    balance,
    sender,
    receiver,
    type,
    isRead: false,
  });
};

// ======================================
// GET ALL
// ======================================
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      user: req.user._id,
    })
      .populate("sender", "name email")
      .populate("receiver", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: notifications.length,
      notifications,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// GET UNREAD
// ======================================
const getUnreadNotifications = async (
  req,
  res
) => {
  try {
    const notifications = await Notification.find({
      user: req.user._id,
      isRead: false,
    })
      .populate("sender", "name email")
      .populate("receiver", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: notifications.length,
      notifications,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// CREATE (API)
// ======================================
const createNotification = async (
  req,
  res
) => {
  try {
    const notification =
      await createNotificationHelper({
        user: req.body.user,
        title: req.body.title,
        message: req.body.message,
        amount: req.body.amount,
        balance: req.body.balance,
        sender: req.body.sender,
        receiver: req.body.receiver,
        transactionId:
          req.body.transactionId,
        type: req.body.type,
      });

    res.status(201).json({
      success: true,
      notification,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// MARK ONE READ
// ======================================
const markAsRead = async (
  req,
  res
) => {
  try {
    const notification =
      await Notification.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message:
          "Notification not found",
      });
    }

    notification.isRead = true;

    await notification.save();

    res.json({
      success: true,
      notification,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// MARK ALL READ
// ======================================
const markAllAsRead = async (
  req,
  res
) => {
  try {
    await Notification.updateMany(
      {
        user: req.user._id,
        isRead: false,
      },
      {
        isRead: true,
      }
    );

    res.json({
      success: true,
      message:
        "All notifications marked as read",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ======================================
// DELETE
// ======================================
const deleteNotification = async (
  req,
  res
) => {
  try {
    await Notification.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    res.json({
      success: true,
      message:
        "Notification deleted",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  getNotifications,
  getUnreadNotifications,
  createNotification,
  createNotificationHelper,
  markAsRead,
  markAllAsRead,
  deleteNotification,
};
