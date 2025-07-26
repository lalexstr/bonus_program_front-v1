<template>
  <div class="space-y-4">
    <div class="bg-white rounded-xl p-4 shadow-lg border border-gray-200">
      <div id="reader"></div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { Html5QrcodeScanner } from 'html5-qrcode'

const emit = defineEmits(['code-scanned'])

let html5QrcodeScanner = null

onMounted(() => {
  html5QrcodeScanner = new Html5QrcodeScanner(
    "reader",
    { 
      fps: 10,
      qrbox: { width: 250, height: 250 },
      aspectRatio: 1.0,
      showTorchButtonIfSupported: true,
      showZoomSliderIfSupported: true,
      defaultZoomValueIfSupported: 2
    },
    /* verbose= */ false
  )

  html5QrcodeScanner.render((decodedText) => {
    emit('code-scanned', decodedText)
    html5QrcodeScanner.pause()
  }, (error) => {
    // Игнорируем ошибки сканирования
  })
})

onUnmounted(() => {
  if (html5QrcodeScanner) {
    html5QrcodeScanner.clear()
  }
})
</script>

<style scoped>
:deep(#reader) {
  width: 100% !important;
  border-radius: 0.75rem !important;
  overflow: hidden !important;
}

:deep(#reader__scan_region) {
  min-width: unset !important;
  min-height: unset !important;
  background: #fff !important;
}

:deep(#reader__scan_region img) {
  opacity: 0.8 !important;
}

:deep(#reader__camera_selection) {
  width: 100% !important;
  max-width: 400px !important;
  margin: 8px auto !important;
  padding: 8px !important;
  border-radius: 8px !important;
  border: 1px solid #e5e7eb !important;
  background-color: white !important;
  color: #374151 !important;
  font-size: 0.875rem !important;
}

:deep(#reader__dashboard_section_swaplink) {
  text-decoration: none !important;
  color: #e11d48 !important;
  font-weight: 500 !important;
}

:deep(#reader__dashboard_section_csr button) {
  background: #e11d48 !important;
  color: white !important;
  border: none !important;
  padding: 8px 16px !important;
  border-radius: 8px !important;
  font-weight: 500 !important;
  margin: 4px !important;
  cursor: pointer !important;
  transition: background-color 0.2s !important;
}

:deep(#reader__dashboard_section_csr button:hover) {
  background: #be123c !important;
}

:deep(#reader__status_span) {
  background: #f3f4f6 !important;
  color: #374151 !important;
  padding: 8px 16px !important;
  border-radius: 8px !important;
  font-size: 0.875rem !important;
  margin: 8px auto !important;
  display: inline-block !important;
}

:deep(.scan-region-highlight) {
  border: 2px solid #e11d48 !important;
  border-radius: 8px !important;
}

:deep(.scan-region-highlight-svg) {
  stroke: #e11d48 !important;
}

/* Стили для кнопок управления камерой */
:deep(#reader__dashboard_section_csr span) {
  background: white !important;
  border: 1px solid #e5e7eb !important;
  color: #374151 !important;
  padding: 8px 16px !important;
  border-radius: 8px !important;
  margin: 4px !important;
  display: inline-block !important;
  font-size: 0.875rem !important;
}

/* Стили для области сообщений */
:deep(#reader__status_container) {
  background: white !important;
  padding: 12px !important;
  border-top: 1px solid #e5e7eb !important;
}

/* Стили для кнопки закрытия */
:deep(#html5-qrcode-button-camera-stop) {
  background: #ef4444 !important;
  color: white !important;
}

:deep(#html5-qrcode-button-camera-stop:hover) {
  background: #dc2626 !important;
}

/* Стили для зум-слайдера */
:deep(input[type="range"]) {
  -webkit-appearance: none !important;
  appearance: none !important;
  height: 4px !important;
  background: #e5e7eb !important;
  border-radius: 4px !important;
  outline: none !important;
  margin: 12px 0 !important;
}

:deep(input[type="range"]::-webkit-slider-thumb) {
  -webkit-appearance: none !important;
  appearance: none !important;
  width: 16px !important;
  height: 16px !important;
  background: #e11d48 !important;
  border-radius: 50% !important;
  cursor: pointer !important;
  transition: background-color 0.2s !important;
}

:deep(input[type="range"]::-webkit-slider-thumb:hover) {
  background: #be123c !important;
}
</style> 