/**
 * Jurnal Service
 * API calls for jurnal endpoints
 */

import api from './api';

export const jurnalService = {
    /**
     * Get my jurnal (SISWA)
     */
    async getMyJurnal() {
        const response = await api.get('/jurnal/me');
        return response.data;
    },

    /**
     * Create jurnal with photo
     */
    async createJurnal(data, foto) {
        const formData = new FormData();
        formData.append('tanggal', data.tanggal);
        formData.append('judul', data.judul);
        formData.append('deskripsi', data.deskripsi);
        if (foto) {
            formData.append('foto', foto);
        }

        const response = await api.post('/jurnal', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    /**
     * Update jurnal
     */
    async updateJurnal(id, data, foto) {
        const formData = new FormData();
        formData.append('tanggal', data.tanggal);
        formData.append('judul', data.judul);
        formData.append('deskripsi', data.deskripsi);
        if (foto) {
            formData.append('foto', foto);
        }

        const response = await api.put(`/jurnal/${id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    /**
     * Delete jurnal
     */
    async deleteJurnal(id) {
        const response = await api.delete(`/jurnal/${id}`);
        return response.data;
    },

    /**
     * Get student jurnal (for PEMBIMBING)
     */
    async getStudentJurnal(studentId) {
        const response = await api.get(`/jurnal/student/${studentId}`);
        return response.data;
    },
};
