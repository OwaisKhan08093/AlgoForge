import API from "./adminApi";

export const getAllUsers = async (page = 1, limit = 10, search = "") => {
    const response = await API.get("/users", {
        params: {
            page,
            limit,
            search,
        },
    });

    return response.data;
};

export const toggleUserStatus = async (id) => {
    const response = await API.put(`/users/${id}/status`);
    return response.data;
};

export const deleteUser = async (id) => {
    const response = await API.delete(`/users/${id}`);
    return response.data;
};

export const getUser = async (id) => {
    const response = await API.get(`/users/${id}`);
    return response.data;
};
