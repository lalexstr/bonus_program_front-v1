const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export const API_ENDPOINTS = {
  auth: {
    register: `${API_BASE_URL}/auth/register`,
    login: `${API_BASE_URL}/auth/login`
  },
  bonus: {
    balance: (qrCode) => `${API_BASE_URL}/bonus/balance/${qrCode}`,
    history: (qrCode) => `${API_BASE_URL}/bonus/history/${qrCode}`,
    add: `${API_BASE_URL}/bonus/add`,
    calculateRedeem: `${API_BASE_URL}/bonus/calculate-redeem`,
    redeem: `${API_BASE_URL}/bonus/redeem`
  },
  admin: {
    admins: `${API_BASE_URL}/admin/users/admins`,
    addBonusToAll: `${API_BASE_URL}/admin/bonus/add-to-all`,
    changeRole: `${API_BASE_URL}/admin/users/change-role`,
    toggleBlock: `${API_BASE_URL}/admin/users/toggle-block`,
    searchUsers: `${API_BASE_URL}/admin/users/search`
  }
}

export default API_ENDPOINTS 