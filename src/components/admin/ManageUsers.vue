<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-4 pt-20">
    <div class="container mx-auto max-w-4xl">
      <h2 class="text-3xl font-bold text-white text-center mb-8">Gestión de Usuarios</h2>

      <!-- Crear Nuevo Usuario -->
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-blue-400/20 mb-8">
        <h3 class="text-2xl font-semibold text-white mb-6">Crear Nuevo Usuario</h3>
        <form @submit.prevent="createUser" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-semibold text-blue-100 mb-2">Usuario</label>
              <input v-model="newUser.username" type="text" placeholder="admin123" class="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/40 transition" required>
            </div>
            <div>
              <label class="block text-sm font-semibold text-blue-100 mb-2">Contraseña</label>
              <input v-model="newUser.password" type="password" placeholder="securePass123" class="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/40 transition" required>
            </div>
            <div>
              <label class="block text-sm font-semibold text-blue-100 mb-2">Rol</label>
              <select v-model="newUser.role" class="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/40 transition">
                <option value="analista" class="bg-slate-800">Analista</option>
                <option value="regulador" class="bg-slate-800">Regulador</option>
              </select>
            </div>
          </div>
          <button type="submit" class="w-full mt-6 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition transform hover:scale-105">
            Crear Usuario
          </button>
        </form>
      </div>

      <!-- Usuarios Existentes -->
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-blue-400/20">
        <h3 class="text-2xl font-semibold text-white mb-6">Usuarios Existentes</h3>
        <div class="space-y-4">
          <div v-for="user in users" :key="user.id" class="flex justify-between items-center bg-white/5 rounded-lg p-4 border border-blue-400/10">
            <div>
              <p class="text-white font-medium">{{ user.username }}</p>
              <p class="text-blue-200 text-sm">{{ user.role === 'analista' ? 'Analista' : 'Regulador' }}</p>
            </div>
            <div class="flex space-x-2">
              <button @click="resetPassword(user.id)" class="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg transition">
                Reset Password
              </button>
              <button @click="deleteUser(user.id)" class="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition">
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
      users: [
        { id: 1, username: 'analista', role: 'analista' },
        { id: 2, username: 'regulador', role: 'regulador' }
      ],
      newUser: { username: '', password: '', role: 'user' }
    };
  },
  methods: {
    createUser() {
      // Simular creación
      this.users.push({ ...this.newUser, id: Date.now() });
      this.newUser = { username: '', password: '', role: 'user' };
    },
    resetPassword(id) {
      // Simular reset
      alert('Contraseña reseteada para usuario ' + id);
    },
    deleteUser(id) {
      this.users = this.users.filter(u => u.id !== id);
    }
  }
};
</script>