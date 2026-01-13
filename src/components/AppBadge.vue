<template>
  <span :class="badgeClasses">
    <slot></slot>
  </span>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  status: {
    type: String,
    validator: (value) => ['HADIR', 'IZIN', 'SAKIT', 'ALPHA', 'default'].includes(value),
  },
  variant: {
    type: String,
    default: 'default',
  },
});

const badgeClasses = computed(() => {
  const base = 'inline-block px-2 py-1 text-xs font-semibold rounded-full';
  
  // Status colors
  if (props.status === 'HADIR') {
    return `${base} bg-green-100 text-green-800`;
  }
  if (props.status === 'IZIN') {
    return `${base} bg-yellow-100 text-yellow-800`;
  }
  if (props.status === 'SAKIT') {
    return `${base} bg-blue-100 text-blue-800`;
  }
  if (props.status === 'ALPHA') {
    return `${base} bg-red-100 text-red-800`;
  }
  
  // Default
  return `${base} bg-gray-100 text-gray-800`;
});
</script>
