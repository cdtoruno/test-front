<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-4">
    <div class="text-center">
      <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-blue-400/20 max-w-md">
        <h1 class="text-3xl font-bold text-white mb-4">Bienvenido al IRRBB Tool</h1>
        <p class="text-blue-200 mb-6">Herramienta de Gestión del Riesgo de Tasas de Interés</p>
        <p class="text-white font-medium mb-4">Hola, {{ userRole === 'admin' ? 'Administrador' : userRole === 'analista' ? 'Analista' : 'Regulador' }}!</p>
        <button @click="logout" class="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition transform hover:scale-105">
          Cerrar Sesión
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      userRole: localStorage.getItem('userRole')
    };
  },
  mounted() {
    if (!this.userRole) {
      this.$router.push('/login');
    } else {
      // Redirigir a la página principal según el rol
      if (this.userRole === 'admin') {
        this.$router.push('/admin/manage-users');
      } else if (this.userRole === 'analista') {
        this.$router.push('/analist/upload-files');
      } else if (this.userRole === 'regulador') {
        this.$router.push('/regulator/review-reports');
      }
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('userRole');
      window.dispatchEvent(new CustomEvent('userRoleChanged', { detail: '' }));
      this.userRole = null;
      this.$router.push('/login');
    }
  }
};
</script>
