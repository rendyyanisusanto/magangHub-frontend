<template>
  <AppLayout>
    <div class="pb-24 flex justify-center">
      <div class="w-full max-w-3xl">
        <div class="flex items-center gap-4 mb-8">
          <button @click="router.back()" class="w-12 h-12 bg-white rounded-2xl shadow-sm border border-gray-200 flex items-center justify-center text-gray-600 hover:text-primary-600 hover:border-primary-200 hover:shadow-md transition-all duration-300 group">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 class="text-3xl font-bold text-gray-800 tracking-tight">{{ isEditMode ? 'Edit Kelas' : 'Tambah Kelas' }}</h2>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="bg-white rounded-[2rem] shadow-xl shadow-gray-100 border border-gray-100 overflow-hidden relative">
            <div class="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-bl-[10rem] -mr-12 -mt-12 opacity-50 pointer-events-none"></div>

            <div class="p-8 md:p-10 space-y-8 relative z-10">
              <div class="space-y-6">
                <div class="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div class="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 shadow-sm">
                    📚
                  </div>
                  <h3 class="text-lg font-bold text-gray-800">Informasi Kelas</h3>
                </div>

                <div>
                  <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                    Nama Kelas <span class="text-red-500">*</span>
                  </label>
                  <div class="relative">
                    <input v-model="formData.nama" type="text" placeholder="Contoh: XII RPL 1" class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium" :class="{ 'border-red-500 bg-red-50': errors.nama }" />
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                    </svg>
                  </div>
                  <p v-if="errors.nama" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.nama }}</p>
                </div>
              </div>

              <div v-if="formError" class="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p class="text-sm text-red-700 font-medium">{{ formError }}</p>
              </div>

              <div class="flex gap-4 pt-4 border-t border-gray-50">
                <button type="button" @click="router.back()" class="flex-1 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-3.5 rounded-xl transition-all shadow-sm">Batal</button>
                <button type="submit" :disabled="submitting" class="flex-[2] bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold py-3.5 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2">
                  <svg v-if="submitting" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>{{ submitting ? 'Menyimpan...' : 'Simpan Kelas' }}</span>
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
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { kelasService } from '../../services/kelas.service';
import AppLayout from '../../layouts/AppLayout.vue';

const router = useRouter();
const route = useRoute();

const isEditMode = computed(() => !!route.params.id);

const formData = ref({
  nama: ''
});

const errors = ref({});
const formError = ref('');
const submitting = ref(false);

function validateForm() {
  errors.value = {};
  if (!formData.value.nama) errors.value.nama = 'Nama kelas wajib diisi';
  return Object.keys(errors.value).length === 0;
}

async function handleSubmit() {
  if (!validateForm()) return;

  try {
    submitting.value = true;
    formError.value = '';

    const payload = { nama: formData.value.nama };

    if (isEditMode.value) {
      await kelasService.update(route.params.id, payload);
    } else {
      await kelasService.create(payload);
    }
    router.push('/admin/kelas');
  } catch (error) {
    console.error('Error saving kelas:', error);
    formError.value = error.response?.data?.message || 'Gagal menyimpan kelas';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } finally {
    submitting.value = false;
  }
}

async function loadKelas() {
  if (!route.params.id) return;
  
  try {
    const response = await kelasService.getById(route.params.id);
    formData.value.nama = response.data.nama;
  } catch (error) {
    console.error('Error loading kelas:', error);
    formError.value = 'Gagal memuat data kelas';
  }
}

onMounted(() => {
  loadKelas();
});
</script>
