import { useEffect, useState } from "react";
import { getBalance } from "../services/walletService";
import { MOCK_WALLET } from "../services/mockData";
import "./WalletCard.css";

function WalletCard() {
  const [balance, setBalance] = useState(MOCK_WALLET.balance);
  const [received] = useState(MOCK_WALLET.received);
  const [sent] = useState(MOCK_WALLET.sent);

  useEffect(() => {
    fetchWalletBalance();
  }, []);

  const fetchWalletBalance = async () => {
    try {
      const data = await getBalance();
      setBalance(data.balance);
    } catch (error) {
      console.log("Wallet Balance Error:", error);
      // Fallback to mock data already set in state
    }
  };

  return (
    <div className="wallet-card">
      <div className="wallet-top">
        <div>
          <p className="wallet-label">Available Balance</p>
          <h1 className="wallet-balance">₹ {Number(balance).toLocaleString()}</h1>
        </div>
        <div className="wallet-icon">💳</div>
      </div>
      <div className="wallet-stats">
        <div className="stat-box">
          <p>Money Received</p>
          <h3>₹ {received.toLocaleString()}</h3>
        </div>
        <div className="stat-box">
          <p>Money Sent</p>
          <h3>₹ {sent.toLocaleString()}</h3>
        </div>
      </div>
      <div className="wallet-actions">
        <button>➕ Add Money</button>
        <button>💸 Send Money</button>
        <button>📄 History</button>
      </div>
    </div>
  );
}

export default WalletCard;
