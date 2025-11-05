<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-4 pt-20">
    <div class="w-full max-w-md">
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-blue-400/20">
        <div class="text-center mb-8">
          <h2 class="text-2xl font-bold text-white mb-2">Cambiar Contraseña</h2>
          <p class="text-blue-200 text-sm">Ingresa tu contraseña actual y la nueva</p>
        </div>

        <form @submit.prevent="changePassword" class="space-y-4">
          <div>
            <label class="block text-sm font-semibold text-blue-100 mb-2">Contraseña Actual</label>
            <input v-model="oldPassword" type="password" placeholder="Tu contraseña actual" class="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/40 transition" required>
          </div>
          <div>
            <label class="block text-sm font-semibold text-blue-100 mb-2">Nueva Contraseña</label>
            <input v-model="newPassword" type="password" placeholder="Nueva contraseña segura" class="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/40 transition" required>
          </div>
          <div>
            <label class="block text-sm font-semibold text-blue-100 mb-2">Confirmar Nueva Contraseña</label>
            <input v-model="confirmPassword" type="password" placeholder="Repite la nueva contraseña" class="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/40 transition" required>
          </div>
          <button type="submit" :disabled="!isFormValid" class="w-full mt-6 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold rounded-lg transition transform hover:scale-105 disabled:hover:scale-100 disabled:opacity-50">
            Cambiar Contraseña
          </button>
        </form>

        <div v-if="message" class="mt-4 p-3 bg-green-600/20 border border-green-400/30 text-green-200 rounded-lg text-sm">
          {{ message }}
        </div>
        <div v-if="error" class="mt-4 p-3 bg-red-600/20 border border-red-400/30 text-red-200 rounded-lg text-sm">
          {{ error }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
      message: '',
      error: ''
    };
  },
  computed: {
    isFormValid() {
      return this.oldPassword && this.newPassword && this.confirmPassword && this.newPassword === this.confirmPassword;
    }
  },
  methods: {
    changePassword() {
      this.message = '';
      this.error = '';

      if (this.newPassword !== this.confirmPassword) {
        this.error = 'Las contraseñas no coinciden.';
        return;
      }

      // Simular cambio
      setTimeout(() => {
        this.message = 'Contraseña cambiada exitosamente.';
        this.oldPassword = '';
        this.newPassword = '';
        this.confirmPassword = '';
      }, 1000);
    }
  }
};
</script>