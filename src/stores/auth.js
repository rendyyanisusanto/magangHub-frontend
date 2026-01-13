/**
 * Auth Store
 * Manages authentication state
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authService } from '../services/auth.service';
import { storage } from '../utils/storage';

export const useAuthStore = defineStore('auth', () => {
    // State
    const user = ref(null);
    const accessToken = ref(null);
    const refreshToken = ref(null);

    // Getters
    const isAuthenticated = computed(() => !!accessToken.value);
    const userRole = computed(() => user.value?.role || null);
    const userName = computed(() => user.value?.name || '');

    // Actions
    async function login(username, password) {
        try {
            const response = await authService.login(username, password);

            if (response.success) {
                // Set state
                user.value = response.data.user;
                accessToken.value = response.data.accessToken;
                refreshToken.value = response.data.refreshToken;

                // Persist to localStorage
                storage.setUser(response.data.user);
                storage.setAccessToken(response.data.accessToken);
                storage.setRefreshToken(response.data.refreshToken);

                return response;
            }
            throw new Error(response.message || 'Login failed');
        } catch (error) {
            throw error;
        }
    }

    async function logout() {
        try {
            await authService.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // Clear state
            user.value = null;
            accessToken.value = null;
            refreshToken.value = null;

            // Clear localStorage
            storage.clearAuth();
        }
    }

    function loadFromStorage() {
        const storedUser = storage.getUser();
        const storedAccessToken = storage.getAccessToken();
        const storedRefreshToken = storage.getRefreshToken();

        if (storedUser && storedAccessToken) {
            user.value = storedUser;
            accessToken.value = storedAccessToken;
            refreshToken.value = storedRefreshToken;
        }
    }

    // Initialize from localStorage
    loadFromStorage();

    return {
        // State
        user,
        accessToken,
        refreshToken,
        // Getters
        isAuthenticated,
        userRole,
        userName,
        // Actions
        login,
        logout,
        loadFromStorage,
    };
});
