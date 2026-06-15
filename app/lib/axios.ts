// // import axios from "axios";

// // const api = axios.create({
// //   baseURL:
// //     "http://localhost:3000",
// // });

// // export default api;

// import axios from "axios";

// export const api = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
//   headers: { "Content-Type": "application/json" },
//   timeout: 12000,
// });

// // Attach token on every request
// api.interceptors.request.use((config) => {
//   if (typeof window !== "undefined") {
//     const token = localStorage.getItem("aurum_token");
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// // Global error handler
// api.interceptors.response.use(
//   (res) => res,
//   (err) => {
//     if (err.response?.status === 401 && typeof window !== "undefined") {
//       localStorage.removeItem("aurum_token");
//       localStorage.removeItem("aurum_user");
//       window.location.href = "/login";
//     }
//     return Promise.reject(err);
//   }
// );
import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 12000,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("aurum_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== "undefined") {
      // Token clear karo pan redirect NAI
      localStorage.removeItem("aurum_token");
      localStorage.removeItem("aurum_user");
      
      // Optional: dispatch custom event ke component sambhade
      window.dispatchEvent(new CustomEvent("auth:logout"));
    }
    return Promise.reject(err);
  }
);

export default api;