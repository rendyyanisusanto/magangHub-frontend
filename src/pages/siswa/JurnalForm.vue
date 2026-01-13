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
        <h2 class="text-2xl font-bold text-gray-800">
          {{ isEdit ? 'Edit Jurnal' : 'Jurnal Baru' }}
        </h2>
      </div>

      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 relative overflow-hidden">
        <!-- Shine effect top -->
        <div class="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-50 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>

        <form @submit.prevent="handleSubmit" class="relative z-10 space-y-6">
          <div class="space-y-6">
             <!-- Date Input -->
            <AppInput
              v-model="form.tanggal"
              type="date"
              label="Tanggal Kegiatan"
              required
              :error="errors.tanggal"
              icon="calendar"
            >
              <template #icon>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </template>
            </AppInput>

            <!-- Title Input -->
            <AppInput
              v-model="form.judul"
              type="text"
              label="Judul Kegiatan"
              placeholder="Contoh: Memperbaiki Jaringan LAN"
              required
              :error="errors.judul"
              icon="title"
            >
              <template #icon>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </template>
            </AppInput>

            <!-- Description Textarea -->
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                Deskripsi Kegiatan <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <textarea
                  v-model="form.deskripsi"
                  rows="5"
                  class="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none"
                  placeholder="Ceritakan detail kegiatan yang Anda lakukan..."
                  required
                ></textarea>
                <div class="absolute top-3 right-3 text-gray-300">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                </div>
              </div>
              <p v-if="errors.deskripsi" class="mt-1 text-sm text-red-600 ml-1">{{ errors.deskripsi }}</p>
            </div>

            <!-- Enhanced File Upload -->
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-2 ml-1">
                Dokumentasi (Opsional)
              </label>
              <input
                ref="fileInput"
                type="file"
                accept="image/*"
                @change="handleFileChange"
                class="hidden"
              />
              <div
                @click="$refs.fileInput.click()"
                class="relative border-2 border-dashed border-gray-300 hover:border-primary-400 rounded-2xl p-1 transition-colors cursor-pointer group bg-gray-50 hover:bg-white"
              >
                <div v-if="!photoPreview" class="py-8 text-center">
                  <div class="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p class="text-sm font-medium text-gray-700">Tap untuk upload foto</p>
                  <p class="text-xs text-gray-400 mt-1">JPG, PNG (Max 2MB)</p>
                </div>
                
                <div v-else class="relative">
                  <img :src="photoPreview" class="w-full h-64 object-cover rounded-xl" />
                  <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
                    <span class="text-white font-medium flex items-center gap-2">
                       <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                      Ganti Foto
                    </span>
                  </div>
                  <button 
                    @click.stop="removePhoto"
                    class="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
              <p v-if="errors.foto" class="mt-2 text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg border border-red-100 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {{ errors.foto }}
              </p>
            </div>
          </div>

          <div v-if="errors.general" class="mb-4 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start">
             <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            <p class="text-sm text-red-600 font-medium">{{ errors.general }}</p>
          </div>

          <div class="pt-4">
            <button
              type="submit"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex items-center justify-center gap-2"
              :disabled="loading"
            >
              <svg v-if="loading" class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>{{ loading ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Kirim Jurnal') }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { jurnalService } from '../../services/jurnal.service';
import AppLayout from '../../layouts/AppLayout.vue';
import AppInput from '../../components/AppInput.vue';
import AppButton from '../../components/AppButton.vue';

const router = useRouter();
const route = useRoute();

const isEdit = computed(() => !!route.params.id);

const form = ref({
  tanggal: new Date().toISOString().split('T')[0],
  judul: '',
  deskripsi: '',
});

const photoFile = ref(null);
const photoPreview = ref('');
const errors = ref({});
const loading = ref(false);

function handleFileChange(event) {
  const file = event.target.files[0];
  if (!file) return;

  // Validate file size (2MB)
  if (file.size > 2 * 1024 * 1024) {
    errors.value.foto = 'Ukuran file terlalu besar (max 2MB)';
    return;
  }

  // Validate file type
  if (!file.type.startsWith('image/')) {
    errors.value.foto = 'File harus berupa gambar';
    return;
  }

  photoFile.value = file;
  errors.value.foto = '';

  // Preview
  const reader = new FileReader();
  reader.onload = (e) => {
    photoPreview.value = e.target.result;
  };
  reader.readAsDataURL(file);
}

function removePhoto() {
  photoFile.value = null;
  photoPreview.value = '';
}

async function handleSubmit() {
  errors.value = {};
  
  // Basic validation
  if (!form.value.judul) errors.value.judul = 'Judul wajib diisi';
  if (!form.value.deskripsi) errors.value.deskripsi = 'Deskripsi wajib diisi';
  
  if (Object.keys(errors.value).length > 0) return;

  loading.value = true;

  try {
    if (isEdit.value) {
      await jurnalService.updateJurnal(route.params.id, form.value, photoFile.value);
    } else {
      await jurnalService.createJurnal(form.value, photoFile.value);
    }

    router.push('/siswa/jurnal');
  } catch (error) {
    console.error('Error saving jurnal:', error);
    const errorMsg = error.response?.data?.message || 'Gagal menyimpan jurnal';
    errors.value.general = errorMsg;
  } finally {
    loading.value = false;
  }
}

onMounted(async () => {
  if (isEdit.value) {
    try {
      const response = await jurnalService.getMyJurnal();
      // In real app, create getJurnalById service. using find for now as robust-enough fallback for prototype
      const jurnal = response.data.find(j => j.id == route.params.id);
      
      if (jurnal) {
        form.value = {
          tanggal: jurnal.tanggal,
          judul: jurnal.judul,
          deskripsi: jurnal.deskripsi,
        };
        if (jurnal.foto) {
          const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
          photoPreview.value = `${apiBaseUrl.replace('/api', '')}/uploads/${jurnal.foto}`;
        }
      }
    } catch (error) {
      console.error('Error loading jurnal:', error);
    }
  }
});
</script>


