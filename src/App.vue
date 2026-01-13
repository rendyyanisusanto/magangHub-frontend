<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from './stores/auth';

const authStore = useAuthStore();

// Load auth state from localStorage on app mount
onMounted(() => {
  authStore.loadFromStorage();
});
</script>
