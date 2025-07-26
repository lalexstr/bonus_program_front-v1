<template>
  <div class="space-y-8 pb-20">
    <!-- Welcome Section -->
    <div class="text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">
        Панель суперадминистратора
      </h1>
      <p class="text-gray-600">Управление администраторами и массовые операции</p>
    </div>

    <!-- Mass Bonus Section -->
    <div v-if="currentView === 'bonus'" class="space-y-6">
      <!-- QR Scanner Section -->
      <div v-if="!scannedUser" class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
        <div class="text-center mb-6">
          <h2 class="text-xl font-semibold text-gray-900 mb-2">Сканирование QR-кода</h2>
          <p class="text-gray-600">Отсканируйте QR-код клиента для управления бонусами</p>
        </div>

        <!-- Camera Scanner -->
        <div class="mb-6">
          <QRScanner @code-scanned="handleQRScanned" />
        </div>

        <!-- Manual Input -->
        <div class="relative">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-200"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white text-gray-500">или</span>
          </div>
        </div>

        <form @submit.prevent="handleQRSubmit" class="mt-6 space-y-4">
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
            :disabled="loading.qrSearch"
            class="w-full bg-rose-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-rose-600 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
          >
            <span v-if="loading.qrSearch">Поиск...</span>
            <span v-else>Найти клиента</span>
          </button>
        </form>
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
                :disabled="!purchaseAmount || loading.addBonus"
                class="w-full mt-4 bg-green-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-green-600 transition-colors disabled:opacity-50"
              >
                <span v-if="loading.addBonus">Начисление...</span>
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
                :disabled="!purchaseAmount || loading.redeemBonus || maxRedeemAmount === 0"
                class="w-full mt-4 bg-blue-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-blue-600 transition-colors disabled:opacity-50"
              >
                <span v-if="loading.redeemBonus">Списание...</span>
                <span v-else>Списать бонусы</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Mass Bonus Section -->
      <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Массовое начисление бонусов</h2>
        <form @submit.prevent="handleMassBonus" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Сумма бонусов
            </label>
            <input
              v-model="massBonus.amount"
              type="number"
              min="1"
              class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              placeholder="Введите сумму бонусов"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Описание начисления
            </label>
            <input
              v-model="massBonus.description"
              type="text"
              class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              placeholder="Например: Акция к празднику"
              required
            />
          </div>

          <button
            type="submit"
            :disabled="loading.massBonus"
            class="w-full bg-rose-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-rose-600 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
          >
            <span v-if="loading.massBonus">Начисление...</span>
            <span v-else>Начислить всем пользователям</span>
          </button>
        </form>
      </div>
    </div>

    <!-- User Search Section -->
    <div v-if="currentView === 'assign'" class="space-y-6">
      <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
        <h2 class="text-xl font-semibold text-gray-900 mb-4">Назначение администратора</h2>
        
        <div class="space-y-6">
          <!-- Search Form -->
          <form @submit.prevent="handleSearch" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Поиск пользователя по имени
              </label>
              <div class="flex space-x-2">
                <input
                  v-model="searchQuery"
                  type="text"
                  class="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  placeholder="Введите имя пользователя"
                  required
                />
                <button
                  type="submit"
                  :disabled="loading.search"
                  class="px-6 bg-rose-500 text-white rounded-xl font-medium hover:bg-rose-600 focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
                >
                  <span v-if="loading.search">
                    <svg class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </span>
                  <span v-else>Найти</span>
                </button>
              </div>
            </div>
          </form>

          <!-- Search Results -->
          <div v-if="searchError" class="bg-red-50 text-red-600 p-4 rounded-xl text-center">
            {{ searchError }}
          </div>

          <div v-if="searchResults.length > 0" class="space-y-4">
            <div v-for="user in searchResults" :key="user.id" class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p class="font-medium text-gray-900">{{ user.name }}</p>
                <p class="text-sm text-gray-600">{{ user.email }}</p>
                <p class="text-xs text-gray-500">
                  Роль: {{ user.role === 'admin' ? 'Администратор' : 'Пользователь' }}
                </p>
              </div>
              <div>
                <button
                  v-if="user.role !== 'admin'"
                  @click="handleRoleChange(user.id, 'admin')"
                  class="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors"
                >
                  Назначить админом
                </button>
                <button
                  v-else
                  @click="handleRoleChange(user.id, 'user')"
                  class="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
                >
                  Снять права админа
                </button>
              </div>
            </div>
          </div>

          <div v-else-if="hasSearched" class="text-center py-4 text-gray-600">
            Пользователи не найдены
          </div>
        </div>
      </div>
    </div>

    <!-- Admins List Section -->
    <div v-if="currentView === 'list'" class="space-y-6">
      <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold text-gray-900">Список администраторов</h2>
          <button
            @click="loadAdmins"
            :disabled="loading.admins"
            class="text-rose-600 hover:text-rose-700"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        <div v-if="loading.admins" class="text-center py-8">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500 mx-auto"></div>
          <p class="text-gray-600 mt-2">Загрузка списка...</p>
        </div>

        <div v-else-if="error" class="bg-red-50 text-red-600 p-4 rounded-xl text-center">
          {{ error }}
          <button 
            @click="loadAdmins"
            class="block mx-auto mt-2 text-sm underline hover:no-underline"
          >
            Попробовать снова
          </button>
        </div>

        <div v-else-if="admins.length === 0" class="text-center py-8 text-gray-600">
          Список администраторов пуст
        </div>

        <div v-else class="space-y-4">
          <div v-for="admin in admins" :key="admin.id" class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div>
              <p class="font-medium text-gray-900">{{ admin.name || admin.email }}</p>
              <p class="text-sm text-gray-600">{{ admin.email }}</p>
              <p class="text-xs text-gray-500">
                Создан: {{ new Date(admin.createdAt).toLocaleDateString('ru-RU') }}
              </p>
            </div>
            <div class="flex items-center space-x-2">
              <button
                v-if="admin.is_blocked"
                @click="handleToggleBlock(admin.id, false)"
                class="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm hover:bg-green-200"
              >
                Разблокировать
              </button>
              <button
                v-else
                @click="handleToggleBlock(admin.id, true)"
                class="px-3 py-1 bg-red-100 text-red-700 rounded-lg text-sm hover:bg-red-200"
              >
                Заблокировать
              </button>
              <button
                @click="handleRoleChange(admin.id, 'user')"
                class="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200"
              >
                Снять права админа
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Profile Section -->
    <div v-if="currentView === 'profile'" class="space-y-6">
      <div class="bg-white rounded-2xl p-6 shadow-lg border border-rose-100">
        <div class="text-center mb-6">
          <div class="w-20 h-20 bg-gradient-to-r from-rose-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span class="text-2xl font-bold text-white">{{ user.name ? user.name.charAt(0).toUpperCase() : 'S' }}</span>
          </div>
          <h3 class="text-lg font-semibold text-gray-900">{{ user.name }}</h3>
          <p class="text-gray-600">{{ user.email }}</p>
          <p class="text-sm text-rose-600 mt-2">Суперадминистратор</p>
        </div>

        <button
          @click="handleLogout"
          class="w-full mt-6 bg-red-50 text-red-700 py-3 px-4 rounded-xl font-medium hover:bg-red-100 transition-colors"
        >
          Выйти из аккаунта
        </button>
      </div>
    </div>

    <!-- Bottom Navigation -->
    <AdminNavigation
      :current-view="currentView"
      @change-view="currentView = $event"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import adminService from '@/services/adminService'
