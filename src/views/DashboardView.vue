<template>
  <div class="space-y-8">
    <!-- Welcome Section -->
    <div class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">
        Добро пожаловать, {{ user.name }}!
      </h1>
      <p class="text-gray-600">Управляйте своими бонусами легко и удобно</p>
    </div>

    <div v-if="loading" class="text-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500 mx-auto"></div>
      <p class="text-gray-600 mt-4">Загрузка данных...</p>
    </div>

    <div v-else-if="error" class="bg-red-50 text-red-600 p-6 rounded-xl text-center">
      {{ error }}
      <button 
        v-if="canRetry"
        @click="loadData" 
        class="block mx-auto mt-4 text-sm underline hover:no-underline"
      >
        Попробовать снова
      </button>
    </div>

    <template v-else>
      <BalanceCard
        :balance="balanceData.currentBalance || 0"
        :monthly-earned="balanceData.monthlyEarned || 0"
        :monthly-spent="balanceData.monthlySpent || 0"
      />

      <QRCodeCard :qr-code="qrCode" />

      <!-- Recent Transactions -->
      <TransactionsList
        v-if="recentTransactions.length > 0"
        title="Последние операции"
        :transactions="recentTransactions"
        :show-view-all="true"
        @view-all="$emit('change-view', 'history')"
      />

      <div v-else class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100 text-center text-gray-600">
        У вас пока нет операций
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import bonusService from '@/services/bonusService'
import BalanceCard from '@/components/BalanceCard.vue'
import QRCodeCard from '@/components/QRCodeCard.vue'
import TransactionsList from '@/components/TransactionsList.vue'
import logger from '@/utils/logger'

const props = defineProps({
  user: {
    type: Object,
    required: true
  },
  qrCode: {
    type: String,
    required: true,
    default: ''
  }
})

const loading = ref(false)
const error = ref('')
const balanceData = ref({
  currentBalance: 0,
  monthlyEarned: 0,
  monthlySpent: 0
})
const recentTransactions = ref([])

// Вычисляемое свойство для определения, можно ли повторить запрос
const canRetry = computed(() => {
  return error.value !== 'QR-код не предоставлен' && error.value !== ''
})

const calculateMonthlyStats = (transactions) => {
  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  return transactions.reduce((stats, transaction) => {
    const transactionDate = new Date(transaction.createdAt)
    if (transactionDate >= startOfMonth) {
      if (transaction.type === 'CREDIT') {
        stats.monthlyEarned += Math.abs(Number(transaction.amount))
      } else {
        stats.monthlySpent += Math.abs(Number(transaction.amount))
      }
    }
    return stats
  }, { monthlyEarned: 0, monthlySpent: 0 })
}

const loadData = async () => {
  if (!props.qrCode) {
    logger.warn('QR code is missing:', props.qrCode)
    return
  }

  logger.info('Loading data with QR code:', props.qrCode)
  loading.value = true
  error.value = null

  try {
    logger.debug('Making API calls with QR code:', props.qrCode)
    const [balanceResponse, historyResponse] = await Promise.all([
      bonusService.getBalance(props.qrCode),
      bonusService.getHistory(props.qrCode)
    ])

    logger.debug('API responses:', { balanceResponse, historyResponse })

    // Обновляем баланс
    balanceData.value = {
      currentBalance: balanceResponse.bonusBalance || 0,
      monthlyEarned: 0,
      monthlySpent: 0
    }

    // Обрабатываем транзакции
    const currentDate = new Date()
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)

    // Фильтруем и обрабатываем транзакции текущего месяца
    const monthlyTransactions = historyResponse.transactions.filter(transaction => {
      const transactionDate = new Date(transaction.createdAt || transaction.date)
      return transactionDate >= firstDayOfMonth
    })

    // Считаем месячную статистику
    monthlyTransactions.forEach(transaction => {
      if (transaction.type === 'CREDIT') {
        balanceData.value.monthlyEarned += Math.abs(transaction.amount)
      } else if (transaction.type === 'DEBIT') {
        balanceData.value.monthlySpent += Math.abs(transaction.amount)
      }
    })

    // Обновляем список транзакций для отображения
    recentTransactions.value = historyResponse.transactions.map(transaction => ({
      id: transaction.id,
      type: transaction.type,
      amount: Math.abs(transaction.amount),
      description: transaction.description,
      date: new Date(transaction.createdAt || transaction.date).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    }))

    logger.debug('Updated balance data:', balanceData.value)
    logger.debug('Updated transactions:', recentTransactions.value)

  } catch (err) {
    logger.error('Error loading data:', err)
    error.value = err.message || 'Ошибка при загрузке данных'
  } finally {
    loading.value = false
  }
}

defineEmits(['change-view'])

// Загружаем данные при монтировании компонента
onMounted(() => {
  logger.info('Component mounted, QR code:', props.qrCode)
  loadData()
})
</script> 