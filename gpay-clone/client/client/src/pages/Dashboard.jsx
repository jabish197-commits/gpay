import WalletCard from "../components/WalletCard";
import TransactionTable from "../components/TransactionTable";
import { MOCK_CONTACTS } from "../services/mockData";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-content">
      <div className="dashboard-wrapper">
        <h1>Dashboard</h1>

        {/* Wallet Card */}
        <WalletCard />

        {/* Quick Actions */}
        <div className="quick-actions">
          <div className="action-card">💸<span>Send Money</span></div>
          <div className="action-card">📷<span>Scan QR</span></div>
          <div className="action-card">📱<span>Mobile Recharge</span></div>
          <div className="action-card">💡<span>Pay Bills</span></div>
          <div className="action-card">🏦<span>Bank Transfer</span></div>
        </div>

        {/* Recent Contacts */}
        <div className="contacts-section">
          <h2>Recent Contacts</h2>
          <div className="contacts-grid">
            {MOCK_CONTACTS.map((contact) => (
              <div key={contact.id} className="contact-card">
                <img src={contact.image} alt={contact.name} />
                <p>{contact.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <TransactionTable />
      </div>
    </div>
  );
}

export default Dashboard;
