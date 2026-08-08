import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const stored = localStorage.getItem("thumora_user");
  if (stored) {
    try {
      const user = JSON.parse(stored);
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    } catch {
      // ignore parse errors
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("thumora_user");
      window.location.href = "/login";
    }

    if (error.response?.data) {
      const data = error.response.data as { message?: string; code?: string; errors?: string[] };
      const message =
        Array.isArray(data.errors) && data.errors.length > 0
          ? data.errors.join(", ")
          : data.message ?? error.message;
      const enriched = new Error(message) as Error & { code?: string };
      if (data.code) {
        enriched.code = data.code;
      }
      return Promise.reject(enriched);
    }

    return Promise.reject(error);
  },
);

export default api;
