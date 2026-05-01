import axios from "axios";

export const baseURL = "http://localhost:3300/api/v1";

const api = axios.create({
  baseURL,
});

// Automatically attach the token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
