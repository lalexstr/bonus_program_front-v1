<template>
  <div class="space-y-6">
    <div class="text-center">
      <h1 class="text-2xl font-bold text-gray-900 mb-2">История операций</h1>
      <p class="text-gray-600">Все ваши транзакции</p>
    </div>

    <div v-if="loading" class="text-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto"></div>
      <p class="text-gray-600 mt-4">Загрузка истории операций...</p>
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-600 p-6 rounded-xl text-center">
      {{ error }}
      <button 
        @click="loadHistory" 
        class="block mx-auto mt-4 text-sm underline hover:no-underline"
      >
        Попробовать снова
      </button>
    </div>

    <TransactionsList
      v-else
      title="История операций"
      :transactions="transactions"
      :show-view-all="false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import bonusService from '@/services/bonusService'
import TransactionsList from '@/components/TransactionsList.vue'

const props = defineProps({
  qrCode: {
    type: String,
    required: true
  }
})

const loading = ref(false)
const error = ref('')
const transactions = ref([])

const loadHistory = async () => {
  loading.value = true
  error.value = ''

  try {
    const response = await bonusService.getHistory(props.qrCode)
    
    transactions.value = response.transactions.map(transaction => ({
      id: transaction.id,
      type: transaction.type, // CREDIT или DEBIT из базы данных
      amount: Math.abs(Number(transaction.amount)) || 0, // Используем абсолютное значение
      description: transaction.description || '',
      date: transaction.createdAt 
        ? new Date(transaction.createdAt).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })
        : 'Дата не указана'
    }))
  } catch (err) {
    error.value = err.message
    transactions.value = []
  } finally {
    loading.value = false
  }
}

// Загружаем историю при монтировании компонента
onMounted(loadHistory)
</script> 