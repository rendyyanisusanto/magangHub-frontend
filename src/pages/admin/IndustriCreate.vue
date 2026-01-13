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
            <h2 class="text-3xl font-bold text-gray-800 tracking-tight">Tambah Industri</h2>
          </div>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="bg-white rounded-[2rem] shadow-xl shadow-gray-100 border border-gray-100 overflow-hidden relative">
            <div class="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-bl-[10rem] -mr-12 -mt-12 opacity-50 pointer-events-none"></div>

            <div class="p-8 md:p-10 space-y-8 relative z-10">
              
              <!-- Section 1: Profil Industri -->
              <div class="space-y-6">
                <div class="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div class="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 class="text-lg font-bold text-gray-800">Profil Industri</h3>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Nama Field -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Nama Industri <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <input
                        v-model="formData.nama"
                        type="text"
                        placeholder="Contoh: PT. Teknologi Maju"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.nama }"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <p v-if="errors.nama" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.nama }}</p>
                  </div>

                  <!-- Telepon Field -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Nomor Telepon <span class="text-gray-400 font-normal text-xs ml-1">(Opsional)</span>
                    </label>
                    <div class="relative">
                      <input
                        v-model="formData.telp"
                        type="tel"
                        placeholder="Contoh: 021-1234567"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.telp }"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                  </div>

                  <!-- Alamat Field -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Alamat Lengkap <span class="text-gray-400 font-normal text-xs ml-1">(Opsional)</span>
                    </label>
                    <div class="relative">
                      <textarea
                        v-model="formData.alamat"
                        rows="4"
                        placeholder="Masukkan alamat lengkap industri"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium resize-none"
                        :class="{ 'border-red-500 bg-red-50': errors.alamat }"
                      ></textarea>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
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
                  <span>{{ submitting ? 'Menyimpan...' : 'Simpan Industri' }}</span>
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
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { industriService } from '../../services/industri.service';
import AppLayout from '../../layouts/AppLayout.vue';

const router = useRouter();

const formData = ref({
  nama: '',
  alamat: '',
  telp: ''
});

const errors = ref({});
const formError = ref('');
const submitting = ref(false);

function validateForm() {
  errors.value = {};

  if (!formData.value.nama) errors.value.nama = 'Nama industri wajib diisi';

  return Object.keys(errors.value).length === 0;
}

async function handleSubmit() {
  if (!validateForm()) return;

  try {
    submitting.value = true;
    formError.value = '';

    const payload = {
      nama: formData.value.nama,
      alamat: formData.value.alamat,
      telp: formData.value.telp
    };

    await industriService.create(payload);
    router.push('/admin/industri');
  } catch (error) {
    console.error('Error creating industri:', error);
    formError.value = error.response?.data?.message || 'Gagal menambahkan industri';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } finally {
    submitting.value = false;
  }
}
</script>
