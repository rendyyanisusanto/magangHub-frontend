<template>
  <div :class="cardClasses">
    <div v-if="$slots.header" class="border-b border-gray-200 pb-3 mb-3">
      <slot name="header"></slot>
    </div>
    <slot></slot>
    <div v-if="$slots.footer" class="border-t border-gray-200 pt-3 mt-3">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  padding: {
    type: String,
    default: 'normal',
    validator: (value) => ['none', 'sm', 'normal', 'lg'].includes(value),
  },
  clickable: {
    type: Boolean,
    default: false,
  },
});

const cardClasses = computed(() => {
  const classes = ['card'];
  
  // Padding
  if (props.padding === 'none') classes.push('p-0');
  if (props.padding === 'sm') classes.push('p-2');
  if (props.padding === 'lg') classes.push('p-6');
  
  // Clickable
  if (props.clickable) classes.push('cursor-pointer hover:shadow-md transition-shadow');
  
  return classes.join(' ');
});
</script>
