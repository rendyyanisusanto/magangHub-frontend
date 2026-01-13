<template>
  <AppLayout>
    <div class="pb-24 flex justify-center">
      <div class="w-full max-w-3xl">
        <!-- Header -->
        <div class="flex items-center gap-4 mb-8">
          <button 
            @click="router.back()" 
            class="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center text-gray-600 hover:text-primary-600 hover:border-primary-200 hover:shadow-md transition-all duration-300 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h2 class="text-3xl font-bold text-gray-800 tracking-tight">Edit User</h2>
          </div>
        </div>

        <div v-if="loading" class="py-12 flex justify-center">
          <Loading text="Memuat data..." />
        </div>

        <form v-else @submit.prevent="handleSubmit">
          <div class="bg-white rounded-[2rem] shadow-xl shadow-gray-100 border border-gray-100 overflow-hidden relative">
            <div class="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-bl-[10rem] -mr-12 -mt-12 opacity-50 pointer-events-none"></div>

            <div class="p-8 md:p-10 space-y-8 relative z-10">
              
              <!-- Section 1: Data Akun -->
              <div class="space-y-6">
                <div class="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div class="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h3 class="text-lg font-bold text-gray-800">Informasi Akun</h3>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Name Field -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Nama Lengkap <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <input
                        v-model="formData.name"
                        type="text"
                        placeholder="Contoh: Budi Santoso"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.name }"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <p v-if="errors.name" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.name }}</p>
                  </div>

                  <!-- Email Field -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Email address <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <input
                        v-model="formData.email"
                        type="email"
                        placeholder="nama@email.com"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.email }"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p v-if="errors.email" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.email }}</p>
                  </div>

                  <!-- Username Field -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Username <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <input
                        v-model="formData.username"
                        type="text"
                        placeholder="username123"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.username }"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                      </svg>
                    </div>
                    <p v-if="errors.username" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.username }}</p>
                  </div>

                  <!-- Password Field (Optional for Edit) -->
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Password Baru <span class="text-gray-400 text-xs">(Kosongkan jika tidak ingin mengubah)</span>
                    </label>
                    <div class="relative">
                      <input
                        v-model="formData.password"
                        type="password"
                        placeholder="******"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.password }"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <p v-if="errors.password" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.password }}</p>
                  </div>

                  <!-- Confirm Password Field -->
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Konfirmasi Password
                    </label>
                    <div class="relative">
                      <input
                        v-model="formData.confirmPassword"
                        type="password"
                        placeholder="******"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.confirmPassword }"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p v-if="errors.confirmPassword" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.confirmPassword }}</p>
                  </div>
                </div>
              </div>

              <!-- Section 2: Role & Status -->
              <div class="space-y-6 pt-2">
                <div class="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div class="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 class="text-lg font-bold text-gray-800">Akses & Status</h3>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Role Selection -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Role Pengguna <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <select
                        v-model="formData.role"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none font-medium"
                      >
                        <option value="SISWA">SISWA</option>
                        <option value="PEMBIMBING_SEKOLAH">PEMBIMBING SEKOLAH</option>
                        <option value="PEMBIMBING_INDUSTRI">PEMBIMBING INDUSTRI</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute right-4 top-4 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  <!-- Is Active Checkbox -->
                  <div class="md:col-span-2">
                    <label class="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer border border-gray-100 hover:border-primary-200 transition-colors">
                        <div class="relative flex items-center">
                            <input 
                              type="checkbox" 
                              v-model="formData.is_active"
                              class="w-5 h-5 text-primary-600 rounded focus:ring-primary-500 border-gray-300"
                            >
                        </div>
                        <div class="flex flex-col">
                            <span class="text-sm font-bold text-gray-800">Status Aktif</span>
                            <span class="text-xs text-gray-500">Pengguna dapat login jika status aktif</span>
                        </div>
                    </label>
                  </div>
                </div>
              </div>

              <!-- Error Box -->
              <div v-if="formError" class="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p class="text-sm text-red-700 font-medium">{{ formError }}</p>
              </div>

              <!-- Action Buttons -->
              <div class="flex gap-4 pt-4 border-t border-gray-50">
                <button
                  type="button"
                  @click="router.back()"
                  class="flex-1 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-3.5 rounded-xl transition-all shadow-sm"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  :disabled="submitting"
                  class="flex-[2] bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold py-3.5 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2"
                >
                  <svg v-if="submitting" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>{{ submitting ? 'Menyimpan...' : 'Update User' }}</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { usersService } from '../../services/users.service';
import AppLayout from '../../layouts/AppLayout.vue';
import Loading from '../../components/Loading.vue';

const router = useRouter();
const route = useRoute();

const userId = route.params.id;
const loading = ref(true);

const formData = ref({
  name: '',
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
  role: 'SISWA',
  is_active: true
});

const errors = ref({});
const formError = ref('');
const submitting = ref(false);

function validateForm() {
  errors.value = {};

  if (!formData.value.name) errors.value.name = 'Nama wajib diisi';
  if (!formData.value.email) errors.value.email = 'Email wajib diisi';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) errors.value.email = 'Format email tidak valid';
  
  if (!formData.value.username) errors.value.username = 'Username wajib diisi';
  else if (formData.value.username.length < 3) errors.value.username = 'Username minimal 3 karakter';
  else if (!/^[a-zA-Z0-9_]+$/.test(formData.value.username)) errors.value.username = 'Username hanya boleh huruf, angka, dan underscore';
  
  // Password validation (only if password is provided)
  if (formData.value.password) {
    if (formData.value.password.length < 6) errors.value.password = 'Password minimal 6 karakter';
    
    if (formData.value.password !== formData.value.confirmPassword) {
      errors.value.confirmPassword = 'Password tidak cocok';
    }
  }

  return Object.keys(errors.value).length === 0;
}

async function loadUser() {
  try {
    loading.value = true;
    const response = await usersService.getById(userId);
    const user = response.data;
    
    formData.value = {
      name: user.name,
      email: user.email,
      username: user.username,
      password: '',
      confirmPassword: '',
      role: user.role,
      is_active: user.is_active
    };
  } catch (error) {
    console.error('Error loading user:', error);
    formError.value = 'Gagal memuat data user';
  } finally {
    loading.value = false;
  }
}

async function handleSubmit() {
  if (!validateForm()) return;

  try {
    submitting.value = true;
    formError.value = '';

    const payload = {
      name: formData.value.name,
      email: formData.value.email,
      username: formData.value.username,
      role: formData.value.role,
      is_active: formData.value.is_active
    };

    // Only include password if it's provided
    if (formData.value.password) {
      payload.password = formData.value.password;
    }

    await usersService.update(userId, payload);
    router.push('/admin/users');
  } catch (error) {
    console.error('Error updating user:', error);
    formError.value = error.response?.data?.message || 'Gagal mengupdate user';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } finally {
    submitting.value = false;
  }
}

onMounted(() => {
  loadUser();
});
</script>
