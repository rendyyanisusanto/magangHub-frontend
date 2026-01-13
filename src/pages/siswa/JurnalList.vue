<template>
  <AppLayout>
    <div class="pb-24">
      <!-- Header -->
      <div class="flex justify-between items-end mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Jurnal Harian</h2>
          <p class="text-sm text-gray-500 mt-1">Total: {{ jurnalList.length }} Jurnal</p>
        </div>
      </div>

      <div v-if="loading" class="py-12 flex justify-center">
        <Loading text="Memuat jurnal..." />
      </div>

      <div v-else>
        <div v-if="jurnalList.length === 0">
          <EmptyState
            icon="📝"
            title="Belum Ada Jurnal"
            description="Mulai catat kegiatan PKL Anda hari ini."
          />
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="jurnal in jurnalList"
            :key="jurnal.id"
            class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            <div class="flex gap-4">
              <!-- Date Box -->
              <div class="flex-shrink-0 text-center bg-gray-50 rounded-xl p-2 w-16 h-16 flex flex-col justify-center border border-gray-100">
                <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">{{ getMonth(jurnal.tanggal) }}</span>
                <span class="text-xl font-bold text-primary-600">{{ getDay(jurnal.tanggal) }}</span>
              </div>

              <div class="flex-1 min-w-0">
                <div class="flex justify-between items-start">
                  <h3 class="font-bold text-gray-800 truncate pr-2 group-hover:text-primary-600 transition-colors">{{ jurnal.judul }}</h3>
                  <!-- Status Badge -->
                  <span 
                    v-if="jurnal.status === 'APPROVED'" 
                    class="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide"
                  >
                    Disetujui
                  </span>
                </div>
                
                <p class="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">{{ jurnal.deskripsi }}</p>
                
                <!-- Footer Actions -->
                <div class="flex justify-between items-center mt-3 pt-3 border-t border-gray-50">
                   <div class="flex gap-2">
                     <button 
                      @click="router.push(`/siswa/jurnal/${jurnal.id}/edit`)"
                      class="text-xs font-semibold text-gray-500 hover:text-primary-600 flex items-center gap-1 transition-colors px-2 py-1 -ml-2 rounded-lg hover:bg-gray-50"
                     >
                       <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                       </svg>
                       Edit
                     </button>
                     <button 
                      @click="confirmDelete(jurnal)"
                      class="text-xs font-semibold text-gray-500 hover:text-red-600 flex items-center gap-1 transition-colors px-2 py-1 rounded-lg hover:bg-red-50"
                     >
                       <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                       </svg>
                       Hapus
                     </button>
                   </div>
                   
                   <!-- Photo indicator -->
                   <div v-if="jurnal.foto" class="flex-shrink-0">
                      <div class="w-8 h-8 rounded-lg overflow-hidden border border-gray-100 shadow-sm relative group-hover:scale-110 transition-transform">
                        <img
                          :src="`${apiBaseUrl.replace('/api', '')}/uploads/${jurnal.foto}`"
                          alt="Thumbnail"
                          class="w-full h-full object-cover"
                          crossorigin="anonymous"
                        />
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

       <!-- Floating Action Button (FAB) -->
      <button
        @click="router.push('/siswa/jurnal/create')"
        class="fixed bottom-24 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-500/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-30"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>

    <!-- Delete Confirmation Modal -->
    <div
      v-if="showDeleteConfirm"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      @click.self="showDeleteConfirm = false"
    >
      <div class="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl transform transition-all scale-100">
        <div class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 mx-auto text-red-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-gray-900 text-center mb-2">Hapus Jurnal?</h3>
        <p class="text-gray-500 text-center mb-6">Jurnal ini akan dihapus permanen dan tidak dapat dikembalikan.</p>
        <div class="flex gap-3">
          <button
            @click="showDeleteConfirm = false"
            class="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
          <button
            @click="handleDelete"
            :disabled="deleting"
            class="flex-1 px-4 py-2.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 shadow-lg shadow-red-500/30 transition-colors flex justify-center items-center"
          >
            <span v-if="deleting" class="animate-pulse">Menghapus...</span>
            <span v-else>Ya, Hapus</span>
          </button>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { jurnalService } from '../../services/jurnal.service';
import AppLayout from '../../layouts/AppLayout.vue';
import Loading from '../../components/Loading.vue';
import EmptyState from '../../components/EmptyState.vue';

const router = useRouter();

const loading = ref(true);
const jurnalList = ref([]);
const showDeleteConfirm = ref(false);
const selectedJurnal = ref(null);
const deleting = ref(false);
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

function getDay(dateString) {
  return new Date(dateString).getDate();
}

function getMonth(dateString) {
  return new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(new Date(dateString));
}

async function loadJurnal() {
  try {
    loading.value = true;
    const response = await jurnalService.getMyJurnal();
    jurnalList.value = response.data || [];
  } catch (error) {
    console.error('Error loading jurnal:', error);
  } finally {
    loading.value = false;
  }
}

function confirmDelete(jurnal) {
  selectedJurnal.value = jurnal;
  showDeleteConfirm.value = true;
}

async function handleDelete() {
  if (!selectedJurnal.value) return;

  try {
    deleting.value = true;
    await jurnalService.deleteJurnal(selectedJurnal.value.id);
    showDeleteConfirm.value = false;
    selectedJurnal.value = null;
    await loadJurnal(); // Reload list
  } catch (error) {
    console.error('Error deleting jurnal:', error);
    alert('Gagal menghapus jurnal');
  } finally {
    deleting.value = false;
  }
}

onMounted(() => {
  loadJurnal();
});
</script>
