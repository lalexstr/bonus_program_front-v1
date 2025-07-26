<template>
  <div class="space-y-6">
    <div class="text-center">
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Профиль</h1>
      <p class="text-gray-600">Управление аккаунтом</p>
    </div>

    <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
      <div class="text-center mb-6">
        <div class="w-20 h-20 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <span class="text-2xl font-bold text-white">{{ user.name.charAt(0) }}</span>
        </div>
        <h3 class="text-lg font-semibold text-gray-900">{{ user.name }}</h3>
        <p class="text-gray-600">{{ user.email }}</p>
      </div>

      <div class="space-y-4">
        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <span class="font-medium text-gray-900">QR-код</span>
          <span class="text-gray-600 font-mono">{{ qrCode }}</span>
        </div>
        
        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <span class="font-medium text-gray-900">Баланс бонусов</span>
          <span class="text-rose-600 font-semibold">{{ balance.toLocaleString() }}</span>
        </div>

        <button
          @click="$emit('logout')"
          class="w-full bg-red-50 text-red-700 py-3 px-4 rounded-xl font-medium hover:bg-red-100 transition-colors"
        >
          Выйти из аккаунта
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  user: {
    type: Object,
    required: true
  },
  qrCode: {
    type: String,
    required: true
  },
  balance: {
    type: Number,
    required: true
  }
})

defineEmits(['logout'])
</script> 