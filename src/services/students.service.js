import apiClient from './api';

/**
 * Students Service (for Pembimbing Industri)
 * Handles student-related API calls for supervisors
 */
export const studentsService = {
    /**
     * Get all students assigned to current pembimbing industri
     */
    async getMyStudents() {
        const response = await apiClient.get('/students/my-students');
        return response.data;
    },

    /**
     * Get detailed information about a specific student
     */
    async getStudentDetail(id) {
        const response = await apiClient.get(`/students/${id}`);
        return response.data;
    },

    /**
     * Get journals for a specific student
     */
    async getStudentJurnal(studentId) {
        const response = await apiClient.get(`/jurnal/student/${studentId}`);
        return response.data;
    },

    /**
     * Get all students (for admin)
     */
    async getAll() {
        const response = await apiClient.get('/students');
        return response.data;
    },

    /**
     * Delete a student (for admin)
     */
    async delete(id) {
        const response = await apiClient.delete(`/students/${id}`);
        return response.data;
    },

    /**
     * Create a new student (for admin)
     */
    async create(data) {
        const response = await apiClient.post('/students', data);
        return response.data;
    },

    /**
     * Update a student (for admin)
     */
    async update(id, data) {
        const response = await apiClient.put(`/students/${id}`, data);
        return response.data;
    }
};
