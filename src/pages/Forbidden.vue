<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <AppCard class="max-w-md w-full text-center">
      <div class="text-6xl mb-4">🚫</div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Access Forbidden</h1>
      <p class="text-gray-600 mb-4">Anda tidak memiliki akses ke halaman ini.</p>
      <AppButton @click="$router.push('/')">Kembali</AppButton>
    </AppCard>
  </div>
</template>

<script setup>
import AppCard from '../components/AppCard.vue';
import AppButton from '../components/AppButton.vue';
</script>
