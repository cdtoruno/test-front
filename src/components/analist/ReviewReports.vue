<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-950 via-violet-950 to-purple-900 p-4 pt-20">
    <div class="container mx-auto max-w-4xl">
      <h2 class="text-3xl font-bold text-white text-center mb-8">Revisar Reportes</h2>

      <div class="space-y-6">
        <div v-for="report in reports" :key="report.id" class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-purple-400/20">
          <div class="flex justify-between items-start mb-6">
            <div>
              <h3 class="text-2xl font-semibold text-white">{{ report.month }} {{ report.year }}</h3>
              <p class="text-purple-200">Estado: {{ report.status }}</p>
            </div>
            <div class="text-right">
              <p class="text-purple-200 text-sm">Enviado por: {{ report.submittedBy }}</p>
              <p class="text-purple-300 text-sm">{{ report.date }}</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 class="text-lg font-medium text-white mb-3">Configuraciones Utilizadas</h4>
              <div class="bg-white/5 rounded-lg p-4 border border-purple-400/10">
                <p class="text-purple-200 text-sm">{{ report.configs }}</p>
              </div>
            </div>
            <div>
              <h4 class="text-lg font-medium text-white mb-3">Insumos</h4>
              <div class="space-y-2">
                <div class="bg-white/5 rounded-lg p-3 border border-purple-400/10">
                  <p class="text-white text-sm font-medium">V1 - Flujos de Efectivo</p>
                  <p class="text-purple-200 text-xs">{{ report.v1File }}</p>
                </div>
                <div class="bg-white/5 rounded-lg p-3 border border-purple-400/10">
                  <p class="text-white text-sm font-medium">V2 - Curvas de Rendimiento</p>
                  <p class="text-purple-200 text-xs">{{ report.v2File }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="flex space-x-4">
            <button @click="viewDetails(report.id)" class="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-lg transition">
              Ver Detalles
            </button>
            <button @click="downloadReport(report.id)" class="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium rounded-lg transition">
              Descargar Reporte
            </button>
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
      reports: [
        {
          id: 1,
          month: 'Octubre',
          year: 2025,
          status: 'Listo para reportar',
          submittedBy: 'Analista Principal',
          date: '2025-10-26',
          configs: 'Choques configurados para USD y EUR. Escenarios con productos transaccionales y stable.',
          v1File: 'flujos_efectivo_oct_2025.xlsx',
          v2File: 'curvas_rendimiento_oct_2025.xlsx'
        },
        {
          id: 2,
          month: 'Septiembre',
          year: 2025,
          status: 'Pendiente de revisión',
          submittedBy: 'Analista Junior',
          date: '2025-09-30',
          configs: 'Configuración básica de choques.',
          v1File: 'flujos_sep_2025.xlsx',
          v2File: 'curvas_sep_2025.xlsx'
        }
      ]
    };
  },
  methods: {
    viewDetails(id) {
      // Simular ver detalles
      alert('Viendo detalles del reporte ' + id);
    },
    downloadReport(id) {
      // Simular descarga
      alert('Descargando reporte ' + id);
    }
  }
};
</script>