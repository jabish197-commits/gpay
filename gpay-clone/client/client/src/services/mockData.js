// ============================================================
// MOCK DATA - Used when no backend is available (Android app)
// ============================================================

export const MOCK_USER = {
  _id: "user_001",
  name: "Jabish Kumar",
  email: "jabish@gpay.com",
  phone: "9876543210",
  avatar: null,
};

export const MOCK_WALLET = {
  balance: 25000,
  received: 12000,
  sent: 7000,
  upiId: "jabish@gpay",
};

export const MOCK_TRANSACTIONS = [
  {
    _id: "txn_001",
    sender: { name: "John", email: "john@gpay.com" },
    receiver: { name: "Jabish Kumar", email: "jabish@gpay.com" },
    amount: 500,
    status: "SUCCESS",
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    type: "credit",
  },
  {
    _id: "txn_002",
    sender: { name: "Jabish Kumar", email: "jabish@gpay.com" },
    receiver: { name: "Mary", email: "mary@gpay.com" },
    amount: 1200,
    status: "SUCCESS",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    type: "debit",
  },
  {
    _id: "txn_003",
    sender: { name: "Jabish Kumar", email: "jabish@gpay.com" },
    receiver: { name: "David", email: "david@gpay.com" },
    amount: 750,
    status: "SUCCESS",
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    type: "debit",
  },
  {
    _id: "txn_004",
    sender: { name: "James", email: "james@gpay.com" },
    receiver: { name: "Jabish Kumar", email: "jabish@gpay.com" },
    amount: 2000,
    status: "SUCCESS",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    type: "credit",
  },
  {
    _id: "txn_005",
    sender: { name: "Jabish Kumar", email: "jabish@gpay.com" },
    receiver: { name: "Electric Bill", email: "bill@company.com" },
    amount: 1850,
    status: "SUCCESS",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    type: "debit",
  },
];

export const MOCK_CONTACTS = [
  { id: 1, name: "John", phone: "9876543210", image: "https://i.pravatar.cc/100?img=1" },
  { id: 2, name: "David", phone: "9876543211", image: "https://i.pravatar.cc/100?img=2" },
  { id: 3, name: "Mary", phone: "9876543212", image: "https://i.pravatar.cc/100?img=3" },
  { id: 4, name: "James", phone: "9876543213", image: "https://i.pravatar.cc/100?img=4" },
];

export const MOCK_NOTIFICATIONS = [
  {
    _id: "notif_001",
    title: "Money Received",
    message: "You received ₹500 from John",
    read: false,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: "notif_002",
    title: "Transfer Successful",
    message: "₹1200 sent to Mary successfully",
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    _id: "notif_003",
    title: "Money Received",
    message: "You received ₹2000 from James",
    read: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
