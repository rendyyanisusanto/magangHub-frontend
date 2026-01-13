/**
 * Vue Router Configuration
 * Includes route guards for authentication and role-based access
 */

import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes = [
    {
        path: '/login',
        name: 'Login',
        component: () => import('../pages/auth/Login.vue'),
        meta: { requiresAuth: false, layout: 'auth' },
    },
    {
        path: '/',
        name: 'Home',
        redirect: (to) => {
            // This will be handled by beforeEach guard
            // If not authenticated, will redirect to /login
            // If authenticated, will redirect based on role
            return '/login';
        },
        meta: { requiresAuth: false },
    },
    // SISWA Routes
    {
        path: '/siswa/dashboard',
        name: 'SiswaDashboard',
        component: () => import('../pages/siswa/Dashboard.vue'),
        meta: { requiresAuth: true, roles: ['SISWA'] },
    },
    {
        path: '/siswa/jurnal',
        name: 'SiswaJurnalList',
        component: () => import('../pages/siswa/JurnalList.vue'),
        meta: { requiresAuth: true, roles: ['SISWA'] },
    },
    {
        path: '/siswa/jurnal/create',
        name: 'SiswaJurnalCreate',
        component: () => import('../pages/siswa/JurnalForm.vue'),
        meta: { requiresAuth: true, roles: ['SISWA'] },
    },
    {
        path: '/siswa/jurnal/:id/edit',
        name: 'SiswaJurnalEdit',
        component: () => import('../pages/siswa/JurnalForm.vue'),
        meta: { requiresAuth: true, roles: ['SISWA'] },
    },
    {
        path: '/siswa/catatan',
        name: 'SiswaCatatan',
        component: () => import('../pages/siswa/Catatan.vue'),
        meta: { requiresAuth: true, roles: ['SISWA'] },
    },
    // PEMBIMBING INDUSTRI Routes
    {
        path: '/pembimbing-industri/dashboard',
        name: 'PembimbingIndustriDashboard',
        component: () => import('../pages/pembimbing-industri/Dashboard.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_INDUSTRI'] },
    },
    {
        path: '/pembimbing-industri/students',
        name: 'PembimbingIndustriStudentList',
        component: () => import('../pages/pembimbing-industri/StudentList.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_INDUSTRI'] },
    },
    {
        path: '/pembimbing-industri/absensi',
        name: 'PembimbingIndustriAbsensiList',
        component: () => import('../pages/pembimbing-industri/AbsensiList.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_INDUSTRI'] },
    },
    {
        path: '/pembimbing-industri/absensi/create',
        name: 'PembimbingIndustriAbsensiCreate',
        component: () => import('../pages/pembimbing-industri/AbsensiForm.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_INDUSTRI'] },
    },
    {
        path: '/pembimbing-industri/catatan',
        name: 'PembimbingIndustriCatatanList',
        component: () => import('../pages/pembimbing-industri/CatatanList.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_INDUSTRI'] },
    },
    {
        path: '/pembimbing-industri/catatan/create',
        name: 'PembimbingIndustriCatatanCreate',
        component: () => import('../pages/pembimbing-industri/CatatanForm.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_INDUSTRI'] },
    },

    // PEMBIMBING SEKOLAH Routes
    {
        path: '/pembimbing-sekolah/dashboard',
        name: 'PembimbingSekolahDashboard',
        component: () => import('../pages/pembimbing-sekolah/Dashboard.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_SEKOLAH'] },
    },
    {
        path: '/pembimbing-sekolah/students',
        name: 'PembimbingSekolahStudentList',
        component: () => import('../pages/pembimbing-sekolah/StudentList.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_SEKOLAH'] },
    },
    {
        path: '/pembimbing-sekolah/monitoring',
        name: 'PembimbingSekolahMonitoringList',
        component: () => import('../pages/pembimbing-sekolah/MonitoringList.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_SEKOLAH'] },
    },
    {
        path: '/pembimbing-sekolah/monitoring/create',
        name: 'PembimbingSekolahMonitoringCreate',
        component: () => import('../pages/pembimbing-sekolah/MonitoringForm.vue'),
        meta: { requiresAuth: true, roles: ['PEMBIMBING_SEKOLAH'] },
    },

    // ADMIN Routes
    {
        path: '/admin/dashboard',
        name: 'AdminDashboard',
        component: () => import('../pages/admin/Dashboard.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/users',
        name: 'AdminUserList',
        component: () => import('../pages/admin/UserList.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/students',
        name: 'AdminStudentList',
        component: () => import('../pages/admin/StudentList.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/students/create',
        name: 'AdminStudentCreate',
        component: () => import('../pages/admin/StudentCreate.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/students/edit/:id',
        name: 'AdminStudentEdit',
        component: () => import('../pages/admin/StudentEdit.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/industri',
        name: 'AdminIndustriList',
        component: () => import('../pages/admin/IndustriList.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/pembimbing',
        name: 'AdminPembimbingList',
        component: () => import('../pages/admin/PembimbingList.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/users/create',
        name: 'AdminUserCreate',
        component: () => import('../pages/admin/UserCreate.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/industri/create',
        name: 'AdminIndustriCreate',
        component: () => import('../pages/admin/IndustriCreate.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/industri/edit/:id',
        name: 'AdminIndustriEdit',
        component: () => import('../pages/admin/IndustriList.vue'), // Temporary fallback until Edit page created
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/users/edit/:id',
        name: 'AdminUserEdit',
        component: () => import('../pages/admin/UserEdit.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/kelas',
        name: 'AdminKelasList',
        component: () => import('../pages/admin/KelasList.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/kelas/create',
        name: 'AdminKelasCreate',
        component: () => import('../pages/admin/KelasForm.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/admin/kelas/edit/:id',
        name: 'AdminKelasEdit',
        component: () => import('../pages/admin/KelasForm.vue'),
        meta: { requiresAuth: true, roles: ['ADMIN'] },
    },
    {
        path: '/forbidden',
        name: 'Forbidden',
        component: () => import('../pages/Forbidden.vue'),
        meta: { requiresAuth: false },
    },
    // 404
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('../pages/NotFound.vue'),
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

// Navigation guard
router.beforeEach((to, from, next) => {
    const authStore = useAuthStore();
    const requiresAuth = to.meta.requiresAuth !== false;
    const allowedRoles = to.meta.roles || [];

    // Handle root path - redirect based on authentication
    if (to.path === '/' || to.name === 'Home') {
        if (authStore.isAuthenticated) {
            const role = authStore.userRole;
            if (role === 'SISWA') return next('/siswa/dashboard');
            if (role === 'PEMBIMBING_INDUSTRI') return next('/pembimbing-industri/dashboard');
            if (role === 'PEMBIMBING_SEKOLAH') return next('/pembimbing-sekolah/dashboard');
            if (role === 'ADMIN') return next('/admin/dashboard');
        }
        return next('/login');
    }

    // Check authentication
    if (requiresAuth && !authStore.isAuthenticated) {
        return next('/login');
    }

    // If going to login while authenticated, redirect based on role
    if (to.path === '/login' && authStore.isAuthenticated) {
        const role = authStore.userRole;
        if (role === 'SISWA') return next('/siswa/dashboard');
        if (role === 'PEMBIMBING_INDUSTRI') return next('/pembimbing-industri/dashboard');
        if (role === 'PEMBIMBING_SEKOLAH') return next('/pembimbing-sekolah/dashboard');
        if (role === 'ADMIN') return next('/admin/dashboard');
    }

    // Check role-based access
    if (requiresAuth && allowedRoles.length > 0) {
        const userRole = authStore.userRole;
        if (!allowedRoles.includes(userRole)) {
            return next('/forbidden');
        }
    }

    next();
});

export default router;
