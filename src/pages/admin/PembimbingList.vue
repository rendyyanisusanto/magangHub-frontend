<template>
  <AppLayout>
    <div class="pb-24">
      <div class="flex justify-between items-end mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Kelola Pembimbing</h2>
          <p class="text-sm text-gray-500 mt-1">Total: {{ filteredPembimbing.length }}</p>
        </div>
        <button @click="showAddDialog = true" class="w-10 h-10 bg-primary-600 text-white rounded-xl flex items-center justify-center hover:bg-primary-700 transition-colors shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      <!-- Filter Tabs -->
      <div class="flex gap-2 mb-6">
        <button
          @click="filterType = 'all'"
          :class="filterType === 'all' ? 'bg-primary-600 text-white' : 'bg-white text-gray-600'"
          class="flex-1 py-2 px-4 rounded-xl font-semibold transition-all"
        >
          Semua
        </button>
        <button
          @click="filterType = 'sekolah'"
          :class="filterType === 'sekolah' ? 'bg-green-600 text-white' : 'bg-white text-gray-600'"
          class="flex-1 py-2 px-4 rounded-xl font-semibold transition-all"
        >
          Sekolah
        </button>
        <button
          @click="filterType = 'industri'"
          :class="filterType === 'industri' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600'"
          class="flex-1 py-2 px-4 rounded-xl font-semibold transition-all"
        >
          Industri
        </button>
      </div>

      <div class="mb-6">
        <input v-model="searchQuery" type="text" placeholder="Cari pembimbing..." class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" />
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute mt-[-2.5rem] ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <div v-if="loading" class="py-12 flex justify-center">
        <Loading text="Memuat data..." />
      </div>

      <div v-else-if="filteredPembimbing.length === 0" class="py-12">
        <EmptyState icon="👥" title="Tidak ada pembimbing" description="Belum ada data pembimbing" />
      </div>

      <div v-else class="space-y-3">
        <div v-for="pembimbing in filteredPembimbing" :key="`${pembimbing.type}-${pembimbing.id}`" class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div class="flex items-center gap-3">
            <div :class="pembimbing.type === 'sekolah' ? 'bg-green-50 text-green-600' : 'bg-purple-50 text-purple-600'" class="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
              {{ pembimbing.type === 'sekolah' ? '🏫' : '🏭' }}
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="font-bold text-gray-800">{{ pembimbing.name }}</h3>
              <p class="text-xs text-gray-500">{{ pembimbing.user_email || 'No email' }}</p>
              <span :class="pembimbing.type === 'sekolah' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'" class="inline-block mt-1 px-2 py-0.5 rounded text-xs font-semibold">
                {{ pembimbing.type === 'sekolah' ? 'Pembimbing Sekolah' : 'Pembimbing Industri' }}
              </span>
            </div>
            <button @click="handleDelete(pembimbing)" class="w-8 h-8 bg-red-50 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-100 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Type Selection Dialog -->
      <div v-if="showAddDialog && !selectedType" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
          <div class="text-center mb-4">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-gray-800 mb-2">Tambah Pembimbing</h3>
            <p class="text-sm text-gray-600">Pilih tipe pembimbing yang ingin ditambahkan</p>
          </div>
          <div class="space-y-3">
            <button @click="selectType('sekolah')" class="w-full bg-green-50 hover:bg-green-100 text-green-700 font-semibold py-3 rounded-xl transition-all">
              Pembimbing Sekolah
            </button>
            <button @click="selectType('industri')" class="w-full bg-purple-50 hover:bg-purple-100 text-purple-700 font-semibold py-3 rounded-xl transition-all">
              Pembimbing Industri
            </button>
            <button @click="closeAddDialog" class="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-xl transition-all mt-2">Batal</button>
          </div>
        </div>
      </div>

      <!-- Add Form Dialog -->
      <div v-if="showAddDialog && selectedType" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
        <div class="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl my-8">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-bold text-gray-800">
              {{ selectedType === 'sekolah' ? 'Tambah Pembimbing Sekolah' : 'Tambah Pembimbing Industri' }}
            </h3>
            <button @click="closeAddDialog" class="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form @submit.prevent="submitForm" class="space-y-4">
            <!-- Name Field -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Nama Pembimbing <span class="text-red-500">*</span></label>
              <input 
                v-model="formData.name" 
                type="text" 
                placeholder="Masukkan nama pembimbing"
                class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                :class="{ 'border-red-500': errors.name }"
              />
              <p v-if="errors.name" class="text-xs text-red-500 mt-1">{{ errors.name }}</p>
            </div>

            <!-- Industri Selection (Only for Industri type) -->
            <div v-if="selectedType === 'industri'">
              <label class="block text-sm font-semibold text-gray-700 mb-2">Link ke Industri (Opsional)</label>
              <select 
                v-model="formData.industri_id" 
                class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                :class="{ 'border-red-500': errors.industri_id }"
              >
                <option :value="null">-- Pilih Industri (Opsional) --</option>
                <option v-for="industri in industriList" :key="industri.id" :value="industri.id">
                  {{ industri.nama }}
                </option>
              </select>
              <p v-if="errors.industri_id" class="text-xs text-red-500 mt-1">{{ errors.industri_id }}</p>
            </div>

            <!-- Divider -->
            <div class="border-t border-gray-200 my-4"></div>

            <!-- Create New User Toggle -->
            <div class="mb-4">
              <label class="flex items-center gap-3 p-4 bg-gray-50 rounded-xl cursor-pointer border border-gray-100 hover:border-primary-200 transition-colors">
                <input 
                  type="checkbox" 
                  v-model="createNewUser"
                  @change="handleCreateUserToggle"
                  class="w-5 h-5 text-primary-600 rounded focus:ring-primary-500 border-gray-300"
                >
                <div class="flex flex-col">
                  <span class="text-sm font-bold text-gray-800">Buat User Baru</span>
                  <span class="text-xs text-gray-500">Buat akun user untuk pembimbing ini</span>
                </div>
              </label>
            </div>

            <!-- New User Fields (shown when createNewUser is true) -->
            <div v-if="createNewUser" class="space-y-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <h4 class="text-sm font-bold text-blue-900 mb-3">Data Akun User</h4>
              
              <!-- Email Field -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Email <span class="text-red-500">*</span></label>
                <input 
                  v-model="formData.user_email" 
                  type="email" 
                  placeholder="nama@email.com"
                  class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  :class="{ 'border-red-500': errors.user_email }"
                />
                <p v-if="errors.user_email" class="text-xs text-red-500 mt-1">{{ errors.user_email }}</p>
              </div>

              <!-- Username Field -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Username <span class="text-red-500">*</span></label>
                <input 
                  v-model="formData.user_username" 
                  type="text" 
                  placeholder="username123"
                  class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  :class="{ 'border-red-500': errors.user_username }"
                />
                <p v-if="errors.user_username" class="text-xs text-red-500 mt-1">{{ errors.user_username }}</p>
              </div>

              <!-- Password Field -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Password <span class="text-red-500">*</span></label>
                <input 
                  v-model="formData.user_password" 
                  type="password" 
                  placeholder="Minimal 6 karakter"
                  class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  :class="{ 'border-red-500': errors.user_password }"
                />
                <p v-if="errors.user_password" class="text-xs text-red-500 mt-1">{{ errors.user_password }}</p>
              </div>
            </div>

            <!-- Existing User Selection (shown when createNewUser is false) -->
            <div v-else>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Link ke User Existing (Opsional)</label>
              <select 
                v-model="formData.user_id" 
                class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                :class="{ 'border-red-500': errors.user_id }"
              >
                <option :value="null">-- Pilih User (Opsional) --</option>
                <option v-for="user in availableUsers" :key="user.id" :value="user.id">
                  {{ user.name }} ({{ user.username }})
                </option>
              </select>
              <p v-if="errors.user_id" class="text-xs text-red-500 mt-1">{{ errors.user_id }}</p>
            </div>

            <!-- Error Message -->
            <div v-if="formError" class="bg-red-50 border border-red-200 rounded-xl p-3">
              <p class="text-sm text-red-600">{{ formError }}</p>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-3 pt-2">
              <button type="button" @click="closeAddDialog" class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-xl transition-all">
                Batal
              </button>
              <button type="submit" :disabled="submitting" class="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 rounded-xl transition-all disabled:opacity-50">
                {{ submitting ? 'Menyimpan...' : 'Simpan' }}
              </button>
            </div>
          </form>
        </div>
      </div>


      <!-- Delete Dialog -->
      <div v-if="showDeleteDialog" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
          <div class="text-center mb-4">
            <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-gray-800 mb-2">Hapus Pembimbing?</h3>
            <p class="text-sm text-gray-600">Data pembimbing yang dihapus tidak dapat dikembalikan</p>
          </div>
          <div class="flex gap-3">
            <button @click="showDeleteDialog = false" class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-xl transition-all">Batal</button>
            <button @click="confirmDelete" :disabled="deleting" class="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-xl transition-all disabled:opacity-50">{{ deleting ? 'Menghapus...' : 'Hapus' }}</button>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import apiClient from '../../services/api';