import AdminNavigation from '@/components/AdminNavigation.vue'
import bonusService from '@/services/bonusService'
import QRScanner from '@/components/QRScanner.vue'

const currentView = ref('bonus')
const admins = ref([])
const error = ref(null)
const loading = ref({
  admins: false,
  massBonus: false,
  search: false,
  qrSearch: false,
  individualBonus: false,
  addBonus: false,
  redeemBonus: false
})

const massBonus = ref({
  amount: '',
  description: ''
})

const searchQuery = ref('')
const searchResults = ref([])
const searchError = ref(null)
const hasSearched = ref(false)

// Состояние для индивидуального начисления
const qrCode = ref('')
const selectedUser = ref(null)
const qrSearchError = ref(null)
const individualBonus = ref({
  amount: '',
  description: ''
})

// Состояние для управления бонусами
const scannedUser = ref(null)
const purchaseAmount = ref('')
const activeTab = ref('add')

// Вычисляемые значения для бонусов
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

const loadAdmins = async () => {
  loading.value.admins = true
  error.value = null

  try {
    admins.value = await adminService.getAdminsList()
  } catch (err) {
    console.error('Error loading admins:', err)
    error.value = err.message
  } finally {
    loading.value.admins = false
  }
}

const handleMassBonus = async () => {
  if (!massBonus.value.amount || !massBonus.value.description) return

  loading.value.massBonus = true
  try {
    const result = await adminService.addBonusToAllUsers({
      amount: Number(massBonus.value.amount),
      description: massBonus.value.description
    })
    
    alert(`Бонусы успешно начислены ${result.affectedUsers} пользователям`)
    massBonus.value = { amount: '', description: '' }
  } catch (err) {
    console.error('Error adding mass bonus:', err)
    alert(err.message)
  } finally {
    loading.value.massBonus = false
  }
}

