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
                {{ getAvatarEmoji(authStore.userName) }}
              </div>
              <div>
                <p class="text-blue-100 text-sm font-medium mb-0.5">{{ getGreeting() }},</p>
                <h2 class="text-xl font-bold tracking-wide">{{ authStore.userName }}</h2>
                <div class="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-white/20 border border-white/20 mt-2">
                  <span class="text-xs font-semibold tracking-wider">SISWA PKL</span>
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
              <p class="text-blue-100 text-xs mb-1">Total Jurnal</p>
              <p class="text-2xl font-bold">{{ totalJurnal }}</p>
            </div>
            <div class="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10">
              <p class="text-blue-100 text-xs mb-1">Status Hari Ini</p>
              <p class="font-bold flex items-center gap-1.5" :class="hasJurnalToday ? 'text-green-300' : 'text-yellow-300'">
                <span class="w-2 h-2 rounded-full" :class="hasJurnalToday ? 'bg-green-400' : 'bg-yellow-400'"></span>
                {{ hasJurnalToday ? 'Selesai' : 'Belum' }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions Grid -->
      <h3 class="text-gray-800 font-bold text-lg mb-4 px-1">Menu Utama</h3>
      <div class="grid grid-cols-2 gap-4 mb-8">
        <button 
          @click="router.push('/siswa/jurnal/create')"
          class="group bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 text-left relative overflow-hidden"
        >
          <div class="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <p class="font-bold text-gray-800 mb-0.5">Isi Jurnal</p>
          <p class="text-xs text-gray-500">Laporan harian PKL</p>
        </button>

        <button 
          @click="router.push('/siswa/jurnal')"
          class="group bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 text-left relative overflow-hidden"
        >
          <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <p class="font-bold text-gray-800 mb-0.5">Riwayat</p>
          <p class="text-xs text-gray-500">Lihat semua jurnal</p>
        </button>
      </div>

    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import { jurnalService } from '../../services/jurnal.service';
import AppLayout from '../../layouts/AppLayout.vue';

const router = useRouter();
const authStore = useAuthStore();

const jurnalList = ref([]);

const hasJurnalToday = computed(() => {
  const today = new Date().toISOString().split('T')[0];
  return jurnalList.value.some(j => j.tanggal === today);
});

const totalJurnal = computed(() => jurnalList.value.length);

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 11) return 'Selamat Pagi';
  if (hour < 15) return 'Selamat Siang';
  if (hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

function getAvatarEmoji(name) {
  if (!name) return '👤';
  // Deterministic emoji based on name length just for fun variety
  const emojis = ['👨‍🎓', '👩‍🎓', '🧑‍💻', '👨‍💻', '👩‍💻'];
  return emojis[name.length % emojis.length];
}

async function handleLogout() {
  await authStore.logout();
  router.push('/login');
}

async function loadJurnal() {
  try {
    const response = await jurnalService.getMyJurnal();
    jurnalList.value = response.data || [];
  } catch (error) {
    console.error('Error loading jurnal:', error);
  }
}

onMounted(() => {
  loadJurnal();
});
</script>
