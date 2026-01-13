<template>
  <AppLayout>
    <div class="pb-24">
      <!-- Header -->
      <div class="flex justify-between items-end mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Daftar Siswa</h2>
          <p class="text-sm text-gray-500 mt-1">Total: {{ filteredStudents.length }} Siswa</p>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="mb-6">
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari nama siswa..."
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
          />
          <div class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div v-if="loading" class="py-12 flex justify-center">
        <Loading text="Memuat data siswa..." />
      </div>

      <div v-else>
        <div v-if="filteredStudents.length === 0">
          <EmptyState
            icon="👥"
            title="Belum ada siswa"
            description="Siswa yang Anda bimbing akan muncul di sini"
          />
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="student in filteredStudents"
            :key="student.id"
            @click="router.push(`/pembimbing-industri/students/${student.id}`)"
            class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer flex gap-4 items-center"
          >
            <div class="w-12 h-12 bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
              {{ getAvatarEmoji(student.name) }}
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="font-bold text-gray-800 truncate">{{ student.name }}</h4>
              <p class="text-sm text-gray-500 truncate">{{ student.industri_name || 'Belum ada industri' }}</p>
              <div class="flex items-center gap-2 mt-2">
                <span class="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md font-medium">
                  {{ student.class || '-' }}
                </span>
                <span class="text-xs text-primary-600 bg-primary-50 px-2 py-0.5 rounded-md font-medium">
                  {{ student.total_jurnal || 0 }} Jurnal
                </span>
              </div>
            </div>
            <div class="flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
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
import { studentsService } from '../../services/students.service';
import AppLayout from '../../layouts/AppLayout.vue';
import Loading from '../../components/Loading.vue';
import EmptyState from '../../components/EmptyState.vue';

const router = useRouter();

const loading = ref(true);
const students = ref([]);
const searchQuery = ref('');

const filteredStudents = computed(() => {
  if (!searchQuery.value) return students.value;
  
  const query = searchQuery.value.toLowerCase();
  return students.value.filter(student => 
    student.name.toLowerCase().includes(query)
  );
});

function getAvatarEmoji(name) {
  if (!name) return '👤';
  const emojis = ['👨‍🎓', '👩‍🎓', '🧑‍💻', '👨‍💻', '👩‍💻'];
  return emojis[name.length % emojis.length];
}

async function loadStudents() {
  try {
    loading.value = true;
    const response = await studentsService.getMyStudents();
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
