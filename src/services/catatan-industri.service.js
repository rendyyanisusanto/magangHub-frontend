import apiClient from './api';

/**
 * Catatan Industri Service
 * Handles industry supervisor notes API calls
 */
const API_URL = '/catatan-industri';

export const catatanIndustriService = {
    async getMyCatatan() {
        const response = await apiClient.get(`${API_URL}/me`);
        return response.data;
    },

    async getCatatanByStudent(studentId) {
        const response = await apiClient.get(`${API_URL}/student/${studentId}`);
        return response.data;
    },

    async createCatatan(data, photoFile = null) {
        const formData = new FormData();
        formData.append('siswa_id', data.siswa_id);
        formData.append('tanggal', data.tanggal);
        formData.append('catatan', data.catatan);

        if (photoFile) {
            formData.append('foto', photoFile);
        }

        const response = await apiClient.post(API_URL, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    async updateCatatan(id, data, photoFile = null) {
        const formData = new FormData();
        formData.append('catatan', data.catatan);

        if (photoFile) {
            formData.append('foto', photoFile);
        }

        const response = await apiClient.put(`${API_URL}/${id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    async deleteCatatan(id) {
        const response = await apiClient.delete(`${API_URL}/${id}`);
        return response.data;
    },
};
