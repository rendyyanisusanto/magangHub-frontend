/**
 * Authentication Service
 * API calls for auth endpoints
 */

import api from './api';

export const authService = {
    /**
     * Login user
     */
    async login(username, password) {
        const response = await api.post('/auth/login', { username, password });
        return response.data;
    },

    /**
     * Logout user
     */
    async logout() {
        const response = await api.post('/auth/logout');
        return response.data;
    },

    /**
     * Refresh access token
     */
    async refreshToken(refreshToken) {
        const response = await api.post('/auth/refresh', { refreshToken });
        return response.data;
    },
};
