const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getWallet,
  getBalance,
  getWalletDetails,
  addMoney,
} = require("../controllers/walletController");

// ==============================
// Get Complete Wallet
// GET /api/wallet
// ==============================
router.get(
  "/",
  authMiddleware,
  getWallet
);

// ==============================
// Get Wallet Balance
// GET /api/wallet/balance
// ==============================
router.get(
  "/balance",
  authMiddleware,
  getBalance
);

// ==============================
// Get Wallet Details
// GET /api/wallet/details
// ==============================
router.get(
  "/details",
  authMiddleware,
  getWalletDetails
);
router.post("/add-money", authMiddleware, addMoney);
module.exports = router;