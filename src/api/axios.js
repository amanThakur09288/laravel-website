// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL,
//   timeout: 10000,
//   headers: {
//     Accept: "application/json",
//     "Content-Type": "application/json",
//   },
// });

// api.interceptors.request.use(
//   (config) => {
//     console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
//     return config;
//   },
//   (error) => {
//     console.error("Request Error:", error);
//     return Promise.reject(error);
//   },
// );

// api.interceptors.response.use(
//   (response) => {
//     console.log(`API Response: ${response.status} ${response.config.url}`);
//     return response;
//   },
//   (error) => {
//     if (error.response) {
//       console.error("API Error:", {
//         status: error.response.status,
//         url: error.config?.url,
//         data: error.response.data,
//       });
//     } else if (error.request) {
//       console.error("Network Error: Server did not respond.");
//     } else {
//       console.error("Axios Error:", error.message);
//     }
//     return Promise.reject(error);
//   },
// );

// export default api;

// import axios from "axios";

// const apiBaseURL = import.meta.env.VITE_API_BASE_URL;

// const api = axios.create({
//   baseURL: apiBaseURL,
//   timeout: 15000,
//   withCredentials: true,
//   withXSRFToken: true,
//   headers: {
//     Accept: "application/json",
//     "Content-Type": "application/json",
//     "X-Requested-With": "XMLHttpRequest",
//   },
// });

// export const getCsrfCookie = async () => {
//   const apiOrigin = new URL(apiBaseURL).origin;

//   return axios.get(`${apiOrigin}/sanctum/csrf-cookie`, {
//     withCredentials: true,
//     withXSRFToken: true,
//     headers: {
//       Accept: "application/json",
//       "X-Requested-With": "XMLHttpRequest",
//     },
//   });
// };

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response) {
//       console.error("API Error:", {
//         status: error.response.status,
//         url: error.config?.url,
//         data: error.response.data,
//       });
//     } else {
//       console.error("Network/API Error:", error.message);
//     }

//     return Promise.reject(error);
//   },
// );

// export default api;

import axios from "axios";

const api = axios.create({
  // Live: https://api.networx256.com/api   Local: http://localhost:8000/api
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

// Called once before login. It gives the browser the CSRF cookie.
// (Uses /api/csrf-cookie because the live host blocks /sanctum/csrf-cookie.)
export const getCsrfCookie = () => api.get("/csrf-cookie");

// The live host turns PUT/PATCH/DELETE into GET, so they are sent as POST.
// Laravel reads the real method from the X-HTTP-Method-Override header.
api.interceptors.request.use((config) => {
  const method = config.method?.toLowerCase();

  if (["put", "patch", "delete"].includes(method)) {
    config.headers["X-HTTP-Method-Override"] = method.toUpperCase();
    config.method = "post";
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error("API Error:", {
        status: error.response.status,
        url: error.config?.url,
        data: error.response.data,
      });
    } else {
      console.error("Network/API Error:", error.message);
    }

    return Promise.reject(error);
  },
);

export default api;
