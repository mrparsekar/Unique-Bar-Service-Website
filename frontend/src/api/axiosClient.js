// src/api/axiosClient.js
import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL (change when deploying)
});

// Add token when calling admin APIs later
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("ubs_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;
