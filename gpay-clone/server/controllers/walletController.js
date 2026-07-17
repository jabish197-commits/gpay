const Wallet = require("../models/Wallet");

// =====================================
// Get Complete Wallet
// GET /api/wallet
// =====================================
exports.getWallet = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({
      userId: req.user._id,
    });

    if (!wallet) {
      return res.status(404).json({
        success: false,
        message: "Wallet not found",
      });
    }

    res.status(200).json({
      success: true,
      wallet,
    });
  } catch (error) {
    console.error("GET WALLET ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get Wallet Balance
// GET /api/wallet/balance
// =====================================
exports.getBalance = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({
      userId: req.user._id,
    });

    if (!wallet) {
      return res.status(404).json({
        success: false,
        message: "Wallet not found",
      });
    }

    res.status(200).json({
      success: true,
      balance: wallet.balance,
    });
  } catch (error) {
    console.error("GET BALANCE ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Get Wallet Details
// GET /api/wallet/details
// =====================================
exports.getWalletDetails = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({
      userId: req.user._id,
    });

    if (!wallet) {
      return res.status(404).json({
        success: false,
        message: "Wallet not found",
      });
    }

    res.status(200).json({
      success: true,
      wallet,
    });
  } catch (error) {
    console.error("GET WALLET DETAILS ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Add Money
// POST /api/wallet/add-money
// =====================================
exports.addMoney = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount",
      });
    }

    const wallet = await Wallet.findOne({
      userId: req.user._id,
    });

    if (!wallet) {
      return res.status(404).json({
        success: false,
        message: "Wallet not found",
      });
    }

    wallet.balance += Number(amount);

    await wallet.save();

    res.status(200).json({
      success: true,
      message: "Money added successfully",
      wallet,
    });
  } catch (error) {
    console.error("ADD MONEY ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};