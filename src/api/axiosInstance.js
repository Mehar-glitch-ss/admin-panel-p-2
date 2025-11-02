import axios from "axios";

// ✅ For Create React App
const instance = axios.create({
  // Point to your FastAPI backend
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
});

// 🔐 Add JWT token if it exists
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ⚙️ Global response handler for errors
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    // ✅ Log clear backend errors (from FastAPI)
    console.error(
      "API Error:",
      error.response?.data?.detail || error.response?.data || error.message
    );

    // ✅ Optional: handle 401 globally
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login"; // Redirect to login
    }

    return Promise.reject(error);
  }
);

export default instance;