const handleSearch = async () => {
  if (!searchQuery.value.trim()) return

  loading.value.search = true
  searchError.value = null
  hasSearched.value = true

  try {
    const response = await adminService.searchUsers(searchQuery.value)
    searchResults.value = response
  } catch (err) {
    console.error('Error searching users:', err)
    searchError.value = err.message
  } finally {
    loading.value.search = false
  }
}

const handleRoleChange = async (userId, role) => {
  const action = role === 'admin' ? 'назначить администратором' : 'снять права администратора'
  if (!confirm(`Вы уверены, что хотите ${action}?`)) return

  try {
    await adminService.changeUserRole({ userId, role })
    
    // Обновляем результаты поиска и список админов
    if (searchResults.value.length > 0) {
      searchResults.value = searchResults.value.map(user => 
        user.id === userId ? { ...user, role } : user
      )
    }
    if (role === 'user') {
      await loadAdmins() // Обновляем список админов только если снимаем права
    }
    
    alert('Роль пользователя успешно изменена')
  } catch (err) {
    console.error('Error changing user role:', err)
    alert(err.message)
  }
}

const handleToggleBlock = async (userId, blocked) => {
  try {
    await adminService.toggleUserBlock({ userId, blocked })
    await loadAdmins() // Перезагружаем список после изменения
  } catch (err) {
    console.error('Error toggling user block:', err)
    alert(err.message)
  }
}

// Поиск пользователя по QR-коду
const handleQRSearch = async () => {
  if (!qrCode.value.trim()) return

  loading.value.qrSearch = true
  qrSearchError.value = null

  try {
    const response = await bonusService.getBalance(qrCode.value)
    selectedUser.value = response
  } catch (err) {
    console.error('Error searching by QR:', err)
    qrSearchError.value = err.message
  } finally {
    loading.value.qrSearch = false
  }
}

// Начисление бонусов конкретному пользователю
const handleIndividualBonus = async () => {
  if (!selectedUser.value || !individualBonus.value.amount || !individualBonus.value.description) return

  loading.value.individualBonus = true
  try {
    await bonusService.addBonus({
      qrCode: selectedUser.value.qrCode,
      amount: Number(individualBonus.value.amount)
    })

    // Обновляем баланс пользователя
    const response = await bonusService.getBalance(selectedUser.value.qrCode)
    selectedUser.value = response

    alert('Бонусы успешно начислены')
    individualBonus.value = { amount: '', description: '' }
  } catch (err) {
    console.error('Error adding individual bonus:', err)
    alert(err.message)
  } finally {
    loading.value.individualBonus = false
  }
}

// Методы для управления бонусами
const handleQRSubmit = async () => {
  if (!qrCode.value) return

  loading.value.qrSearch = true
  try {
    const response = await bonusService.getBalance(qrCode.value)
    scannedUser.value = response
  } catch (error) {
    alert(error.message || 'Ошибка при поиске клиента')
  } finally {
    loading.value.qrSearch = false
  }
}

const handlePurchaseAmountChange = () => {
  if (activeTab.value === 'redeem') {
    // redeemAmount.value = maxRedeemAmount.value.toString() // This line was not in the new_code, so I'm removing it.
  }
}

const handleAddBonus = async () => {
  if (!purchaseAmount.value || !scannedUser.value) return

  loading.value.addBonus = true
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
    loading.value.addBonus = false
  }
}

const handleRedeemBonus = async () => {
  if (!purchaseAmount.value || !scannedUser.value || maxRedeemAmount.value === 0) return

  loading.value.redeemBonus = true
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
    loading.value.redeemBonus = false
  }
}

const resetScannedUser = () => {
  scannedUser.value = null
  qrCode.value = ''
  purchaseAmount.value = ''
  activeTab.value = 'add'
}

// Сброс выбранного пользователя
const resetSelectedUser = () => {
  selectedUser.value = null
  qrCode.value = ''
  individualBonus.value = { amount: '', description: '' }
  qrSearchError.value = null
}

const handleQRScanned = async (scannedCode) => {
  qrCode.value = scannedCode
  await handleQRSubmit()
}

const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['logout'])

const handleLogout = () => {
  emit('logout')
}

onMounted(() => {
  if (currentView.value === 'list') {
    loadAdmins()
  }
})
</script> 