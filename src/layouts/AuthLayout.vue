<template>
  <div class="min-h-screen flex items-center justify-center bg-[#F0F2F5] px-4 relative overflow-hidden">
    <!-- Decorative background elements -->
    <div class="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-primary-600 to-primary-800 rounded-b-[40px] shadow-lg"></div>
    <div class="absolute top-[-50px] left-[-50px] w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
    <div class="absolute top-20 right-[-20px] w-60 h-60 bg-white opacity-5 rounded-full blur-3xl"></div>
    
    <div class="w-full relative z-10">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
// Simple auth layout - clean centered design
</script>
