import apiClient from './api';

/**
 * Buku Monitoring Service
 * Handles monitoring book/notes API calls for Pembimbing Sekolah
 */
const API_URL = '/buku-monitoring';

export const bukuMonitoringService = {
    async getMyMonitoring() {
        const response = await apiClient.get(`${API_URL}/me`);
        return response.data;
    },

    async getMonitoringByStudent(studentId) {
        const response = await apiClient.get(`${API_URL}/student/${studentId}`);
        return response.data;
    },

    async createMonitoring(data) {
        const response = await apiClient.post(API_URL, data);
        return response.data;
    },

    async updateMonitoring(id, data) {
        const response = await apiClient.put(`${API_URL}/${id}`, data);
        return response.data;
    },

    async deleteMonitoring(id) {
        const response = await apiClient.delete(`${API_URL}/${id}`);
        return response.data;
    },
};
