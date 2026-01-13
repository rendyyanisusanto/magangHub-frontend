<template>
  <AppLayout>
    <div class="pb-6">
      <!-- Profile & Welcome Section -->
      <div class="bg-gradient-to-br from-primary-600 to-blue-500 rounded-3xl p-6 mb-8 text-white shadow-xl shadow-primary-500/20 relative overflow-hidden">
        <!-- Decorative bubbles -->
        <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
        <div class="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-xl -ml-5 -mb-5"></div>

        <div class="relative z-10">
          <div class="flex items-start justify-between mb-6">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30 text-2xl shadow-inner">
                👨‍🏫
              </div>
              <div>
                <p class="text-blue-100 text-sm font-medium mb-0.5">{{ getGreeting() }},</p>
                <h2 class="text-xl font-bold tracking-wide">{{ authStore.userName }}</h2>
                <div class="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-white/20 border border-white/20 mt-2">
                  <span class="text-xs font-semibold tracking-wider">PEMBIMBING INDUSTRI</span>
                </div>
              </div>
            </div>
            <button 
              @click="handleLogout" 
              class="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center transition-all border border-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>

          <!-- Mini Stats in Card -->
          <div class="grid grid-cols-2 gap-4 mt-6">
            <div class="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
              <p class="text-blue-100 text-xs mb-1">Total Siswa Bimbingan</p>
              <p class="text-2xl font-bold">{{ totalStudents }}</p>
            </div>
            <div class="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
              <p class="text-blue-100 text-xs mb-1">Absensi Hari Ini</p>
              <p class="text-2xl font-bold">{{ todayAttendance }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions Grid -->
      <h3 class="text-gray-800 font-bold text-lg mb-4 px-1">Menu Utama</h3>
      <div class="grid grid-cols-3 gap-4 mb-8">
        <button 
          @click="router.push('/pembimbing-industri/students')"
          class="group bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 text-left relative overflow-hidden"
        >
          <div class="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <p class="font-bold text-gray-800 mb-0.5 text-center">Data Siswa</p>
          <p class="text-xs text-gray-500 text-center">Lihat siswa</p>
        </button>

        <button 
          @click="router.push('/pembimbing-industri/absensi')"
          class="group bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 text-left relative overflow-hidden"
        >
          <div class="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <p class="font-bold text-gray-800 mb-0.5 text-center">Presensi</p>
          <p class="text-xs text-gray-500 text-center">Absensi siswa</p>
        </button>

        <button 
          @click="router.push('/pembimbing-industri/catatan')"
          class="group bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 text-left relative overflow-hidden"
        >
          <div class="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p class="font-bold text-gray-800 mb-0.5 text-center">Catatan</p>
          <p class="text-xs text-gray-500 text-center">Catatan siswa</p>
        </button>
      </div>

    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import { studentsService } from '../../services/students.service';
import { absensiService } from '../../services/absensi.service';
import AppLayout from '../../layouts/AppLayout.vue';

const router = useRouter();
const authStore = useAuthStore();

const studentsList = ref([]);
const absensiList = ref([]);

const totalStudents = computed(() => studentsList.value.length);

const todayAttendance = computed(() => {
  const today = new Date().toISOString().split('T')[0];
  return absensiList.value.filter(a => a.tanggal === today).length;
});

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat Pagi';
  if (hour < 15) return 'Selamat Siang';
  if (hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

async function handleLogout() {
  await authStore.logout();
  router.push('/login');
}

async function loadData() {
  try {
    const [studentsResponse, absensiResponse] = await Promise.all([
      studentsService.getMyStudents(),
      absensiService.getMyAbsensiRecords()
    ]);
    
    studentsList.value = studentsResponse.data || [];
    absensiList.value = absensiResponse.data || [];
  } catch (error) {
    console.error('Error loading dashboard data:', error);
  }
}

onMounted(() => {
  loadData();
});
</script>
