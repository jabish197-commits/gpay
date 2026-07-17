import { MOCK_TRANSACTIONS } from "./mockData";
import { deductBalance } from "./walletService";

// ============================================================
// TRANSACTION SERVICE - Mock (no backend needed)
// ============================================================

let transactions = [...MOCK_TRANSACTIONS];

// Send Money
export const sendMoney = async (receiverEmail, amount) => {
  await new Promise((r) => setTimeout(r, 800));

  const numAmount = Number(amount);
  if (!numAmount || numAmount <= 0) {
    throw { message: "Enter a valid amount" };
  }

  const newTxn = {
    _id: "txn_" + Date.now(),
    sender: { name: "You", email: "jabish@gpay.com" },
    receiver: { name: receiverEmail.split("@")[0], email: receiverEmail },
    amount: numAmount,
    status: "SUCCESS",
    createdAt: new Date().toISOString(),
    type: "debit",
  };

  transactions.unshift(newTxn);
  deductBalance(numAmount);

  return { message: "Transfer Successful!", transaction: newTxn };
};

// Get Transaction History
export const getTransactions = async () => {
  await new Promise((r) => setTimeout(r, 300));
  return { transactions };
};

// Get Transaction By ID
export const getTransactionById = async (id) => {
  const txn = transactions.find((t) => t._id === id);
  return { transaction: txn };
};

// Get Transaction Summary
export const getTransactionSummary = async () => {
  const totalSent = transactions
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalReceived = transactions
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);

  return { totalSent, totalReceived, count: transactions.length };
};
