<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-800 via-blue-800 to-slate-700 border-b border-blue-400/20 shadow-2xl">
    <div class="container mx-auto px-4 py-3 flex justify-between items-center">
      <h1 class="text-xl font-bold text-white">Admin Panel - IRRBB Tool</h1>
      <ul class="flex space-x-6">
        <li><router-link to="/admin/manage-users" class="text-blue-200 hover:text-white transition-colors duration-200 font-medium">Gestionar Usuarios</router-link></li>
        <li><button @click="logout" class="text-blue-200 hover:text-white transition-colors duration-200 font-medium">Cerrar Sesión</button></li>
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