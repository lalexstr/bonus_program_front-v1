<template>
  <div class="space-y-6">
    <div class="text-center">
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Профиль</h1>
      <p class="text-gray-600">Управление аккаунтом</p>
    </div>

    <div v-if="loading" class="text-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto"></div>
      <p class="text-gray-600 mt-4">Загрузка данных...</p>
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-600 p-6 rounded-xl text-center">
      {{ error }}
      <button 
        @click="loadBalance" 
        class="block mx-auto mt-4 text-sm underline hover:no-underline"
      >
        Попробовать снова
      </button>
    </div>

    <div v-else class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
      <div class="text-center mb-6">
        <div class="w-20 h-20 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <span class="text-2xl font-bold text-white">{{ user.name ? user.name.charAt(0).toUpperCase() : 'U' }}</span>
        </div>
        <h3 class="text-lg font-semibold text-gray-900">{{ user.name }}</h3>
        <p class="text-gray-600">{{ user.email }}</p>
      </div>

      <div class="space-y-4">
        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <span class="font-medium text-gray-900">Баланс бонусов</span>
          <span class="text-rose-600 font-semibold">{{ formatNumber(balance) }}</span>
        </div>
      </div>

      <button
        @click="$emit('logout')"
        class="w-full mt-6 bg-red-50 text-red-700 py-3 px-4 rounded-xl font-medium hover:bg-red-100 transition-colors"
      >
        Выйти из аккаунта
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import bonusService from '@/services/bonusService'

const props = defineProps({
  user: {
    type: Object,
    required: true
  },
  qrCode: {
    type: String,
    required: true
  }
})

defineEmits(['logout'])

const balance = ref(0)
const loading = ref(false)
const error = ref(null)

const formatNumber = (value) => {
  return (value || 0).toLocaleString('ru-RU')
}

const loadBalance = async () => {
  if (!props.qrCode) {
    console.log('QR code is missing:', props.qrCode)
    return
  }

  loading.value = true
  error.value = null

  try {
    const response = await bonusService.getBalance(props.qrCode)
    balance.value = response.bonusBalance || 0
  } catch (err) {
    console.error('Error loading balance:', err)
    error.value = err.message || 'Ошибка при загрузке баланса'
    balance.value = 0
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadBalance()
})
</script> 