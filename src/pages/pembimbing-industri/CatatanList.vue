<template>
  <AppLayout>
    <div class="pb-24">
      <!-- Header -->
      <div class="flex justify-between items-end mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Riwayat Catatan</h2>
          <p class="text-sm text-gray-500 mt-1">Total: {{ filteredCatatan.length }} Record</p>
        </div>
        <button
          @click="router.push('/pembimbing-industri/catatan/create')"
          class="bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-500/30 px-4 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
          </svg>
          <span>Tambah</span>
        </button>
      </div>

      <!-- Date Filter -->
      <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
        <label class="block text-sm font-bold text-gray-700 mb-3">Filter Tanggal</label>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs text-gray-500 mb-1">Dari</label>
            <input
              v-model="dateFrom"
              type="date"
              class="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
            />
          </div>
          <div>
            <label class="block text-xs text-gray-500 mb-1">Sampai</label>
            <input
              v-model="dateTo"
              type="date"
              class="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
            />
          </div>
        </div>
        <button
          @click="resetFilter"
          class="mt-3 text-sm text-primary-600 font-medium hover:text-primary-700"
        >
          Reset ke 7 Hari Terakhir
        </button>
      </div>

      <div v-if="loading" class="py-12 flex justify-center">
        <Loading text="Memuat catatan..." />
      </div>

      <div v-else>
        <div v-if="filteredCatatan.length === 0">
          <EmptyState
            icon="📝"
            title="Tidak ada data"
            description="Tidak ada catatan pada rentang tanggal yang dipilih"
          />
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="catatan in filteredCatatan"
            :key="catatan.id"
            class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <!-- Header -->
            <div class="flex justify-between items-start mb-3">
              <div class="flex items-start gap-3 flex-1">
                <div class="w-10 h-10 bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                  {{ getAvatarEmoji(catatan.siswa_name) }}
                </div>
                <div>
                  <h3 class="font-bold text-gray-800">{{ catatan.siswa_name }}</h3>
                  <p class="text-xs text-gray-500">{{ catatan.siswa_class }}</p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-md font-medium whitespace-nowrap">
                  {{ formatDate(catatan.tanggal) }}
                </span>
                <!-- Action Buttons -->
                <button
                  @click="handleDelete(catatan.id)"
                  class="w-8 h-8 bg-red-50 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-100 transition-colors"
                  title="Hapus"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Photo (if exists) -->
            <div v-if="catatan.foto" class="mb-3">
              <img 
                :src="`${apiBaseUrl.replace('/api', '')}/uploads/${catatan.foto}`" 
                alt="Dokumentasi"
                class="w-full h-48 object-cover rounded-xl"
                crossorigin="anonymous"
              />
            </div>

            <!-- Content -->
            <p class="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{{ catatan.catatan }}</p>
          </div>
        </div>
      </div>

      <!-- Delete Confirmation Dialog -->
      <div v-if="showDeleteDialog" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
          <div class="text-center mb-4">
            <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-gray-800 mb-2">Hapus Catatan?</h3>
            <p class="text-sm text-gray-600">Catatan yang dihapus tidak dapat dikembalikan</p>
          </div>
          <div class="flex gap-3">
            <button
              @click="showDeleteDialog = false"
              class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-xl transition-all"
            >
              Batal
            </button>
            <button
              @click="confirmDelete"
              :disabled="deleting"
              class="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-xl transition-all disabled:opacity-50"
            >
              {{ deleting ? 'Menghapus...' : 'Hapus' }}
            </button>
          </div>
        </div>
      </div>

    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { catatanIndustriService } from '../../services/catatan-industri.service';
import AppLayout from '../../layouts/AppLayout.vue';
import Loading from '../../components/Loading.vue';
import EmptyState from '../../components/EmptyState.vue';

const router = useRouter();

const loading = ref(true);
const catatanList = ref([]);
const dateFrom = ref('');
const dateTo = ref('');
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const showDeleteDialog = ref(false);
const deleteId = ref(null);
const deleting = ref(false);

// Initialize date range (last 7 days)
function initializeDateRange() {
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);
  
  dateTo.value = today.toISOString().split('T')[0];
  dateFrom.value = sevenDaysAgo.toISOString().split('T')[0];
}

function resetFilter() {
  initializeDateRange();
}

const filteredCatatan = computed(() => {
  if (!dateFrom.value || !dateTo.value) return catatanList.value;
  
  return catatanList.value.filter(catatan => {
    const date = new Date(catatan.tanggal);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const localDateStr = `${year}-${month}-${day}`;
    
    return localDateStr >= dateFrom.value && localDateStr <= dateTo.value;
  });
});

function getAvatarEmoji(name) {
  if (!name) return '👤';
  const emojis = ['👨‍🎓', '👩‍🎓', '🧑‍💻', '👨‍💻', '👩‍💻'];
  return emojis[name.length % emojis.length];
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

function handleDelete(id) {
  deleteId.value = id;
  showDeleteDialog.value = true;
}

async function confirmDelete() {
  try {
    deleting.value = true;
    await catatanIndustriService.deleteCatatan(deleteId.value);
    
    // Remove from local list
    catatanList.value = catatanList.value.filter(c => c.id !== deleteId.value);
    
    showDeleteDialog.value = false;
    deleteId.value = null;
  } catch (error) {
    console.error('Error deleting catatan:', error);
    alert('Gagal menghapus catatan');
  } finally {
    deleting.value = false;
  }
}

async function loadCatatan() {
  try {
    loading.value = true;
    const response = await catatanIndustriService.getMyCatatan();
    catatanList.value = response.data || [];
  } catch (error) {
    console.error('Error loading catatan:', error);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  initializeDateRange();
  loadCatatan();
});
</script>
