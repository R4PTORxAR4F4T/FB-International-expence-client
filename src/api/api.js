import axios from "axios";

const api = axios.create({
  baseURL: "https://fb-international-expence-backend.onrender.com", // your backend
});

// Automatically attach token from localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
