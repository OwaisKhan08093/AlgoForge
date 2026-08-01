import axios from "axios";

const API = axios.create({
    baseURL: "https://dsa-crash-course-backend.onrender.com/api/admin",
});

// Automatically send JWT token
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export const getDashboardStats = async () => {
    const response = await API.get("/dashboard");
    return response.data;
};

export const getActiveSessions = async (search = "") => {
    const response = await API.get(`/active-sessions?search=${search}`);

    return response.data;
};

export const forceLogout = async (sessionId) => {
    const response = await API.put(`/force-logout/${sessionId}`);

    return response.data;
};


export default API;
