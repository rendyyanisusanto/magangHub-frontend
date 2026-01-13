<template>
  <AppLayout>
    <div class="pb-24">
      <!-- Header -->
      <div class="flex justify-between items-end mb-6">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Data Siswa</h2>
          <p class="text-sm text-gray-500 mt-1">Siswa Bimbingan: {{ students.length }}</p>
        </div>
      </div>

      <!-- Search -->
      <div class="mb-6">
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari siswa..."
            class="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 pl-11 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
          />
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div v-if="loading" class="py-12 flex justify-center">
        <Loading text="Memuat data siswa..." />
      </div>

      <div v-else-if="filteredStudents.length === 0" class="py-12">
        <EmptyState
          icon="👥"
          title="Tidak ada siswa"
          :description="searchQuery ? 'Tidak ada siswa yang cocok dengan pencarian' : 'Belum ada siswa bimbingan'"
        />
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="student in filteredStudents"
          :key="student.id"
          @click="router.push(`/pembimbing-sekolah/students/${student.id}`)"
          class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
        >
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
              {{ getAvatarEmoji(student.name) }}
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="font-bold text-gray-800">{{ student.name }}</h3>
              <p class="text-xs text-gray-500">{{ student.class }}</p>
              <p class="text-xs text-gray-400 mt-0.5">{{ student.industri_name }}</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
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

const filteredStudents = computed(() => {
  if (!searchQuery.value) return students.value;
  
  const query = searchQuery.value.toLowerCase();
  return students.value.filter(student => 
    student.name.toLowerCase().includes(query) ||
    student.class.toLowerCase().includes(query)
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
