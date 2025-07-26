<template>
  <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
    <div class="text-center">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Ваш QR-код</h3>
      <div class="w-48 h-48 mx-auto bg-gray-100 rounded-xl flex items-center justify-center mb-4">
        <QRCode
          v-if="qrCode"
          :value="qrCode"
          :size="160"
          level="H"
          class="rounded-xl"
          render-as="svg"
        />
        <svg v-else class="w-32 h-32 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      </div>
      <p class="text-sm text-gray-600 mb-4">
        Покажите этот код кассиру для начисления или списания бонусов
      </p>
      <p class="text-xs text-gray-500 font-mono bg-gray-100 px-3 py-2 rounded-lg inline-block break-all">
        {{ qrCode }}
      </p>
    </div>
  </div>
</template>

<script setup>
import QRCode from 'qrcode.vue'

defineProps({
  qrCode: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.qr-container {
  transition: all 0.3s ease;
}

.qr-container:hover {
  transform: scale(1.02);
}
</style> 