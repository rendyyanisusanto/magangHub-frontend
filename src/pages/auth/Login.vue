<template>
  <AuthLayout>
    <div class="w-full max-w-md transform transition-all duration-300 hover:scale-[1.01]">
      <!-- Header Section -->
      <div class="text-center mb-8 mt-8">
        <div class="inline-flex items-center justify-center w-20 h-20 mb-4">
          <img src="/logo.png" alt="Logo PrakerinHUB" class="w-full h-full object-contain drop-shadow-2xl" />
        </div>
        <h1 class="text-3xl font-bold text-white mb-1 tracking-tight drop-shadow-md">PrakerinHUB</h1>
        <p class="text-blue-100 font-medium tracking-wide">Sistem Informasi PKL SMK</p>
      </div>

      <!-- Login Card -->
      <div class="bg-white rounded-3xl shadow-2xl p-8 border border-white/50 backdrop-blur-sm relative overflow-hidden">
        <!-- Shine effect -->
        <div class="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-primary-100 rounded-full blur-3xl opacity-50"></div>

        <h2 class="text-xl font-bold text-gray-800 mb-6 relative z-10 text-center tracking-wide">Silakan Login</h2>

        <form @submit.prevent="handleLogin" class="relative z-10">
          <AppInput
            v-model="form.username"
            type="text"
            label="Username"
            placeholder="Masukkan username"
            required
            :error="errors.username"
            icon="ri-user-line"
          >
            <template #icon>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </template>
          </AppInput>

          <AppInput
            v-model="form.password"
            type="password"
            label="Password"
            placeholder="Masukkan password"
            required
            :error="errors.password"
            icon="ri-lock-line"
          >
            <template #icon>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </template>
          </AppInput>

          <div v-if="errors.general" class="mb-5 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            <p class="text-sm text-red-600 font-medium">{{ errors.general }}</p>
          </div>

          <div class="flex items-center justify-end mb-8">
            <a href="#" class="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">Lupa Password?</a>
          </div>

          <AppButton
            type="submit"
            variant="primary"
            size="lg"
            full-width
            :loading="loading"
            class="bg-gradient-to-r from-primary-600 to-blue-500 hover:from-primary-700 hover:to-blue-600 shadow-xl shadow-primary-500/40 border-none rounded-xl py-4 text-base font-bold tracking-wider text-white transform transition-all duration-200 active:scale-[0.98]"
          >
            {{ loading ? 'MEMPROSES...' : 'MASUK SEKARANG' }}
          </AppButton>
        </form>
      </div>
      
      <!-- Footer -->
      <div class="text-center mt-8 text-sm text-gray-500">
        &copy; 2024 PrakerinHUB. Versi 1.0.0
      </div>
    </div>
  </AuthLayout>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import AuthLayout from '../../layouts/AuthLayout.vue';
import AppInput from '../../components/AppInput.vue';
import AppButton from '../../components/AppButton.vue';

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  username: '',
  password: '',
});

const errors = ref({
  username: '',
  password: '',
  general: '',
});

const loading = ref(false);

async function handleLogin() {
  // Clear errors
  errors.value = { username: '', password: '', general: '' };
  
  if (!form.value.username) {
    errors.value.username = 'Username wajib diisi';
    return;
  }
  
  if (!form.value.password) {
    errors.value.password = 'Password wajib diisi';
    return;
  }
  
  loading.value = true;
  
  try {
    await authStore.login(form.value.username, form.value.password);
    
    // Redirect based on role
    const role = authStore.userRole;
    if (role === 'SISWA') {
      router.push('/siswa/dashboard');
    } else if (role === 'PEMBIMBING_INDUSTRI') {
      router.push('/pembimbing-industri/dashboard');
    } else if (role === 'PEMBIMBING_SEKOLAH') {
      router.push('/pembimbing-sekolah/dashboard');
    } else if (role === 'ADMIN') {
      router.push('/admin/dashboard');
    }
  } catch (error) {
    console.error('Login error:', error);
    errors.value.general = error.response?.data?.message || 'Login gagal. Periksa username dan password.';
  } finally {
    loading.value = false;
  }
}
</script>
