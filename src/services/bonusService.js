import axios from 'axios'
import API_ENDPOINTS from '@/config/api'

const api = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Добавляем токен к каждому запросу
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Обрабатываем ответы
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Если токен истек или недействителен, разлогиниваем пользователя
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.reload()
    }
    return Promise.reject(error)
  }
)

export const bonusService = {
  async getBalance(qrCode) {
    if (!qrCode) {
      throw new Error('QR-код не предоставлен')
    }

    try {
      const response = await api.get(API_ENDPOINTS.bonus.balance(qrCode))
      return response.data
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('QR-код не найден')
      }
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при получении баланса. Пожалуйста, попробуйте позже.'
      )
    }
  },

  async getHistory(qrCode) {
    if (!qrCode) {
      throw new Error('QR-код не предоставлен')
    }

    try {
      const response = await api.get(API_ENDPOINTS.bonus.history(qrCode))
      return response.data
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('История операций не найдена')
      }
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при получении истории операций. Пожалуйста, попробуйте позже.'
      )
    }
  },

  async addBonus({ qrCode, amount }) {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    
    if (user.role !== 'admin' && user.role !== 'super_admin') {
      throw new Error('Требуются права администратора')
    }

    try {
      const response = await api.post(API_ENDPOINTS.bonus.add, {
        qrCode,
        amount: Number(amount)
      })
      return response.data
    } catch (error) {
      console.error('Error in addBonus:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
        requestData: { qrCode, amount },
        errorDetails: error.response?.data?.message
      })
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при начислении бонусов. Пожалуйста, попробуйте позже.'
      )
    }
  },

  async calculateRedeem({ qrCode, amount }) {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    
    if (user.role !== 'admin' && user.role !== 'super_admin') {
      throw new Error('Требуются права администратора')
    }

    try {
      const response = await api.post(API_ENDPOINTS.bonus.calculateRedeem, {
        qrCode,
        amount: Number(amount)
      })
      return response.data
    } catch (error) {
      console.error('Error in calculateRedeem:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      })
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при расчете возможного списания. Пожалуйста, попробуйте позже.'
      )
    }
  },

  async redeemBonus({ qrCode, amount, bonusAmount }) {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    
    if (user.role !== 'admin' && user.role !== 'super_admin') {
      throw new Error('Требуются права администратора')
    }

    try {
      const response = await api.post(API_ENDPOINTS.bonus.redeem, {
        qrCode,
        amount: Number(amount),
        redeemAmount: Number(bonusAmount)
      })
      return response.data
    } catch (error) {
      console.error('Error in redeemBonus:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      })
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при списании бонусов. Пожалуйста, попробуйте позже.'
      )
    }
  }
}

export default bonusService 