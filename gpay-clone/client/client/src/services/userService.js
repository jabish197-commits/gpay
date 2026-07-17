import { MOCK_CONTACTS } from "./mockData";

// Search Users (mock)
export const searchUsers = async (query) => {
  await new Promise((r) => setTimeout(r, 200));

  const results = MOCK_CONTACTS.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.phone.includes(query)
  ).map((c) => ({
    _id: String(c.id),
    name: c.name,
    email: `${c.name.toLowerCase()}@gpay.com`,
    phone: c.phone,
  }));

  return { users: results };
};
