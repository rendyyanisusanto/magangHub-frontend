<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <AppCard class="max-w-md w-full text-center">
      <div class="text-6xl mb-4">404</div>
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
      <p class="text-gray-600 mb-4">Halaman yang Anda cari tidak ditemukan.</p>
      <AppButton @click="$router.push('/')">Kembali ke Beranda</AppButton>
    </AppCard>
  </div>
</template>

<script setup>
import AppCard from '../components/AppCard.vue';
import AppButton from '../components/AppButton.vue';
</script>
