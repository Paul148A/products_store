import api from '../api/api'

export const AuthService = {
  async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials)

      if (response.status !== 200) {
        return {
          data: null,
          status: response.status,
        }
      }

      if (response.data.accessToken) {
        localStorage.setItem('token', JSON.stringify(response.data))
      }

      return {
        data: response.data,
        status: response.status,
      }
    } catch (error) {
      return {
        data: null,
        status: error.response?.status || 500,
      }
    }
  },
}