import AppLayout from '../../layouts/AppLayout.vue';
import Loading from '../../components/Loading.vue';
import EmptyState from '../../components/EmptyState.vue';

const router = useRouter();
const pembimbingList = ref([]);
const searchQuery = ref('');
const filterType = ref('all');
const loading = ref(true);
const showAddDialog = ref(false);
const selectedType = ref(null);
const showDeleteDialog = ref(false);
const deleteItem = ref(null);
const deleting = ref(false);
const submitting = ref(false);
const createNewUser = ref(false);

// Form data
const formData = ref({
  name: '',
  user_id: null,
  industri_id: null,
  user_email: '',
  user_username: '',
  user_password: ''
});

const errors = ref({});
const formError = ref('');

// Available users and industri for dropdowns
const availableUsers = ref([]);
const industriList = ref([]);

const filteredPembimbing = computed(() => {
  let filtered = pembimbingList.value;
  
  if (filterType.value !== 'all') {
    filtered = filtered.filter(p => p.type === filterType.value);
  }
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(query) ||
      (p.user_email && p.user_email.toLowerCase().includes(query))
    );
  }
  
  return filtered;
});

function handleCreateUserToggle() {
  if (createNewUser.value) {
    // Clear user_id when creating new user
    formData.value.user_id = null;
  } else {
    // Clear new user fields when using existing user
    formData.value.user_email = '';
    formData.value.user_username = '';
    formData.value.user_password = '';
  }
}

