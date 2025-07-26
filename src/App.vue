<script setup>
import { ref, onMounted } from 'vue'
import LoginForm from '@/components/LoginForm.vue'
import RegisterForm from '@/components/RegisterForm.vue'
import AppHeader from '@/components/AppHeader.vue'
import DashboardView from '@/views/DashboardView.vue'
import HistoryView from '@/views/HistoryView.vue'
import ProfileView from '@/views/ProfileView.vue'
import AdminDashboardView from '@/views/AdminDashboardView.vue'
import SuperAdminDashboardView from '@/views/SuperAdminDashboardView.vue'
import MobileNavigation from '@/components/MobileNavigation.vue'
import storage from '@/utils/storage'

// Auth state
const isAuthenticated = ref(false)
const showRegister = ref(false)
const currentView = ref('dashboard')
const user = ref(null)

const handleLoginSuccess = (response) => {
  const { token, user: userData } = response
  
  // Безопасно сохраняем токен и данные пользователя
  storage.setToken(token)
  storage.setUser(userData)
  
  // Обновляем состояние приложения
  isAuthenticated.value = true
  user.value = userData
  currentView.value = 'dashboard'
}

const handleLogout = () => {
  // Очищаем данные пользователя
  storage.clear()
  
  // Сбрасываем состояние приложения
  isAuthenticated.value = false
  user.value = null
  currentView.value = 'dashboard'
}

// Add new ref for admin profile
const showAdminProfile = ref(false)

// Add method to handle profile toggle
const handleOpenProfile = () => {
  showAdminProfile.value = true
}

// При загрузке приложения проверяем авторизацию
onMounted(() => {
  const token = storage.getToken()
  const savedUser = storage.getUser()

  if (token && savedUser) {
    isAuthenticated.value = true
    user.value = savedUser
  } else {
    handleLogout()
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <template v-if="!isAuthenticated">
      <div class="min-h-screen flex items-center justify-center px-4">
        <div class="max-w-md w-full space-y-8">
          <LoginForm
            v-if="!showRegister"
            @login-success="handleLoginSuccess"
            @show-register="showRegister = true"
          />
          <RegisterForm
            v-else
            @register-success="handleLoginSuccess"
            @show-login="showRegister = false"
          />
        </div>
      </div>
    </template>

    <template v-else>
      <!-- Header -->
      <AppHeader
        :user="user"
        @open-profile="handleOpenProfile"
      />

      <!-- Main Content -->
      <main class="flex-1 pb-20 md:pb-8">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <template v-if="user?.role === 'super_admin'">
            <SuperAdminDashboardView
              :user="user"
              @logout="handleLogout"
            />
          </template>
          <template v-else-if="user?.role === 'admin'">
            <AdminDashboardView
              :user="user"
              :show-profile="showAdminProfile"
              @logout="handleLogout"
            />
          </template>
          <template v-else>
            <DashboardView
              v-if="currentView === 'dashboard'"
              :user="user"
              :qr-code="user?.qr_code"
              @change-view="currentView = $event"
            />

            <HistoryView
              v-else-if="currentView === 'history'"
              :qr-code="user?.qr_code"
            />

            <ProfileView
              v-else-if="currentView === 'profile'"
              :user="user"
              :qr-code="user?.qr_code"
              @logout="handleLogout"
            />
          </template>
        </div>
      </main>

      <MobileNavigation
        v-if="!user?.role || (user.role !== 'admin' && user.role !== 'super_admin')"
        :current-view="currentView"
        @change-view="currentView = $event"
      />
    </template>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  min-height: 100vh;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, #f472b6, #fbbf24);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(45deg, #ec4899, #f59e0b);
}
</style>
