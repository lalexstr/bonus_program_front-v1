<template>
  <div class="space-y-8">
    <!-- Profile Section -->
    <div v-if="showProfile" class="space-y-6">
      <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
        <div class="text-center mb-6">
          <div class="w-20 h-20 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-2xl font-bold text-white">{{ user.name ? user.name.charAt(0).toUpperCase() : 'A' }}</span>
          </div>
          <h3 class="text-lg font-semibold text-gray-900">{{ user.name }}</h3>
          <p class="text-gray-600">{{ user.email }}</p>
          <p class="text-sm text-rose-600 mt-2">Администратор</p>
        </div>

        <button
          @click="$emit('logout')"
          class="w-full mt-6 bg-red-50 text-red-700 py-3 px-4 rounded-xl font-medium hover:bg-red-100 transition-colors"
        >
          Выйти из аккаунта
        </button>
      </div>
    </div>

    <!-- Main Dashboard Content -->
    <div v-else>
      <!-- Welcome Section -->
      <div class="text-center">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          Панель администратора
        </h1>
        <p class="text-gray-600">Управление бонусами клиентов</p>
      </div>

      <!-- Rest of the existing dashboard content -->
      <!-- QR Scanner Section -->
      <div v-if="!scannedUser" class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
        <div class="text-center mb-6">
          <h2 class="text-xl font-semibold text-gray-900 mb-2">Сканирование QR-кода</h2>
          <p class="text-gray-600">Отсканируйте QR-код клиента для управления бонусами</p>
        </div>

        <div class="space-y-6">
          <QRScanner @code-scanned="handleQRScanned" />

          <div class="relative">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-200"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-gray-500">или</span>
            </div>
          </div>

          <form @submit.prevent="handleQRSubmit" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                QR-код клиента
              </label>
              <input
                v-model="qrCode"
                type="text"
                class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                placeholder="Введите QR-код"
                required
              />
            </div>

            <button
              type="submit"
              :disabled="loading"
              class="w-full bg-rose-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-rose-600 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
            >
              <span v-if="loading">Поиск...</span>
              <span v-else>Найти клиента</span>
            </button>
          </form>
        </div>
      </div>

      <!-- User Bonus Management Section -->
      <div v-else class="space-y-6">
        <!-- User Info -->
        <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="text-xl font-semibold text-gray-900">{{ scannedUser.name }}</h2>
              <p class="text-gray-600">{{ scannedUser.email }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-gray-600">Текущий баланс</p>
              <p class="text-2xl font-bold text-rose-600">{{ scannedUser.bonusBalance.toLocaleString() }}</p>
            </div>
          </div>
          <button
            @click="resetScannedUser"
            class="text-gray-600 hover:text-gray-800 text-sm font-medium"
          >
            ← Сканировать другой код
          </button>
        </div>

        <!-- Bonus Actions -->
        <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
          <div class="space-y-6">
            <!-- Purchase Amount Input -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Сумма покупки (₽)
              </label>
              <input
                v-model="purchaseAmount"
                type="number"
                min="0"
                step="0.01"
                class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                placeholder="0.00"
                @input="handlePurchaseAmountChange"
              />
            </div>

            <!-- Action Tabs -->
            <div class="flex space-x-4">
              <button
                @click="activeTab = 'add'"
                class="flex-1 py-2 px-4 rounded-xl font-medium transition-all duration-200"
                :class="activeTab === 'add' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
              >
                Начислить
              </button>
              <button
                @click="activeTab = 'redeem'"
                class="flex-1 py-2 px-4 rounded-xl font-medium transition-all duration-200"
                :class="activeTab === 'redeem' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
              >
                Списать
              </button>
            </div>

            <!-- Add Bonus Section -->
            <div v-if="activeTab === 'add'" class="bg-green-50 rounded-xl p-4">
              <p class="text-sm text-green-700">
                К начислению: <span class="font-semibold">{{ calculateBonus }} бонусов</span>
              </p>
              <p class="text-xs text-green-600 mt-1">20% от суммы покупки</p>

              <button
                @click="handleAddBonus"
                :disabled="!purchaseAmount || loading"
                class="w-full mt-4 bg-green-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-green-600 transition-colors disabled:opacity-50"
              >
                <span v-if="loading">Начисление...</span>
                <span v-else>Начислить бонусы</span>
              </button>
            </div>

            <!-- Redeem Bonus Section -->
            <div v-if="activeTab === 'redeem'" class="bg-blue-50 rounded-xl p-4">
              <p class="text-sm text-blue-700">
                К списанию: <span class="font-semibold">{{ maxRedeemAmount }} бонусов</span>
              </p>
              <p class="text-xs text-blue-600 mt-1">40% от суммы покупки</p>

              <button
                @click="handleRedeemBonus"
                :disabled="!purchaseAmount || loading || maxRedeemAmount === 0"
                class="w-full mt-4 bg-blue-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-blue-600 transition-colors disabled:opacity-50"
              >
                <span v-if="loading">Списание...</span>
                <span v-else>Списать бонусы</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import bonusService from '@/services/bonusService'
import QRScanner from '@/components/QRScanner.vue'

const props = defineProps({
  user: {
    type: Object,
    required: true
  },
  showProfile: {
    type: Boolean,
    default: false
  }
})

defineEmits(['logout'])

const loading = ref(false)
const qrCode = ref('')
const scannedUser = ref(null)
const purchaseAmount = ref('')
const activeTab = ref('add')

// Вычисляемые значения
const calculateBonus = computed(() => {
  if (!purchaseAmount.value) return 0
  return Math.floor(Number(purchaseAmount.value) * 0.2) // 20% от суммы покупки
})

const maxRedeemAmount = computed(() => {
  if (!purchaseAmount.value) return 0
  return Math.min(
    Math.floor(Number(purchaseAmount.value) * 0.4), // 40% от суммы покупки
    scannedUser.value?.bonusBalance || 0 // Не больше текущего баланса
  )
})

// Методы
const handleQRSubmit = async () => {
  if (!qrCode.value) return

  console.log('Starting QR code scan with:', qrCode.value)

  loading.value = true
  try {
    const response = await bonusService.getBalance(qrCode.value)
    console.log('Found user:', response)
    scannedUser.value = response
  } catch (error) {
    console.error('Error in handleQRSubmit:', error)
    alert(error.message || 'Ошибка при поиске клиента')
  } finally {
    loading.value = false
  }
}

const handlePurchaseAmountChange = () => {
  // This method is no longer needed as redeemAmount is removed
}

const handleRedeemBonus = async () => {
  if (!purchaseAmount.value || !scannedUser.value || maxRedeemAmount.value === 0) return

  loading.value = true
  try {
    await bonusService.redeemBonus({
      qrCode: scannedUser.value.qrCode,
      amount: Number(purchaseAmount.value),
      bonusAmount: maxRedeemAmount.value
    })
    
    // Обновляем баланс пользователя
    const response = await bonusService.getBalance(scannedUser.value.qrCode)
    scannedUser.value = response
    
    alert('Бонусы успешно списаны')
    purchaseAmount.value = ''
  } catch (error) {
    console.error('Error in handleRedeemBonus:', error)
    alert(error.message || 'Ошибка при списании бонусов')
  } finally {
    loading.value = false
  }
}

const handleAddBonus = async () => {
  if (!purchaseAmount.value || !scannedUser.value) return

  console.log('Starting handleAddBonus with:', {
    qrCode: scannedUser.value.qrCode,
    amount: Number(purchaseAmount.value),
    scannedUser: scannedUser.value
  })

  loading.value = true
  try {
    await bonusService.addBonus({
      qrCode: scannedUser.value.qrCode,
      amount: Number(purchaseAmount.value)
    })
    
    // Обновляем баланс пользователя
    const response = await bonusService.getBalance(scannedUser.value.qrCode)
    scannedUser.value = response
    
    alert('Бонусы успешно начислены')
    purchaseAmount.value = ''
  } catch (error) {
    console.error('Error in handleAddBonus:', error)
    alert(error.message || 'Ошибка при начислении бонусов')
  } finally {
    loading.value = false
  }
}

const handleQRScanned = async (scannedCode) => {
  qrCode.value = scannedCode
  await handleQRSubmit()
}

const resetScannedUser = () => {
  scannedUser.value = null
  qrCode.value = ''
  purchaseAmount.value = ''
  activeTab.value = 'add'
}
</script> 