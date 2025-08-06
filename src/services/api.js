import axios from "axios";

// Get the backend URL from environment variables, defaulting to localhost
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Important: This allows cookies to be sent and received
});

// Flag to prevent multiple token refresh requests
let isRefreshing = false;
// Array to hold all the requests that are waiting for token refresh
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Any status code that lie within the range of 2xx cause this function to trigger
    return response;
  },
  async (error) => {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    const originalRequest = error.config;

    // Check if the error is 401, not a retry attempt, and not the refresh token endpoint itself
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      originalRequest.url !== "/auth/refresh-token"
    ) {
      if (isRefreshing) {
        // If token is already being refreshed, queue the original request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => {
            // originalRequest.headers['Authorization'] = 'Bearer ' + token; // If using header-based tokens
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true; // Mark as retried
      isRefreshing = true;

      try {
        // const { data } = await apiClient.post("/auth/refresh-token"); // data was unused
        await apiClient.post("/auth/refresh-token"); // Call refresh token endpoint
        // Assuming the new access token is handled by httpOnly cookie automatically by the browser
        // If the server sent back the token in the response body, you'd set it here.

        processQueue(null, null); // Process queued requests - token not explicitly passed as it's a cookie
        isRefreshing = false;
        // Retry the original request with the new token (browser should send new cookie)
        return apiClient(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        processQueue(refreshError, null); // Reject queued requests
        // Handle refresh token failure (e.g., redirect to login, clear user data)
        console.error(
          "Session expired or refresh failed. Logging out.",
          refreshError
        );
        // Here you would typically trigger a logout action from your AuthContext
        // For now, we'll just reject the promise.
        // Example: authContext.logout();
        // window.location.href = '/login'; // Or redirect
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

// --- Authentication API calls ---

export const loginUser = async (credentials) => {
  try {
    const response = await apiClient.post("/auth/login", credentials);
    return response.data; // { success: true, user: {...}, message: "..." }
  } catch (error) {
    console.error("Login API error:", error.response?.data || error.message);
    throw error.response?.data || error;
  }
};

export const signupUser = async (userData) => {
  try {
    // userData should include: username, fullName, email, password
    const response = await apiClient.post("/auth/register", userData);
    return response.data; // { success: true, user: {...}, message: "..." }
  } catch (error) {
    console.error("Signup API error:", error.response?.data || error.message);
    throw error.response?.data || error; // Throw the error object from axios response
  }
};

export const logoutUser = async () => {
  try {
    const response = await apiClient.post("/auth/logout");
    return response.data; // { success: true, message: "..." }
  } catch (error) {
    console.error("Logout API error:", error.response?.data || error.message);
    throw error.response?.data || error;
  }
};

// Example of a protected route call (if you have one)
export const fetchProtectedData = async () => {
  try {
    const response = await apiClient.get("/protected-data"); // Example endpoint
    return response.data;
  } catch (error) {
    console.error(
      "Protected data API error:",
      error.response?.data || error.message
    );
    throw error.response?.data || error;
  }
};

export default apiClient;
