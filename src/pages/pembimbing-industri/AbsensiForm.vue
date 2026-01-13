<template>
  <AppLayout>
   <div class="pb-24">
      <!-- Header -->
      <div class="flex items-center gap-4 mb-6 sticky top-0 bg-gray-50 z-20 py-2">
        <button 
          @click="router.back()" 
          class="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-200 flex items-center justify-center text-gray-600 hover:text-primary-600 hover:border-primary-200 transition-all active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h2 class="text-2xl font-bold text-gray-800">Isi Absensi</h2>
      </div>

      <!-- Date Selection Card -->
      <div class="bg-gradient-to-br from-primary-600 to-blue-500 rounded-3xl p-6 mb-6 text-white shadow-xl">
        <label class="block text-sm font-semibold mb-2 text-blue-100">Pilih Tanggal</label>
        <input
          v-model="selectedDate"
          type="date"
          class="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-3 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
          @change="loadStudentsAndAbsensi"
        />
        <p class="text-sm text-blue-100 mt-2">{{ formatDateLabel(selectedDate) }}</p>
      </div>

      <div v-if="loading" class="py-12 flex justify-center">
        <Loading text="Memuat data siswa..." />
      </div>

      <div v-else-if="students.length === 0" class="py-12">
        <EmptyState
          icon="👥"
          title="Tidak ada siswa"
          description="Belum ada siswa bimbingan untuk ditandai kehadirannya"
        />
      </div>

      <div v-else>
        <!-- Summary -->
        <div class="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-gray-100">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500">Total Siswa</p>
              <p class="text-2xl font-bold text-gray-800">{{ students.length }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-500">Sudah Ditandai</p>
              <p class="text-2xl font-bold text-primary-600">{{ markedCount }}</p>
            </div>
          </div>
        </div>

        <!-- Students List -->
        <div class="space-y-3">
          <div
            v-for="student in students"
            :key="student.id"
            class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
          >
            <div class="flex items-start gap-3 mb-3">
              <div class="w-10 h-10 bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                {{ getAvatarEmoji(student.name) }}
              </div>
              <div class="flex-1 min-w-0">
                <h4 class="font-bold text-gray-800">{{ student.name }}</h4>
                <p class="text-xs text-gray-500">{{ student.class }}</p>
              </div>
              <div v-if="student.attendance?.status" class="flex-shrink-0">
                <span class="text-xs px-2 py-1 rounded-full font-bold" :class="getStatusBadgeClass(student.attendance.status)">
                  {{ student.attendance.status }}
                </span>
              </div>
            </div>

            <!-- Status Buttons -->
            <div class="grid grid-cols-4 gap-2 mb-3">
              <button
                v-for="status in statusOptions"
                :key="status.value"
                @click="setStatus(student.id, status.value)"
                class="py-2.5 rounded-xl text-xs font-bold transition-all"
                :class="student.attendance?.status === status.value 
                  ? `${status.activeClass} shadow-md scale-105` 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
              >
                {{ status.label }}
              </button>
            </div>

            <!-- Keterangan (only show if status is set) -->
            <div v-if="student.attendance?.status">
              <input
                v-model="student.attendance.keterangan"
                type="text"
                placeholder="Keterangan (opsional)"
                class="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Save Button -->
        <div class="mt-6 pb-6">
          <button
            @click="handleSave"
            :disabled="loading || markedCount === 0"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg v-if="loading" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{{ loading ? 'Menyimpan...' : `Simpan ${markedCount} Absensi` }}</span>
          </button>
        </div>

        <!-- Error Display -->
        <div v-if="error" class="mt-4 bg-red-50 border border-red-200 rounded-xl p-4 shadow-lg">
          <div class="flex items-start gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            <p class="text-sm text-red-600 font-medium">{{ error }}</p>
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
import { studentsService } from '../../services/students.service';
import AppLayout from '../../layouts/AppLayout.vue';
import Loading from '../../components/Loading.vue';
import EmptyState from '../../components/EmptyState.vue';

const router = useRouter();

const selectedDate = ref(new Date().toISOString().split('T')[0]);
const students = ref([]);
const loading = ref(false);
const error = ref('');

const statusOptions = [
  { value: 'HADIR', label: 'Hadir', activeClass: 'bg-green-500 text-white' },
  { value: 'IZIN', label: 'Izin', activeClass: 'bg-yellow-500 text-white' },
  { value: 'SAKIT', label: 'Sakit', activeClass: 'bg-blue-500 text-white' },
  { value: 'ALPHA', label: 'Alpha', activeClass: 'bg-red-500 text-white' }
];

const markedCount = computed(() => {
  return students.value.filter(s => s.attendance?.status).length;
});

function getAvatarEmoji(name) {
  if (!name) return '👤';
  const emojis = ['👨‍🎓', '👩‍🎓', '🧑‍💻', '👨‍💻', '👩‍💻'];
  return emojis[name.length % emojis.length];
}

function getStatusBadgeClass(status) {
  const classes = {
    'HADIR': 'bg-green-100 text-green-700',
    'IZIN': 'bg-yellow-100 text-yellow-700',
    'SAKIT': 'bg-blue-100 text-blue-700',
    'ALPHA': 'bg-red-100 text-red-700'
  };
  return classes[status] || 'bg-gray-100 text-gray-700';
}

function formatDateLabel(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
}

function setStatus(studentId, status) {
  const student = students.value.find(s => s.id === studentId);
  if (student) {
    if (!student.attendance) {
      student.attendance = {};
    }
    student.attendance.status = status;
    if (!student.attendance.keterangan) {
      student.attendance.keterangan = '';
    }
  }
}

async function loadStudentsAndAbsensi() {
  try {
    loading.value = true;
    error.value = '';
    
    // Load students
    const studentsResponse = await studentsService.getMyStudents();
    const studentsList = studentsResponse.data || [];
    
    // Load existing attendance for selected date
    const absensiResponse = await absensiService.getMyAbsensiRecords();
    const allAbsensi = absensiResponse.data || [];
    
    console.log('All absensi:', allAbsensi);
    console.log('Selected date:', selectedDate.value);
    
    // Filter absensi for selected date (handle timezone properly)
    const dateAbsensi = allAbsensi.filter(a => {
      // Convert UTC timestamp to local date string
      const date = new Date(a.tanggal);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const localDateStr = `${year}-${month}-${day}`;
      
      console.log('Comparing:', localDateStr, 'with', selectedDate.value);
      return localDateStr === selectedDate.value;
    });
    
    console.log('Filtered absensi for date:', dateAbsensi);
    
    // Map students with their existing attendance
    students.value = studentsList.map(student => {
      const existing = dateAbsensi.find(a => a.student_id === student.id);
      
      console.log(`Student ${student.id} (${student.name}):`, existing ? 'HAS attendance' : 'NO attendance');
      
      // Initialize with proper reactive object
      const studentData = {
        ...student,
        attendance: existing ? {
          id: existing.id,
          status: existing.status,
          keterangan: existing.keterangan || ''
        } : null
      };
      
      return studentData;
    });
    
    console.log('Final students with attendance:', students.value);
  } catch (err) {
    console.error('Error loading data:', err);
    error.value = 'Gagal memuat data';
  } finally {
    loading.value = false;
  }
}

async function handleSave() {
  const attendanceData = students.value
    .filter(s => s.attendance?.status)
    .map(s => ({
      id: s.attendance.id, // Include ID if exists for update
      siswa_id: s.id,
      tanggal: selectedDate.value,
      status: s.attendance.status,
      keterangan: s.attendance.keterangan || ''
    }));

  if (attendanceData.length === 0) {
    error.value = 'Pilih minimal 1 siswa untuk ditandai kehadirannya';
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    // Save or update each attendance record
    await Promise.all(
      attendanceData.map(data => {
        if (data.id) {
          // Update existing
          return absensiService.updateAbsensi(data.id, {
            status: data.status,
            keterangan: data.keterangan
          });
        } else {
          // Create new
          return absensiService.createAbsensi({
            siswa_id: data.siswa_id,
            tanggal: data.tanggal,
            status: data.status,
            keterangan: data.keterangan
          });
        }
      })
    );
    
    router.push('/pembimbing-industri/absensi');
  } catch (err) {
    console.error('Error saving attendance:', err);
    error.value = err.response?.data?.message || 'Gagal menyimpan absensi';
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  loadStudentsAndAbsensi();
});
</script>
