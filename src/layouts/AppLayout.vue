<template>
  <div class="min-h-screen bg-gray-50 pb-24">
    <!-- Top Bar (Simplified/Transparent for Dashboard integration) -->
    <header v-if="!isDashboard" class="bg-white shadow-sm sticky top-0 z-30">
      <div class="px-4 py-3 flex items-center justify-between">
        <h1 class="text-lg font-bold text-gray-800">PrakerinHUB</h1>
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xs">
            {{ getInitials(authStore.userName) }}
          </div>
        </div>
      </div>
    </header>

    <!-- Content -->
    <main :class="['container mx-auto px-4 py-6', { 'pt-8': isDashboard, 'max-w-2xl': !isAdminPage }]">
      <slot></slot>
    </main>

    <!-- Bottom Navigation -->
    <nav class="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-200/50 pb-safe pt-2 px-6 flex justify-around items-center z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <button
        v-for="item in navItems"
        :key="item.name"
        @click="handleNavClick(item)"
        class="group flex flex-col items-center justify-center transition-all duration-300 relative"
        :class="[
          item.name === 'dashboard' 
            ? 'mb-8 -mt-8 w-16 h-16 rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/40 hover:scale-105 active:scale-95' 
            : 'py-2 px-4 rounded-2xl',
          !isActive(item.to) && item.name !== 'dashboard' ? 'text-gray-400 hover:text-gray-600' : '',
          isActive(item.to) && item.name !== 'dashboard' ? 'text-primary-600' : ''
        ]"
      >
        <!-- Active Indicator for non-dashboard items -->
        <!-- Removed indicator for now to keep it clean, or we can keep it for side items only -->
        
        <!-- Icons -->
        <div class="relative transition-transform duration-300" :class="[
          item.name !== 'dashboard' && 'group-active:scale-90',
          item.name !== 'dashboard' && isActive(item.to) ? '-translate-y-1 mb-1' : '',
          item.name !== 'dashboard' && !isActive(item.to) ? 'mb-1' : ''
        ]">
          <!-- Dashboard/Home Icon -->
          <svg v-if="item.name === 'dashboard'" xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>

          <!-- Profile Icon -->
          <svg v-if="item.name === 'profile'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" :fill="isActive(item.to) ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>

          <!-- Logout Icon -->
          <svg v-if="item.name === 'logout'" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </div>

        <span v-if="item.name !== 'dashboard'" class="text-[10px] font-bold tracking-wide transition-opacity duration-300" :class="isActive(item.to) ? 'opacity-100' : 'opacity-70'">
          {{ item.label }}
        </span>
      </button>
    </nav>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const isDashboard = computed(() => route.path.includes('dashboard'));
const isAdminPage = computed(() => route.path.startsWith('/admin'));

const navItems = computed(() => {
  const role = authStore.userRole;
  
  // Determine dashboard path based on role
  let dashboardPath = '/dashboard';
  if (role === 'SISWA') dashboardPath = '/siswa/dashboard';
  else if (role === 'PEMBIMBING_INDUSTRI') dashboardPath = '/pembimbing-industri/dashboard';
  else if (role === 'PEMBIMBING_SEKOLAH') dashboardPath = '/pembimbing-sekolah/dashboard';
  else if (role === 'ADMIN') dashboardPath = '/admin/dashboard';
  
  // Universal navigation for all roles
  return [
    { name: 'profile', to: '#', icon: 'user', label: 'Profile' },
    { name: 'dashboard', to: dashboardPath, icon: 'home', label: 'Home' },
    { name: 'logout', to: '#', icon: 'logout', label: 'Logout' },
  ];
});

function handleNavClick(item) {
  if (item.name === 'logout') {
    handleLogout();
  } else if (item.name === 'profile') {
    // TODO: Add profile page
    alert('Profile feature coming soon');
  } else {
    router.push(item.to);
  }
}

async function handleLogout() {
  await authStore.logout();
  router.push('/login');
}

function isActive(path) {
  // Exact match for dashboard to avoid active state on sub-routes if needed, 
  // currently simply using startsWith is okay but for 'dashboard' vs 'jurnal' it's fine.
  if (path.endsWith('dashboard') && route.path !== path) return false;
  return route.path.startsWith(path);
}

function getInitials(name) {
  if (!name) return 'U';
  return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}
</script>

<style scoped>
.pb-safe {
  padding-bottom: env(safe-area-inset-bottom, 20px);
}
</style>
