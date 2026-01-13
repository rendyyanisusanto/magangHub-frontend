<template>
  <AppLayout>
    <div class="pb-24">
      <!-- Header -->
      <div class="flex justify-between items-end mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Riwayat Absensi</h2>
          <p class="text-sm text-gray-500 mt-1">Total: {{ filteredAbsensi.length }} Record</p>
        </div>
        <button
          @click="router.push('/pembimbing-industri/absensi/create')"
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
        <Loading text="Memuat data..." />
      </div>

      <div v-else>
        <div v-if="filteredAbsensi.length === 0">
          <EmptyState
            icon="📋"
            title="Tidak ada data"
            description="Tidak ada absensi pada rentang tanggal yang dipilih"
          />
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="absensi in filteredAbsensi"
            :key="absensi.id"
            class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <div class="flex gap-4">
              <!-- Date Box -->
              <div class="flex-shrink-0 text-center bg-gray-50 rounded-xl p-2 w-16 h-16 flex flex-col justify-center border border-gray-100">
                <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">{{ getMonth(absensi.tanggal) }}</span>
                <span class="text-xl font-bold text-primary-600">{{ getDay(absensi.tanggal) }}</span>
              </div>

              <div class="flex-1 min-w-0">
                <div class="flex justify-between items-start">
                  <h3 class="font-bold text-gray-800">{{ absensi.siswa_name || 'Unknown' }}</h3>
                  <!-- Status Badge -->
                  <span 
                    class="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide"
                    :class="getStatusClass(absensi.status)"
                  >
                    {{ absensi.status }}
                  </span>
                </div>
                
                <p v-if="absensi.keterangan" class="text-sm text-gray-500 mt-1">{{ absensi.keterangan }}</p>
                <p v-else class="text-sm text-gray-400 italic mt-1">Tidak ada keterangan</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { absensiService } from '../../services/absensi.service';
import AppLayout from '../../layouts/AppLayout.vue';
import Loading from '../../components/Loading.vue';
import EmptyState from '../../components/EmptyState.vue';

const router = useRouter();

const loading = ref(true);
const absensiList = ref([]);
const dateFrom = ref('');
const dateTo = ref('');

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

const filteredAbsensi = computed(() => {
  if (!dateFrom.value || !dateTo.value) return absensiList.value;
  
  return absensiList.value.filter(absensi => {
    const absensiDate = new Date(absensi.tanggal).toISOString().split('T')[0];
    return absensiDate >= dateFrom.value && absensiDate <= dateTo.value;
  });
});

function getDay(dateString) {
  const date = new Date(dateString);
  return date.getDate();
}

function getMonth(dateString) {
  const date = new Date(dateString);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return months[date.getMonth()];
}

function getStatusClass(status) {
  const classes = {
    'HADIR': 'bg-green-100 text-green-700',
    'IZIN': 'bg-yellow-100 text-yellow-700',
    'SAKIT': 'bg-blue-100 text-blue-700',
    'ALPHA': 'bg-red-100 text-red-700'
  };
  return classes[status] || 'bg-gray-100 text-gray-700';
}

async function loadAbsensi() {
  try {
    loading.value = true;
    const response = await absensiService.getMyAbsensiRecords();
    absensiList.value = response.data || [];
  } catch (error) {
    console.error('Error loading absensi:', error);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  initializeDateRange();
  loadAbsensi();
});
</script>
