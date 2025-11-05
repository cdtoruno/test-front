<template>
  <div class="min-h-screen bg-gradient-to-br from-green-950 via-emerald-950 to-green-900 p-4 pt-20">
    <div class="container mx-auto max-w-4xl">
      <h2 class="text-3xl font-bold text-white text-center mb-8">Configurar Choques</h2>

      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-green-400/20 mb-8">
        <h3 class="text-2xl font-semibold text-white mb-6">Agregar Configuración de Choques</h3>
        <form @submit.prevent="addShock" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm font-semibold text-green-100 mb-2">Moneda</label>
              <select v-model="shock.currency" class="w-full px-4 py-3 bg-white/5 border border-green-400/30 rounded-lg text-white focus:outline-none focus:border-green-400/60 focus:ring-1 focus:ring-green-400/40 transition">
                <option value="USD" class="bg-green-800">USD</option>
                <option value="EUR" class="bg-green-800">EUR</option>
                <option value="MXN" class="bg-green-800">MXN</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-semibold text-green-100 mb-2">Choque Paralelo (%)</label>
              <input v-model="shock.parallel" type="number" step="0.01" placeholder="1.5" class="w-full px-4 py-3 bg-white/5 border border-green-400/30 rounded-lg text-white placeholder-green-300/50 focus:outline-none focus:border-green-400/60 focus:ring-1 focus:ring-green-400/40 transition" required>
            </div>
            <div>
              <label class="block text-sm font-semibold text-green-100 mb-2">Choque Corto (%)</label>
              <input v-model="shock.short" type="number" step="0.01" placeholder="2.0" class="w-full px-4 py-3 bg-white/5 border border-green-400/30 rounded-lg text-white placeholder-green-300/50 focus:outline-none focus:border-green-400/60 focus:ring-1 focus:ring-green-400/40 transition" required>
            </div>
            <div>
              <label class="block text-sm font-semibold text-green-100 mb-2">Choque Largo (%)</label>
              <input v-model="shock.long" type="number" step="0.01" placeholder="-1.0" class="w-full px-4 py-3 bg-white/5 border border-green-400/30 rounded-lg text-white placeholder-green-300/50 focus:outline-none focus:border-green-400/60 focus:ring-1 focus:ring-green-400/40 transition" required>
            </div>
          </div>
          <button type="submit" class="w-full mt-6 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg transition transform hover:scale-105">
            Agregar Configuración
          </button>
        </form>
      </div>

      <!-- Lista de Choques -->
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-green-400/20">
        <h3 class="text-2xl font-semibold text-white mb-6">Configuraciones de Choques</h3>
        <div class="space-y-4">
          <div v-for="s in shocks" :key="s.id" class="bg-white/5 rounded-lg p-4 border border-green-400/10">
            <div class="flex justify-between items-center">
              <div>
                <p class="text-white font-medium">{{ s.currency }}</p>
                <div class="text-green-200 text-sm space-x-4">
                  <span>Paralelo: {{ s.parallel }}%</span>
                  <span>Corto: {{ s.short }}%</span>
                  <span>Largo: {{ s.long }}%</span>
                </div>
              </div>
              <button @click="removeShock(s.id)" class="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition">
                Eliminar
              </button>
            </div>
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
      shocks: [],
      shock: { currency: 'USD', parallel: 0, short: 0, long: 0 }
    };
  },
  methods: {
    addShock() {
      this.shocks.push({ ...this.shock, id: Date.now() });
      this.shock = { currency: 'USD', parallel: 0, short: 0, long: 0 };
    },
    removeShock(id) {
      this.shocks = this.shocks.filter(s => s.id !== id);
    }
  }
};
</script>