function selectType(type) {
  selectedType.value = type;
  loadFormData();
}

function closeAddDialog() {
  showAddDialog.value = false;
  selectedType.value = null;
  resetForm();
}

function resetForm() {
  formData.value = {
    name: '',
    user_id: null,
    industri_id: null,
    user_email: '',
    user_username: '',
    user_password: ''
  };
  errors.value = {};
  formError.value = '';
  createNewUser.value = false;
}

async function loadFormData() {
  try {
    // Load users with appropriate role
    const roleFilter = selectedType.value === 'sekolah' ? 'PEMBIMBING_SEKOLAH' : 'PEMBIMBING_INDUSTRI';
    const usersRes = await apiClient.get('/users');
    availableUsers.value = (usersRes.data.data || []).filter(u => u.role === roleFilter && u.is_active);
    
    // Load industri list if type is industri
    if (selectedType.value === 'industri') {
      const industriRes = await apiClient.get('/industri');
      industriList.value = industriRes.data.data || [];
    }
  } catch (error) {
    console.error('Error loading form data:', error);
  }
}

function validateForm() {
  errors.value = {};
  
  if (!formData.value.name || formData.value.name.trim() === '') {
    errors.value.name = 'Nama pembimbing wajib diisi';
  }
  
  // Validate new user fields if createNewUser is true
  if (createNewUser.value) {
    if (!formData.value.user_email || formData.value.user_email.trim() === '') {
      errors.value.user_email = 'Email wajib diisi';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.user_email)) {
      errors.value.user_email = 'Format email tidak valid';
    }
    
    if (!formData.value.user_username || formData.value.user_username.trim() === '') {
      errors.value.user_username = 'Username wajib diisi';
    } else if (formData.value.user_username.length < 3) {
      errors.value.user_username = 'Username minimal 3 karakter';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.value.user_username)) {
      errors.value.user_username = 'Username hanya boleh huruf, angka, dan underscore';
    }
    
    if (!formData.value.user_password || formData.value.user_password.trim() === '') {
      errors.value.user_password = 'Password wajib diisi';
    } else if (formData.value.user_password.length < 6) {
      errors.value.user_password = 'Password minimal 6 karakter';
    }
  }
  
  return Object.keys(errors.value).length === 0;
}

