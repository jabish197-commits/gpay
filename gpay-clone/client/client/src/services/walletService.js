import { MOCK_WALLET } from "./mockData";

// ============================================================
// WALLET SERVICE - Mock (no backend needed)
// ============================================================

let walletState = { ...MOCK_WALLET };

export const getWallet = async () => {
  await new Promise((r) => setTimeout(r, 300));
  return walletState;
};

export const getBalance = async () => {
  await new Promise((r) => setTimeout(r, 200));
  return { balance: walletState.balance };
};

export const getWalletDetails = async () => {
  await new Promise((r) => setTimeout(r, 200));
  return { wallet: walletState };
};

export const refreshWallet = async () => {
  return await getWallet();
};

export const deductBalance = (amount) => {
  walletState.balance = Math.max(0, walletState.balance - amount);
  walletState.sent += amount;
};

export const addBalance = (amount) => {
  walletState.balance += amount;
  walletState.received += amount;
};
