const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
sendMoney,
getTransactions,
} = require("../controllers/transactionController");

// Send Money
router.post("/send", protect, sendMoney);

// Transaction History
router.get("/history", protect, getTransactions);

module.exports = router;
