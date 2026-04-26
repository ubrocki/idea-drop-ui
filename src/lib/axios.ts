import axios from "axios";

export const api = axios.create({
  baseURL: "/api",
  withCredentials: true, // Include cookies in requests for authentication
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
