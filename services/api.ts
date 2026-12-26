import axios from "axios";

// Para probar contra una API local: EXPO_PUBLIC_API_URL=http://<ip-de-la-compu>:5001/api npx expo start
export const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ??
  "https://servicio-tecnico-api.onrender.com/api";

export const api = axios.create({
  baseURL: API_BASE,
  // Alto a propósito: después de un rato sin uso, el servidor tarda en arrancar.
  timeout: 60_000,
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
