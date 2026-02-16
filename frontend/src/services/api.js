import axios from "axios";

// Fallback to localhost:3000 if .env variable is missing
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: { "Content-Type": "application/json" }
});

// Attach token automatically
api.interceptors.request.use(config => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
