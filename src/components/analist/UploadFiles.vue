<template>
  <div class="min-h-screen bg-gradient-to-br from-green-950 via-emerald-950 to-green-900 p-4 pt-20">
    <div class="container mx-auto max-w-2xl">
      <h2 class="text-3xl font-bold text-white text-center mb-8">Subir Archivos</h2>

      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-green-400/20 space-y-6">
        <!-- Subir V1 -->
        <div>
          <h3 class="text-xl font-semibold text-white mb-4">Subir V1 - Flujos de Efectivo Proyectados</h3>
          <div class="border-2 border-dashed border-green-400/30 rounded-lg p-6 text-center hover:border-green-400/50 transition">
            <input type="file" @change="handleV1Upload" class="hidden" id="v1-file">
            <label for="v1-file" class="cursor-pointer">
              <svg class="w-12 h-12 text-green-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
              </svg>
              <p class="text-green-200">Haz clic para seleccionar archivo V1</p>
              <p class="text-green-300 text-sm mt-2">{{ v1File ? v1File.name : 'Ningún archivo seleccionado' }}</p>
            </label>
          </div>
        </div>

        <!-- Subir V2 -->
        <div>
          <h3 class="text-xl font-semibold text-white mb-4">Subir V2 - Curvas de Rendimiento</h3>
          <div class="border-2 border-dashed border-green-400/30 rounded-lg p-6 text-center hover:border-green-400/50 transition">
            <input type="file" @change="handleV2Upload" class="hidden" id="v2-file">
            <label for="v2-file" class="cursor-pointer">
              <svg class="w-12 h-12 text-green-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
              </svg>
              <p class="text-green-200">Haz clic para seleccionar archivo V2</p>
              <p class="text-green-300 text-sm mt-2">{{ v2File ? v2File.name : 'Ningún archivo seleccionado' }}</p>
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      v1File: null,
      v2File: null
    };
  },
  methods: {
    handleV1Upload(event) {
      this.v1File = event.target.files[0];
      console.log('V1 uploaded:', this.v1File);
    },
    handleV2Upload(event) {
      this.v2File = event.target.files[0];
      console.log('V2 uploaded:', this.v2File);
    }
  }
};
</script>