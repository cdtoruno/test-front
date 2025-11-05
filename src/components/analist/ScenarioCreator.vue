<template>
  <div class="min-h-screen bg-gradient-to-br from-green-950 via-emerald-950 to-green-900 p-4 pt-20">
    <div class="container mx-auto max-w-6xl">
      <h2 class="text-3xl font-bold text-white text-center mb-8">Creador de Escenarios</h2>

      <!-- Nombre del Escenario -->
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-green-400/20 mb-8">
        <h3 class="text-2xl font-semibold text-white mb-6">Información del Escenario</h3>
        <div class="mb-4">
          <label class="block text-sm font-semibold text-green-100 mb-2">Nombre del Escenario</label>
          <input v-model="scenario.name" type="text" placeholder="Ej: Escenario Base 2025" class="w-full px-4 py-3 bg-white/5 border border-green-400/30 rounded-lg text-white placeholder-green-300/50 focus:outline-none focus:border-green-400/60 focus:ring-1 focus:ring-green-400/40 transition">
        </div>
      </div>

      <!-- Productos -->
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-green-400/20 mb-8">
        <h3 class="text-2xl font-semibold text-white mb-6">Productos del Escenario</h3>
        <form @submit.prevent="addProduct" class="space-y-4 mb-6">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm font-semibold text-green-100 mb-2">Moneda</label>
              <select v-model="product.currency" class="w-full px-4 py-3 bg-white/5 border border-green-400/30 rounded-lg text-white focus:outline-none focus:border-green-400/60 focus:ring-1 focus:ring-green-400/40 transition">
                <option value="USD" class="bg-green-800">USD</option>
                <option value="EUR" class="bg-green-800">EUR</option>
                <option value="MXN" class="bg-green-800">MXN</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-semibold text-green-100 mb-2">Tipo de Producto</label>
              <input v-model="product.type" type="text" placeholder="Ej: Depósito a Plazo" class="w-full px-4 py-3 bg-white/5 border border-green-400/30 rounded-lg text-white placeholder-green-300/50 focus:outline-none focus:border-green-400/60 focus:ring-1 focus:ring-green-400/40 transition" required>
            </div>
            <div>
              <label class="block text-sm font-semibold text-green-100 mb-2">Beta de Traspaso</label>
              <input v-model="product.beta" type="number" step="0.01" placeholder="0.5" class="w-full px-4 py-3 bg-white/5 border border-green-400/30 rounded-lg text-white placeholder-green-300/50 focus:outline-none focus:border-green-400/60 focus:ring-1 focus:ring-green-400/40 transition" required>
            </div>
            <div>
              <label class="block text-sm font-semibold text-green-100 mb-2">Descripción</label>
              <input v-model="product.description" type="text" placeholder="Descripción breve" class="w-full px-4 py-3 bg-white/5 border border-green-400/30 rounded-lg text-white placeholder-green-300/50 focus:outline-none focus:border-green-400/60 focus:ring-1 focus:ring-green-400/40 transition">
            </div>
          </div>
          <div class="flex items-center space-x-4">
            <label class="flex items-center">
              <input v-model="product.transaccional" type="checkbox" class="mr-2">
              <span class="text-green-100">Transaccional</span>
            </label>
            <label class="flex items-center">
              <input v-model="product.stable" type="checkbox" class="mr-2">
              <span class="text-green-100">Stable</span>
            </label>
          </div>
          <button type="submit" class="w-full mt-6 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg transition transform hover:scale-105">
            Agregar Producto
          </button>
        </form>

        <!-- Lista de Productos -->
        <div class="space-y-4">
          <div v-for="prod in scenario.products" :key="prod.id" class="bg-white/5 rounded-lg p-4 border border-green-400/10">
            <div class="flex justify-between items-start">
              <div>
                <p class="text-white font-medium">{{ prod.currency }} - {{ prod.type }}</p>
                <p class="text-green-200 text-sm">Beta: {{ prod.beta }} | Transaccional: {{ prod.transaccional ? 'Sí' : 'No' }} | Stable: {{ prod.stable ? 'Sí' : 'No' }}</p>
                <p class="text-green-300 text-sm mt-1">{{ prod.description }}</p>
              </div>
              <button @click="removeProduct(prod.id)" class="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition">
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Choques -->
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-green-400/20 mb-8">
        <h3 class="text-2xl font-semibold text-white mb-6">Choques del Escenario</h3>
        <form @submit.prevent="addShock" class="space-y-4 mb-6">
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
            Agregar Choque
          </button>
        </form>

        <!-- Lista de Choques -->
        <div class="space-y-4">
          <div v-for="s in scenario.shocks" :key="s.id" class="bg-white/5 rounded-lg p-4 border border-green-400/10">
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

      <!-- Guardar Escenario -->
      <div class="text-center">
        <button @click="saveScenario" class="px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg transition transform hover:scale-105">
          Guardar Escenario
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      scenario: {
        name: '',
        products: [],
        shocks: []
      },
      product: { currency: 'USD', type: '', beta: 0, description: '', transaccional: false, stable: false },
      shock: { currency: 'USD', parallel: 0, short: 0, long: 0 }
    };
  },
  methods: {
    addProduct() {
      this.scenario.products.push({ ...this.product, id: Date.now() });
      this.product = { currency: 'USD', type: '', beta: 0, description: '', transaccional: false, stable: false };
    },
    removeProduct(id) {
      this.scenario.products = this.scenario.products.filter(p => p.id !== id);
    },
    addShock() {
      this.scenario.shocks.push({ ...this.shock, id: Date.now() });
      this.shock = { currency: 'USD', parallel: 0, short: 0, long: 0 };
    },
    removeShock(id) {
      this.scenario.shocks = this.scenario.shocks.filter(s => s.id !== id);
    },
    saveScenario() {
      // Simular guardar
      console.log('Escenario guardado:', this.scenario);
      alert('Escenario guardado exitosamente');
    }
  }
};
</script>