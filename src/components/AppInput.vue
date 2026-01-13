<template>
  <div class="mb-5">
    <label v-if="label" :for="id" class="block text-sm font-semibold text-gray-700 mb-2 ml-1">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>
    <div class="relative">
      <div v-if="icon" class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
        <slot name="icon">
          <!-- Default fallback if needed, but slot is preferred -->
          <i :class="icon"></i>
        </slot>
      </div>
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :class="[inputClasses, icon ? 'pl-10' : 'px-4']"
      />
    </div>
    <p v-if="error" class="mt-1 text-xs text-red-600 ml-1 flex items-center">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
      </svg>
      {{ error }}
    </p>
    <p v-else-if="hint" class="mt-1 text-xs text-gray-500 ml-1">{{ hint }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  id: String,
  label: String,
  type: {
    type: String,
    default: 'text',
  },
  modelValue: [String, Number],
  placeholder: String,
  disabled: Boolean,
  required: Boolean,
  error: String,
  hint: String,
  icon: String, // Class name for icon (e.g. from a library) or just triggers slot usage logic
});

defineEmits(['update:modelValue']);

const inputClasses = computed(() => {
  const base = 'input';
  const errorClass = props.error ? 'border-red-500 focus:ring-red-500' : '';
  const disabledClass = props.disabled ? 'bg-gray-100 cursor-not-allowed' : '';
  return `${base} ${errorClass} ${disabledClass}`;
});
</script>
