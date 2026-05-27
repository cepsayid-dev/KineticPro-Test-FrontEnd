import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const getErrorMessage = (error) => {
    if (error.response?.data) {
        return error.response.data.message || error.response.data || error.message;
    }
    return error.message || "An unknown error occurred";
};

// Create axios instance with default config
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Add token to requests if it exists
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authService = {
    // Register a new user
    register: async (userData) => {
        try {
            const response = await apiClient.post("/auth/register", userData);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    // Login user
    login: async (credentials) => {
        try {
            const response = await apiClient.post("/auth/login", credentials);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    // Get user profile
    getProfile: async () => {
        try {
            const response = await apiClient.get("/auth/profile");
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    // Get user's posts
    getUserPosts: async (userId) => {
        try {
            const response = await apiClient.get(`/posts/user/${userId}`);
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },

    // Verify token
    verifyToken: async (token) => {
        try {
            const response = await apiClient.post("/auth/verify", { token });
            return response.data;
        } catch (error) {
            throw getErrorMessage(error);
        }
    },
};

export default apiClient;
