import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/admin",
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



export default API;
