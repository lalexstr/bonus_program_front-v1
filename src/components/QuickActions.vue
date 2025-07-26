<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
      <div class="flex items-center space-x-3 mb-4">
        <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
          <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-gray-900">Начисление бонусов</h3>
          <p class="text-sm text-gray-600">20% от суммы покупки</p>
        </div>
      </div>
      <button 
        @click="$emit('change-view', 'scanner')"
        class="w-full bg-green-50 text-green-700 py-3 px-4 rounded-xl font-medium hover:bg-green-100 transition-colors"
      >
        Сканировать QR
      </button>
    </div>

    <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
      <div class="flex items-center space-x-3 mb-4">
        <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
          <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-gray-900">Списание бонусов</h3>
          <p class="text-sm text-gray-600">До 40% от суммы покупки</p>
        </div>
      </div>
      <button 
        @click="$emit('change-view', 'scanner')"
        class="w-full bg-blue-50 text-blue-700 py-3 px-4 rounded-xl font-medium hover:bg-blue-100 transition-colors"
      >
        Использовать бонусы
      </button>
    </div>
  </div>
</template>

<script setup>
defineEmits(['change-view'])
</script> 