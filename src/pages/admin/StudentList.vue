<template>
  <AppLayout>
    <div class="pb-24">
      <div class="flex justify-between items-end mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Kelola Siswa</h2>
          <p class="text-sm text-gray-500 mt-1">Total: {{ filteredStudents.length }} Siswa</p>
        </div>
        <button
          @click="router.push('/admin/students/create')"
          class="bg-primary-600 hover:bg-primary-700 text-white shadow-lg shadow-primary-500/30 px-4 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
          </svg>
          <span>Tambah</span>
        </button>
      </div>

      <div class="mb-6">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari siswa..."
          class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
        />
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute mt-[-2.5rem] ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <div v-if="loading" class="py-12 flex justify-center">
        <Loading text="Memuat data..." />
      </div>

      <div v-else-if="filteredStudents.length === 0" class="py-12">
        <EmptyState icon="👥" title="Tidak ada siswa" description="Belum ada data siswa" />
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="student in filteredStudents"
          :key="student.id"
          class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
        >
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
              👨‍🎓
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="font-bold text-gray-800">{{ student.name }}</h3>
              <p class="text-xs text-gray-500">{{ student.nis }} • {{ student.class }}</p>
              <p class="text-xs text-gray-400 mt-0.5">{{ student.industri_name || 'Belum ditempatkan' }}</p>
            </div>
            <div class="flex gap-2">
              <button
                @click="router.push(`/admin/students/edit/${student.id}`)"
                class="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-100 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                @click="handleDelete(student.id)"
                class="w-8 h-8 bg-red-50 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-100 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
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
            <h3 class="text-lg font-bold text-gray-800 mb-2">Hapus Siswa?</h3>
            <p class="text-sm text-gray-600">Data siswa yang dihapus tidak dapat dikembalikan</p>
          </div>
          <div class="flex gap-3">
            <button @click="showDeleteDialog = false" class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-xl transition-all">
              Batal
            </button>
            <button @click="confirmDelete" :disabled="deleting" class="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-xl transition-all disabled:opacity-50">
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
import { studentsService } from '../../services/students.service';
import AppLayout from '../../layouts/AppLayout.vue';
import Loading from '../../components/Loading.vue';
import EmptyState from '../../components/EmptyState.vue';

const router = useRouter();
const students = ref([]);
const searchQuery = ref('');
const loading = ref(true);
const showDeleteDialog = ref(false);
const deleteId = ref(null);
const deleting = ref(false);

const filteredStudents = computed(() => {
  if (!searchQuery.value) return students.value;
  const query = searchQuery.value.toLowerCase();
  return students.value.filter(s => 
    s.name.toLowerCase().includes(query) ||
    s.nis.toLowerCase().includes(query) ||
    s.class.toLowerCase().includes(query)
  );
});

function handleDelete(id) {
  deleteId.value = id;
  showDeleteDialog.value = true;
}

async function confirmDelete() {
  try {
    deleting.value = true;
    await studentsService.delete(deleteId.value);
    students.value = students.value.filter(s => s.id !== deleteId.value);
    showDeleteDialog.value = false;
    deleteId.value = null;
  } catch (error) {
    console.error('Error deleting student:', error);
    alert('Gagal menghapus siswa');
  } finally {
    deleting.value = false;
  }
}

async function loadStudents() {
  try {
    loading.value = true;
    const response = await studentsService.getAll();
    students.value = response.data || [];
  } catch (error) {
    console.error('Error loading students:', error);
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  loadStudents();
});
</script>
