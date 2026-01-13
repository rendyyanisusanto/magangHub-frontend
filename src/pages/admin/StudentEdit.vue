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
            <h2 class="text-3xl font-bold text-gray-800 tracking-tight">Edit Siswa</h2>
          </div>
        </div>

        <div v-if="loading" class="py-12 flex justify-center">
          <Loading text="Memuat data..." />
        </div>

        <form v-else @submit.prevent="handleSubmit">
          <div class="bg-white rounded-[2rem] shadow-xl shadow-gray-100 border border-gray-100 overflow-hidden relative">
            <div class="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-bl-[10rem] -mr-12 -mt-12 opacity-50 pointer-events-none"></div>

            <div class="p-8 md:p-10 space-y-8 relative z-10">
              
              <!-- Section 1: Data Utama -->
              <div class="space-y-6">
                <div class="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div class="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <h3 class="text-lg font-bold text-gray-800">Data Utama Siswa</h3>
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
                        placeholder="Contoh: Ahmad Fauzi"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.name }"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <p v-if="errors.name" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.name }}</p>
                  </div>

                  <!-- NIS Field -->
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      NIS <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <input
                        v-model="formData.nis"
                        type="text"
                        placeholder="Masukkan NIS"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.nis }"
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0h4" />
                      </svg>
                    </div>
                    <p v-if="errors.nis" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.nis }}</p>
                  </div>

                  <!-- Kelas Field -->
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Kelas <span class="text-red-500">*</span>
                    </label>
                    <div class="relative">
                      <select
                        v-model="formData.kelas_id"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none font-medium"
                        :class="{ 'border-red-500 bg-red-50': errors.kelas_id }"
                      >
                        <option :value="null">-- Pilih Kelas --</option>
                        <option v-for="kelas in kelasList" :key="kelas.id" :value="kelas.id">
                          {{ kelas.nama }}
                        </option>
                      </select>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute right-4 top-4 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                    <p v-if="errors.kelas_id" class="text-xs text-red-500 mt-1 ml-1 font-medium">{{ errors.kelas_id }}</p>
                  </div>
                </div>
              </div>

              <!-- Section 2: Penempatan & Pembimbing -->
              <div class="space-y-6 pt-2">
                <div class="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div class="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                    </svg>
                  </div>
                  <h3 class="text-lg font-bold text-gray-800">Data PKL & Pembimbing</h3>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <!-- Industri Selection -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Tempat Industri <span class="text-gray-400 font-normal text-xs ml-1">(Opsional)</span>
                    </label>
                    <div class="relative">
                      <select
                        v-model="formData.industri_id"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none font-medium"
                      >
                        <option :value="null">-- Belum ditempatkan --</option>
                        <option v-for="industri in industriList" :key="industri.id" :value="industri.id">
                          {{ industri.nama }}
                        </option>
                      </select>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute right-4 top-4 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  <!-- Pembimbing Sekolah -->
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Pembimbing Sekolah <span class="text-gray-400 font-normal text-xs ml-1">(Opsional)</span>
                    </label>
                    <div class="relative">
                      <select
                        v-model="formData.pembimbing_sekolah_id"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none font-medium"
                      >
                        <option :value="null">-- Pilih Pembimbing --</option>
                        <option v-for="p in pembimbingSekolah" :key="p.id" :value="p.id">
                          {{ p.name }}
                        </option>
                      </select>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute right-4 top-4 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  <!-- Pembimbing Industri -->
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Pembimbing Industri <span class="text-gray-400 font-normal text-xs ml-1">(Opsional)</span>
                    </label>
                    <div class="relative">
                      <select
                        v-model="formData.pembimbing_industri_id"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none font-medium"
                      >
                        <option :value="null">-- Pilih Pembimbing --</option>
                        <option v-for="p in pembimbingIndustri" :key="p.id" :value="p.id">
                          {{ p.name }}
                        </option>
                      </select>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute right-4 top-4 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  <!-- Link User -->
                  <div class="md:col-span-2">
                    <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                      Link Akun User <span class="text-gray-400 font-normal text-xs ml-1">(Opsional - untuk login siswa)</span>
                    </label>
                    <div class="relative">
                      <select
                        v-model="formData.user_id"
                        class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 pl-11 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all appearance-none font-medium"
                      >
                        <option :value="null">-- Tidak ada user --</option>
                        <option v-for="user in users" :key="user.id" :value="user.id">
                          {{ user.name }} ({{ user.username }})
                        </option>
                      </select>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 19l-1 1-6 6-2-2 6-6 1-1 2.929-2.929A6 6 0 1121 9z" />
                      </svg>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute right-4 top-4 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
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
                  <span>{{ submitting ? 'Menyimpan Data...' : 'Update Data Siswa' }}</span>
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
import apiClient from '../../services/api';
import { studentsService } from '../../services/students.service';
import { kelasService } from '../../services/kelas.service';
import AppLayout from '../../layouts/AppLayout.vue';
import Loading from '../../components/Loading.vue';

