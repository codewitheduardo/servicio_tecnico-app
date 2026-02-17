import axios from "axios";

export const API_BASE =
  "https://sistemawebapi20260130232747-baexe0e4h7hnahbw.canadacentral-01.azurewebsites.net/api";

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  },
);
