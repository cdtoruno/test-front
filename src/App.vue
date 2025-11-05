<template>
  <div>
    <AdminNavBar v-if="userRole === 'admin' && $route.path !== '/login'" />
    <AnalistNavBar v-if="userRole === 'analista' && $route.path !== '/login'" />
    <RegulatorNavBar v-if="userRole === 'regulador' && $route.path !== '/login'" />
    <router-view />
  </div>
</template>

<script>
import AdminNavBar from './components/admin/AdminNavBar.vue';
import AnalistNavBar from './components/analist/AnalistNavBar.vue';
import RegulatorNavBar from './components/regulator/RegulatorNavBar.vue';

export default {
  components: {
    AdminNavBar,
    AnalistNavBar,
    RegulatorNavBar
  },
  data() {
    return {
      userRole: localStorage.getItem('userRole') || ''
    };
  },
  mounted() {
    window.addEventListener('userRoleChanged', (e) => {
      this.userRole = e.detail;
    });
  }
};
</script>
