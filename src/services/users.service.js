import apiClient from './api';

/**
 * Users Service (Admin)
 */
const API_URL = '/users';

export const usersService = {
    async getAll() {
        const response = await apiClient.get(API_URL);
        return response.data;
    },

    async getById(id) {
        const response = await apiClient.get(`${API_URL}/${id}`);
        return response.data;
    },

    async create(data) {
        const response = await apiClient.post(API_URL, data);
        return response.data;
    },

    async update(id, data) {
        const response = await apiClient.put(`${API_URL}/${id}`, data);
        return response.data;
    },

    async delete(id) {
        const response = await apiClient.delete(`${API_URL}/${id}`);
        return response.data;
    },
};
