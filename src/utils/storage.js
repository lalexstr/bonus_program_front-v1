// Простая функция шифрования (для базовой защиты)
const encrypt = (text) => {
  try {
    return btoa(encodeURIComponent(JSON.stringify(text)))
  } catch (e) {
    console.error('Encryption error:', e)
    return null
  }
}

// Функция дешифрования
const decrypt = (encoded) => {
  try {
    return JSON.parse(decodeURIComponent(atob(encoded)))
  } catch (e) {
    console.error('Decryption error:', e)
    return null
  }
}

// Префикс для всех ключей хранилища
const storagePrefix = 'beauty_bonus_'

const storage = {
  // Сохранение данных
  setItem(key, value) {
    try {
      const encryptedValue = encrypt(value)
      if (encryptedValue) {
        localStorage.setItem(storagePrefix + key, encryptedValue)
      }
    } catch (e) {
      console.error('Storage setItem error:', e)
    }
  },

  // Получение данных
  getItem(key) {
    try {
      const value = localStorage.getItem(storagePrefix + key)
      if (!value) return null
      return decrypt(value)
    } catch (e) {
      console.error('Storage getItem error:', e)
      return null
    }
  },

  // Удаление данных
  removeItem(key) {
    try {
      localStorage.removeItem(storagePrefix + key)
    } catch (e) {
      console.error('Storage removeItem error:', e)
    }
  },

  // Очистка всех данных приложения
  clear() {
    try {
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith(storagePrefix)) {
          localStorage.removeItem(key)
        }
      })
    } catch (e) {
      console.error('Storage clear error:', e)
    }
  },

  // Безопасное сохранение токена
  setToken(token) {
    this.setItem('token', token)
  },

  // Безопасное получение токена
  getToken() {
    return this.getItem('token')
  },

  // Сохранение пользовательских данных
  setUser(user) {
    // Фильтруем чувствительные данные перед сохранением
    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      qr_code: user.qr_code
    }
    this.setItem('user', safeUser)
  },

  // Получение пользовательских данных
  getUser() {
    return this.getItem('user')
  }
}

export default storage 