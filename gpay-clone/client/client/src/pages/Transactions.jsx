import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TransactionTable from "../components/TransactionTable";

import "./Transactions.css";

function Transactions() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Sidebar />

      <div className="transactions-content">
      

        <div className="transactions-container">

          <div className="page-header">
            <h1>Transactions</h1>
            <p>
              Track all your payments and
              transfers
            </p>
          </div>

          {/* Summary Cards */}

          <div className="summary-grid">

            <div className="summary-card">
              <h3>Total Transactions</h3>
              <h2>245</h2>
            </div>

            <div className="summary-card">
              <h3>Money Sent</h3>
              <h2>₹45,000</h2>
            </div>

            <div className="summary-card">
              <h3>Money Received</h3>
              <h2>₹72,500</h2>
            </div>

            <div className="summary-card">
              <h3>Success Rate</h3>
              <h2>98%</h2>
            </div>

          </div>

          {/* Search & Filter */}

          <div className="filter-section">

            <input
              type="text"
              placeholder="Search transaction..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <select>
              <option>
                All Transactions
              </option>

              <option>
                Successful
              </option>

              <option>
                Failed
              </option>

              <option>
                Pending
              </option>
            </select>

          </div>

          {/* Transaction Table */}

          <TransactionTable />

        </div>
      </div>
    </>
  );
}

export default Transactions;