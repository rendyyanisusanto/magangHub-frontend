import apiClient from './api';

/**
 * Absensi Service
 * Handles attendance-related API calls for Pembimbing Industri
 */
export const absensiService = {
    /**
     * Get attendance records for a specific student
     */
    async getStudentAbsensi(studentId) {
        const response = await apiClient.get(`/absensi/student/${studentId}`);
        return response.data;
    },

    /**
     * Get all attendance records created by current pembimbing
     */
    async getMyAbsensiRecords() {
        const response = await apiClient.get('/absensi/me');
        return response.data;
    },

    /**
     * Create new attendance record
     * @param {Object} data - { siswa_id, tanggal, status, keterangan }
     * status: 'HADIR', 'IZIN', 'SAKIT', 'ALPHA'
     */
    async createAbsensi(data) {
        const response = await apiClient.post('/absensi', data);
        return response.data;
    },

    /**
     * Update attendance record
     */
    async updateAbsensi(id, data) {
        const response = await apiClient.put(`/absensi/${id}`, data);
        return response.data;
    },

    /**
     * Delete attendance record
     */
    async deleteAbsensi(id) {
        const response = await apiClient.delete(`/absensi/${id}`);
        return response.data;
    }
};
