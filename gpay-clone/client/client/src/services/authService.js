import { MOCK_USER } from "./mockData";

// ============================================================
// AUTH SERVICE - Works offline on Android (no backend needed)
// ============================================================

// Register User (mock - saves to localStorage)
export const registerUser = async (userData) => {
  // Simulate network delay
  await new Promise((r) => setTimeout(r, 800));

  const user = {
    ...MOCK_USER,
    name: userData.name || MOCK_USER.name,
    email: userData.email || MOCK_USER.email,
    phone: userData.phone || MOCK_USER.phone,
  };

  const token = "mock_token_" + Date.now();

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return { message: "Account created successfully!", token, user };
};

// Login User (mock - any email/password works)
export const loginUser = async (userData) => {
  await new Promise((r) => setTimeout(r, 600));

  if (!userData.email || !userData.password) {
    throw { message: "Please enter email and password" };
  }

  const user = {
    ...MOCK_USER,
    email: userData.email,
  };

  const token = "mock_token_" + Date.now();

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return { token, user };
};

// Get Logged-in User Profile
export const getProfile = async () => {
  const user = getCurrentUser();
  return { user: user || MOCK_USER };
};

// Logout User
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// Check Authentication
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

// Get Current User
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};
