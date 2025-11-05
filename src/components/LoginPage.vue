<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center p-4"
  >
    <div class="w-full max-w-md">
      <div
        class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-blue-400/20"
      >
        <!-- Header -->
        <div class="text-center mb-8">
          <div
            class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl mb-4"
          >
            <svg
              class="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h1 class="text-2xl font-bold text-white mb-2">
            Inicio de sesión - IRRBB tool
          </h1>
          <p class="text-blue-200 text-sm">
            Herramienta de Gestión del Riesgo de Tasas de Interés
          </p>
        </div>

        <!-- Form -->
        <form class="space-y-4">
          <!-- Username -->
          <div>
            <label
              for="username"
              class="block text-sm font-semibold text-blue-100 mb-2"
            >
              Usuario
            </label>
            <input
              id="username"
              v-model="form.username"
              type="text"
              placeholder="BC-12345"
              class="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/40 transition"
            />
          </div>
          <span v-if="errors.username" class="text-red-400 text-sm">{{ errors.username }}</span>

          <!-- Password -->
          <div>
            <label
              for="password"
              class="block text-sm font-semibold text-blue-100 mb-2"
            >
              Contraseña
            </label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              placeholder="securePass123"
              class="w-full px-4 py-3 bg-white/5 border border-blue-400/30 rounded-lg text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400/60 focus:ring-1 focus:ring-blue-400/40 transition"
            />
          </div>
            <span v-if="errors.password" class="text-red-400 text-sm">{{ errors.password }}</span>
          <!-- Login Button -->
          <button
            type="submit"
            @click.prevent="handleSubmit"
            :disabled="isLoading"
            class="w-full mt-6 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <span v-if="!isLoading">Acceder</span>
            <span v-else class="flex items-center justify-center gap-2">
              <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                />
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Ingresando al sistema...
            </span>
          </button>
        </form>
        <!-- Error Message -->
        <div v-if="errors.general" class="mt-4 p-3 bg-red-600/20 border border-red-400/30 text-red-200 rounded-lg text-sm">
            {{ errors.general }}
        </div>

          <!-- Footer -->
        <div class="text-center mt-6 text-blue-200/60 text-sm">
          <p>Powered by Terroncitos</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'; 

export default {
    data() {
        return {
            form: {
                username: '',
                password: ''
            },
            isLoading: false,
            errors: {
                username: '',
                password: '',
                general: ''
            }
        }
    },
    methods: {
        validateForm() {
            let isValid = true;
            this.errors.username = '';
            this.errors.password = '';

            if (!this.form.username) {
                this.errors.username = 'El nombre de usuario es obligatorio.';
                isValid = false;
            }

            if (!this.form.password) {
                this.errors.password = 'La contraseña es obligatoria.';
                isValid = false;
            }

            return isValid;
        },

        handleSubmit() {
            this.isLoading = true;
            this.errors = { username: '', password: '', general: '' };

            if (!this.validateForm()) {
                this.isLoading = false;
                return;
            }

            const credentials = {
                admin: { username: 'admin', password: 'admin123' },
                analista: { username: 'analista', password: 'analista123' },
                regulador: { username: 'regulador', password: 'regulador123' }
            };
            let loggedInRole = null;
            for (let role in credentials) {
                if (this.form.username === credentials[role].username && this.form.password === credentials[role].password) {
                    loggedInRole = role;
                    break;
                }
            }

            setTimeout(() => {
                if (loggedInRole) {
                    localStorage.setItem('userRole', loggedInRole);
                    window.dispatchEvent(new CustomEvent('userRoleChanged', { detail: loggedInRole }));
                    this.$router.push('/');
                } else {
                    this.errors.general = 'Credenciales inválidas. Por favor, inténtelo de nuevo.';
                }
                this.isLoading = false;
            }, 2000);
        }

    }
}


</script>
