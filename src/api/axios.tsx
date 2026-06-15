import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8085",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

// What just happened (plain English)
// Before every request:
// Axios runs this function
// Reads token from storage
// Adds Authorization header
// Sends request
// You never think about JWT again.