const router = useRouter();
const route = useRoute();
const studentId = route.params.id;

const loading = ref(true);
const formData = ref({
  nis: '',
  name: '',
  kelas_id: null,
  user_id: null,
  industri_id: null,
  pembimbing_sekolah_id: null,
  pembimbing_industri_id: null
});

const errors = ref({});
const formError = ref('');
const submitting = ref(false);

// Dropdown options
const users = ref([]);
const kelasList = ref([]);
const industriList = ref([]);
const pembimbingSekolah = ref([]);
const pembimbingIndustri = ref([]);

async function loadStudentData() {
  try {
    loading.value = true;
    const response = await studentsService.getStudentDetail(studentId);
    const student = response.data;
    
    formData.value = {
      nis: student.nis || '',
      name: student.name || '',
      kelas_id: student.kelas_id || null,
      user_id: student.user_id || null,
      industri_id: student.industri_id || null,
      pembimbing_sekolah_id: student.pembimbing_sekolah_id || null,
      pembimbing_industri_id: student.pembimbing_industri_id || null
    };
  } catch (error) {
    console.error('Error loading student:', error);
    formError.value = 'Gagal memuat data siswa';
  } finally {
    loading.value = false;
  }
}

async function loadDropdownData() {
  try {
    // Load users with SISWA role
    const usersRes = await apiClient.get('/users');
    users.value = (usersRes.data.data || []).filter(u => u.role === 'SISWA' && u.is_active);

    // Load kelas
    const kelasRes = await kelasService.getAll();
    kelasList.value = kelasRes.data || [];

    // Load industri
    const industriRes = await apiClient.get('/industri');
    industriList.value = industriRes.data.data || [];

    // Load pembimbing sekolah
    const psRes = await apiClient.get('/pembimbing-sekolah');
    pembimbingSekolah.value = psRes.data.data || [];

    // Load pembimbing industri
    const piRes = await apiClient.get('/pembimbing-industri');
    pembimbingIndustri.value = piRes.data.data || [];
  } catch (error) {
    console.error('Error loading dropdown data:', error);
  }
}

function validateForm() {
  errors.value = {};

  if (!formData.value.nis || formData.value.nis.trim() === '') {
    errors.value.nis = 'NIS wajib diisi';
  }

  if (!formData.value.name || formData.value.name.trim() === '') {
    errors.value.name = 'Nama wajib diisi';
  }

  if (!formData.value.kelas_id) {
    errors.value.kelas_id = 'Kelas wajib dipilih';
  }

  return Object.keys(errors.value).length === 0;
}

async function handleSubmit() {
  if (!validateForm()) {
    return;
  }

  try {
    submitting.value = true;
    formError.value = '';

    const payload = {
      nis: formData.value.nis.trim(),
      name: formData.value.name.trim(),
      kelas_id: formData.value.kelas_id,
      user_id: formData.value.user_id || undefined,
      industri_id: formData.value.industri_id || undefined,
      pembimbing_sekolah_id: formData.value.pembimbing_sekolah_id || undefined,
      pembimbing_industri_id: formData.value.pembimbing_industri_id || undefined
    };

    await studentsService.update(studentId, payload);
    router.push('/admin/students');
  } catch (error) {
    console.error('Error updating student:', error);
    formError.value = error.response?.data?.message || 'Gagal mengupdate siswa';
  } finally {
    submitting.value = false;
  }
}

onMounted(async () => {
  await Promise.all([loadStudentData(), loadDropdownData()]);
});
</script>
