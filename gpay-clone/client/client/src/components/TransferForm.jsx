import { useState } from "react";
import { sendMoney } from "../services/transactionService";
import "./TransferForm.css";

function TransferForm() {
  const [receiverEmail, setReceiverEmail] = useState("");
  const [amount, setAmount] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleTransfer = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!receiverEmail || !amount) {
      setMessage("Please fill all fields");
      return;
    }

    if (Number(amount) <= 0) {
      setMessage("Amount must be greater than 0");
      return;
    }

    try {
      setLoading(true);

      const data = await sendMoney(
        receiverEmail,
        amount
      );

      setMessage(data.message);

      setReceiverEmail("");
      setAmount("");
    } catch (error) {
      setMessage(
        error.message || "Transfer Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="transfer-card">
      <div className="transfer-header">
        <h2>💸 Send Money</h2>

        <p>
          Transfer money securely to any
          registered user
        </p>
      </div>

      <form onSubmit={handleTransfer}>
        <div className="form-group">
          <label>Receiver Email</label>

          <input
            type="email"
            placeholder="example@gmail.com"
            value={receiverEmail}
            onChange={(e) =>
              setReceiverEmail(
                e.target.value
              )
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>

          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            required
          />
        </div>

        {message && (
          <div
            className="message-box"
            style={{
              marginBottom: "15px",
            }}
          >
            {message}
          </div>
        )}

        <button
          type="submit"
          className="send-btn"
          disabled={loading}
        >
          {loading
            ? "Processing..."
            : "Send Money"}
        </button>
      </form>
    </div>
  );
}

export default TransferForm;