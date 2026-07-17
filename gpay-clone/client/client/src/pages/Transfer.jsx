import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TransferForm from "../components/TransferForm";

import "./Transfer.css";

function Transfer() {
  const contacts = [
    {
      id: 1,
      name: "John",
      phone: "9876543210",
      image: "https://i.pravatar.cc/100?img=1",
    },
    {
      id: 2,
      name: "David",
      phone: "9876543211",
      image: "https://i.pravatar.cc/100?img=2",
    },
    {
      id: 3,
      name: "Mary",
      phone: "9876543212",
      image: "https://i.pravatar.cc/100?img=3",
    },
    {
      id: 4,
      name: "James",
      phone: "9876543213",
      image: "https://i.pravatar.cc/100?img=4",
    },
  ];

  return (
    <>
      <Sidebar />

      <div className="transfer-content">
       

        <div className="transfer-container">

          <div className="page-header">
            <h1>Send Money</h1>
            <p>
              Transfer money instantly and securely
            </p>
          </div>

          {/* Wallet Summary */}

          <div className="wallet-summary">
            <div className="wallet-box">
              <h3>Available Balance</h3>
              <h1>₹25,000</h1>
            </div>
          </div>

          {/* Recent Contacts */}

          <div className="contacts-section">
            <h2>Recent Contacts</h2>

            <div className="contacts-grid">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="contact-card"
                >
                  <img
                    src={contact.image}
                    alt={contact.name}
                  />

                  <h4>{contact.name}</h4>

                  <p>{contact.phone}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Transfer Form */}

          <div className="transfer-form-section">
            <TransferForm />
          </div>

          {/* Recent Transfers */}

          <div className="recent-transfers">
            <h2>Recent Transfers</h2>

            <div className="transfer-history-card">
              <div>
                <h4>John</h4>
                <p>Today • 10:30 AM</p>
              </div>

              <span className="sent">
                - ₹500
              </span>
            </div>

            <div className="transfer-history-card">
              <div>
                <h4>Mary</h4>
                <p>Yesterday • 08:15 PM</p>
              </div>

              <span className="sent">
                - ₹1200
              </span>
            </div>

            <div className="transfer-history-card">
              <div>
                <h4>David</h4>
                <p>2 Days Ago</p>
              </div>

              <span className="sent">
                - ₹750
              </span>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default Transfer;