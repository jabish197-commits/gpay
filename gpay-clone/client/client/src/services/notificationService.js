import axios from "axios";

const API = "http://localhost:5000/api/notifications";

const getToken = () => localStorage.getItem("token");

const config = {
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
};

export const getNotifications = async () => {
  const response = await axios.get(API, config);
  return response.data;
};

export const getUnreadNotifications = async () => {
  const response = await axios.get(
    `${API}/unread`,
    config
  );
  return response.data;
};

export const markAllNotificationsRead = async () => {
  const response = await axios.put(
    `${API}/read-all`,
    {},
    config
  );
  return response.data;
};