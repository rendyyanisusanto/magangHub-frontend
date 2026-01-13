<template>
  <AppLayout>
    <div>
      <h2 class="text-2xl font-bold text-gray-900 mb-6">Catatan Pembimbing</h2>

      <EmptyState
        icon="📋"
        title="Fitur dalam pengembangan"
        description="Catatan dari pembimbing akan ditampilkan di sini"
      />
    </div>
  </AppLayout>
</template>

<script setup>
import AppLayout from '../../layouts/AppLayout.vue';
import EmptyState from '../../components/EmptyState.vue';
</script>
