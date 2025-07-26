import axios from 'axios'
import API_ENDPOINTS from '@/config/api'

// Создаем экземпляр axios с базовой конфигурацией
const api = axios.create({
  timeout: 10000, // 10 секунд таймаут
  headers: {
    'Content-Type': 'application/json'
  }
})

// Добавляем перехватчик для добавления токена к запросам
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

export const authService = {
  async register(userData) {
    try {
      const response = await api.post(API_ENDPOINTS.auth.register, userData)
      return response.data
    } catch (error) {
      if (error.response?.status === 409) {
        throw new Error('Пользователь с таким email уже существует')
      }
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при регистрации. Пожалуйста, попробуйте позже.'
      )
    }
  },

  async login(credentials) {
    try {
      const response = await api.post(API_ENDPOINTS.auth.login, credentials)
      const { token, user } = response.data

      if (token) {
        localStorage.setItem('token', token)
      }

      return response.data // Возвращаем весь объект с данными
    } catch (error) {
      if (error.response?.status === 401) {
        throw new Error('Неверный email или пароль')
      }
      throw new Error(
        error.response?.data?.message || 
        'Ошибка при входе. Пожалуйста, проверьте ваши учетные данные.'
      )
    }
  },

  logout() {
    localStorage.removeItem('token')
  },

  isAuthenticated() {
    const token = localStorage.getItem('token')
    if (!token) return false

    // Здесь можно добавить проверку срока действия токена, если он содержит эту информацию
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      const expiry = payload.exp * 1000 // конвертируем в миллисекунды
      if (Date.now() >= expiry) {
        this.logout()
        return false
      }
      return true
    } catch {
      return true // Если не можем декодировать токен, считаем его валидным
    }
  },

  getToken() {
    return localStorage.getItem('token')
  }
}

export default authService 