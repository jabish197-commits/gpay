const Wallet = require("../models/Wallet");
const Transaction = require("../models/Transaction");
const User = require("../models/User");
const Notification = require("../models/Notification");

// =====================================
// Send Money
// =====================================
exports.sendMoney = async (req, res) => {
  try {
    const { receiverEmail, amount } = req.body;

    const senderId = req.user._id;

    const transferAmount = Number(amount);

    if (!transferAmount || transferAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid transfer amount",
      });
    }

    // Sender
    const sender = await User.findById(senderId);

    // Receiver
    const receiver = await User.findOne({
      email: receiverEmail,
    });

    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: "Receiver not found",
      });
    }

    if (
      receiver._id.toString() ===
      senderId.toString()
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Cannot send money to yourself",
      });
    }

    // Sender Wallet
    const senderWallet =
      await Wallet.findOne({
        userId: senderId,
      });

    // Receiver Wallet
    const receiverWallet =
      await Wallet.findOne({
        userId: receiver._id,
      });

    if (!senderWallet || !receiverWallet) {
      return res.status(404).json({
        success: false,
        message: "Wallet not found",
      });
    }

    if (
      senderWallet.balance <
      transferAmount
    ) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance",
      });
    }

    // Update Wallets
    senderWallet.balance -=
      transferAmount;

    receiverWallet.balance +=
      transferAmount;

    await senderWallet.save();
    await receiverWallet.save();

    // Create Transaction
    const transaction =
      await Transaction.create({
        sender: senderId,
        receiver: receiver._id,
        amount: transferAmount,
        status: "SUCCESS",
      });

    // Sender Notification
    await Notification.create({
      user: sender._id,
      transactionId: transaction._id,
      title: "Money Sent",
      message: `You sent ₹${transferAmount} to ${receiver.name}`,
      amount: transferAmount,
      balance: senderWallet.balance,
      sender: sender._id,
      receiver: receiver._id,
      type: "sent",
      isRead: false,
    });

    // Receiver Notification
    await Notification.create({
      user: receiver._id,
      transactionId: transaction._id,
      title: "Money Received",
      message: `You received ₹${transferAmount} from ${sender.name}`,
      amount: transferAmount,
      balance: receiverWallet.balance,
      sender: sender._id,
      receiver: receiver._id,
      type: "received",
      isRead: false,
    });

    // Populate Transaction
    const populatedTransaction =
      await Transaction.findById(
        transaction._id
      )
        .populate(
          "sender",
          "name email"
        )
        .populate(
          "receiver",
          "name email"
        );

    res.status(200).json({
      success: true,
      message:
        "Money transferred successfully",

      transaction:
        populatedTransaction,

      senderBalance:
        senderWallet.balance,

      receiverBalance:
        receiverWallet.balance,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================
// Transaction History
// =====================================
exports.getTransactions =
  async (req, res) => {
    try {
      const userId = req.user._id;

      const transactions =
        await Transaction.find({
          $or: [
            {
              sender: userId,
            },
            {
              receiver: userId,
            },
          ],
        })
          .populate(
            "sender",
            "name email"
          )
          .populate(
            "receiver",
            "name email"
          )
          .sort({
            createdAt: -1,
          });

      res.status(200).json({
        success: true,
        count:
          transactions.length,
        transactions,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };