import { useState } from "react";
import "./Help.css";

function Help() {
  const [search, setSearch] = useState("");

  const helpTopics = [
    {
      title: "How to Send Money?",
      description:
        "Open Send Money page, search a user, enter amount and confirm payment.",
    },
    {
      title: "How to Add Money?",
      description:
        "Go to Wallet and click Add Money to increase your wallet balance.",
    },
    {
      title: "Transaction Failed",
      description:
        "Check your internet connection and wallet balance before retrying.",
    },
    {
      title: "Forgot Password",
      description:
        "Contact administrator or use password reset feature.",
    },
    {
      title: "Update Profile",
      description:
        "Open Profile page to edit your personal information.",
    },
    {
      title: "Wallet Balance Not Updating",
      description:
        "Refresh the wallet page or login again.",
    },
  ];

  const filteredTopics = helpTopics.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="help-page">

      <div className="help-header">
        <h1>❓ Help Center</h1>
        <p>How can we help you today?</p>
      </div>

      <div className="help-search">
        <input
          type="text"
          placeholder="Search help..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="help-grid">
        {filteredTopics.map((item, index) => (
          <div className="help-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <div className="support-section">

        <h2>Need More Help?</h2>

        <div className="support-cards">

          <div className="support-card">
            <h3>📧 Email Support</h3>
            <p>support@gpayclone.com</p>
          </div>

          <div className="support-card">
            <h3>📞 Phone Support</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="support-card">
            <h3>💬 Live Chat</h3>
            <button className="chat-btn">
              Start Chat
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Help;