import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import WalletCard from "../components/WalletCard";
import { getBalance } from "../services/walletService";
import "./Wallet.css";

function Wallet() {
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBalance();
  }, []);

  const fetchBalance = async () => {
    try {
      const data = await getBalance();

      setBalance(data.balance || 0);
    } catch (error) {
      console.log("Wallet Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Sidebar />

      <div className="wallet-content">
        

        <div className="wallet-container">
          <div className="wallet-header">
            <h1>💳 My Wallet</h1>
            <p>
              Manage your balance and transactions
            </p>
          </div>

          {loading ? (
            <div className="loading-box">
              Loading Wallet...
            </div>
          ) : (
            <>
              <WalletCard balance={balance} />

              <div className="wallet-actions-grid">
                <div className="action-card">
                  <h3>➕ Add Money</h3>
                  <p>
                    Add money to your wallet
                    instantly.
                  </p>
                </div>

                <div className="action-card">
                  <h3>💸 Send Money</h3>
                  <p>
                    Transfer money securely to
                    users.
                  </p>
                </div>

                <div className="action-card">
                  <h3>📄 Transactions</h3>
                  <p>
                    View all transaction history.
                  </p>
                </div>

                <div className="action-card">
                  <h3>🔒 Security</h3>
                  <p>
                    Protected by JWT
                    authentication.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Wallet;