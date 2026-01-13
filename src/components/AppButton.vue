<template>
  <button 
    :class="buttonClasses"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
    :type="type"
  >
    <span v-if="loading" class="inline-block animate-spin mr-2">⟳</span>
    <slot></slot>
  </button>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'danger', 'success'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  fullWidth: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'button',
  },
});

defineEmits(['click']);

const buttonClasses = computed(() => {
  const classes = ['btn'];
  
  // Variant
  classes.push(`btn-${props.variant}`);
  
  // Size
  if (props.size === 'sm') classes.push('px-3 py-1.5 text-sm');
  if (props.size === 'md') classes.push('px-4 py-2');
  if (props.size === 'lg') classes.push('px-6 py-3 text-lg');
  
  // Full width
  if (props.fullWidth) classes.push('w-full');
  
  // Disabled
  if (props.disabled || props.loading) classes.push('opacity-50 cursor-not-allowed');
  
  return classes.join(' ');
});
</script>
