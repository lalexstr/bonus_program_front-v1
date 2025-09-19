import axios from 'axios'
import API_ENDPOINTS from '@/config/api'
import storage from '@/utils/storage'

const api = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Добавляем токен к каждому запросу
api.interceptors.request.use(
  (config) => {
    const token = storage.getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

export const adminService = {
  async getAdminsList() {
    try {
      const response = await api.get(API_ENDPOINTS.admin.admins)
      return response.data.admins
    } catch (error) {
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при получении списка администраторов'
      )
    }
  },

  async addBonusToAllUsers({ amount, description }) {
    try {
      const response = await api.post(API_ENDPOINTS.admin.addBonusToAll, {
        amount: Number(amount),
        description
      })
      return response.data
    } catch (error) {
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при массовом начислении бонусов'
      )
    }
  },

  async changeUserRole({ userId, role }) {
    try {
      const response = await api.post(API_ENDPOINTS.admin.changeRole, {
        userId,
        role
      })
      return response.data
    } catch (error) {
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при изменении роли пользователя'
      )
    }
  },

  async toggleUserBlock({ userId, blocked }) {
    try {
      const response = await api.post(API_ENDPOINTS.admin.toggleBlock, {
        userId,
        blocked
      })
      return response.data
    } catch (error) {
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при изменении статуса блокировки пользователя'
      )
    }
  },

  async searchUsers(name) {
    try {
      const response = await api.get(`${API_ENDPOINTS.admin.searchUsers}?name=${encodeURIComponent(name)}`)
      return response.data.users
    } catch (error) {
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при поиске пользователей'
      )
    }
  }
}

export default adminService 