async function submitForm() {
  if (!validateForm()) {
    return;
  }
  
  try {
    submitting.value = true;
    formError.value = '';
    
    let userId = formData.value.user_id;
    
    // Create user first if createNewUser is true
    if (createNewUser.value) {
      try {
        const userPayload = {
          name: formData.value.name.trim(),
          email: formData.value.user_email.trim(),
          username: formData.value.user_username.trim(),
          password: formData.value.user_password,
          role: selectedType.value === 'sekolah' ? 'PEMBIMBING_SEKOLAH' : 'PEMBIMBING_INDUSTRI',
          is_active: true
        };
        
        const userResponse = await apiClient.post('/users', userPayload);
        userId = userResponse.data.data.id;
      } catch (error) {
        throw new Error(error.response?.data?.message || 'Gagal membuat user baru');
      }
    }
    
    // Create pembimbing
    const endpoint = selectedType.value === 'sekolah' ? '/pembimbing-sekolah' : '/pembimbing-industri';
    const payload = {
      name: formData.value.name.trim(),
      user_id: userId || undefined,
      industri_id: selectedType.value === 'industri' ? (formData.value.industri_id || undefined) : undefined
    };
    
    const response = await apiClient.post(endpoint, payload);
    
    // Add new pembimbing to list
    const newPembimbing = {
      ...response.data.data,
      type: selectedType.value,
      user_email: createNewUser.value ? formData.value.user_email : (availableUsers.value.find(u => u.id === userId)?.email || null)
    };
    pembimbingList.value.push(newPembimbing);
    
    closeAddDialog();
  } catch (error) {
    console.error('Error creating pembimbing:', error);
    formError.value = error.message || error.response?.data?.message || 'Gagal menambahkan pembimbing';
  } finally {
    submitting.value = false;
  }
}

function handleDelete(item) {
  deleteItem.value = item;
  showDeleteDialog.value = true;
}

async function confirmDelete() {
  try {
    deleting.value = true;
    const endpoint = deleteItem.value.type === 'sekolah' ? '/pembimbing-sekolah' : '/pembimbing-industri';
    await apiClient.delete(`${endpoint}/${deleteItem.value.id}`);
    pembimbingList.value = pembimbingList.value.filter(p => !(p.id === deleteItem.value.id && p.type === deleteItem.value.type));
    showDeleteDialog.value = false;
    deleteItem.value = null;
  } catch (error) {
    console.error('Error deleting pembimbing:', error);
    alert('Gagal menghapus pembimbing');
  } finally {
    deleting.value = false;
  }
}

async function loadPembimbing() {
  try {
    loading.value = true;
    const [sekolahRes, industriRes] = await Promise.all([
      apiClient.get('/pembimbing-sekolah'),
      apiClient.get('/pembimbing-industri')
    ]);
    
    const sekolah = (sekolahRes.data.data || []).map(p => ({ ...p, type: 'sekolah', user_email: p.email }));
    const industri = (industriRes.data.data || []).map(p => ({ ...p, type: 'industri', user_email: p.email }));
    
    pembimbingList.value = [...sekolah, ...industri];
  } catch (error) {
    console.error('Error loading pembimbing:', error);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  loadPembimbing();
});
</script>
