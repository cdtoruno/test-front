<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-green-800 via-green-700 to-emerald-800 border-b border-green-400/20 shadow-2xl">
    <div class="container mx-auto px-4 py-3 flex justify-between items-center">
      <h1 class="text-xl font-bold text-white">Analista Panel - IRRBB Tool</h1>
      <ul class="flex space-x-6">
        <li><router-link to="/analist/upload-files" class="text-green-200 hover:text-white transition-colors duration-200 font-medium">Subir Archivos</router-link></li>
        <li><router-link to="/analist/scenario-creator" class="text-green-200 hover:text-white transition-colors duration-200 font-medium">Creador de Escenarios</router-link></li>
        <li><router-link to="/analist/configure-shocks" class="text-green-200 hover:text-white transition-colors duration-200 font-medium">Configurar Choques</router-link></li>
        <li><router-link to="/analist/change-password" class="text-green-200 hover:text-white transition-colors duration-200 font-medium">Cambiar Contraseña</router-link></li>
        <li><button @click="logout" class="text-green-200 hover:text-white transition-colors duration-200 font-medium">Cerrar Sesión</button></li>
      </ul>
    </div>
  </nav>
</template>

<script>
export default {
  methods: {
    logout() {
      localStorage.removeItem('userRole');
      window.dispatchEvent(new CustomEvent('userRoleChanged', { detail: '' }));
      this.$router.push('/login');
    }
  }
};
</script>