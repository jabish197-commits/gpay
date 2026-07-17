import { useEffect, useState } from "react";
import { getTransactions } from "../services/transactionService";
import "./TransactionTable.css";

function TransactionTable() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const data = await getTransactions();
      setTransactions(data.transactions || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="table-container">
        <h3>Loading Transactions...</h3>
      </div>
    );
  }

  return (
    <div className="table-container">
      <div className="table-header">
        <h2>Recent Transactions</h2>
      </div>
      {transactions.length === 0 ? (
        <div className="empty-state">No Transactions Found</div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Sender</th>
              <th>Receiver</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((item) => (
              <tr key={item._id}>
                <td>{item.sender?.name}</td>
                <td>{item.receiver?.name}</td>
                <td className="amount">₹ {item.amount}</td>
                <td>
                  <span className={`status ${item.status === "SUCCESS" ? "success" : "failed"}`}>
                    {item.status}
                  </span>
                </td>
                <td>{new Date(item.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TransactionTable;
