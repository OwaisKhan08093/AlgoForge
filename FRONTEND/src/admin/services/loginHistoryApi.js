import API from "./adminApi";

export const getLoginHistory = async (page = 1, limit = 10, search = "") => {
    const response = await API.get("/login-history", {
        params: {
            page,
            limit,
            search,
        },
    });

    return response.data;
};