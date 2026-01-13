/**
 * Kelas Service
 * API calls for kelas management
 */

import api from './api';

export const kelasService = {
    // Get all kelas
    async getAll() {
        const response = await api.get('/kelas');
        return response.data;
    },

    // Get kelas by ID
    async getById(id) {
        const response = await api.get(`/kelas/${id}`);
        return response.data;
    },

    // Create new kelas
    async create(data) {
        const response = await api.post('/kelas', data);
        return response.data;
    },

    // Update kelas
    async update(id, data) {
        const response = await api.put(`/kelas/${id}`, data);
        return response.data;
    },

    // Delete kelas
    async delete(id) {
        const response = await api.delete(`/kelas/${id}`);
        return response.data;
    }
};
