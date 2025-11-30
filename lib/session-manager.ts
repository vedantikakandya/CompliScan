/**
 * Session management utilities
 * Handles token persistence and session lifecycle
 */

const TOKEN_KEY = "auth-token"
const USER_KEY = "auth-user"
const TOKEN_EXPIRY_KEY = "auth-token-expiry"

export const sessionManager = {
  // Store token in both localStorage and cookie
  setToken: (token: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(TOKEN_KEY, token)
      // Calculate expiry (7 days from now)
      const expiry = new Date().getTime() + 7 * 24 * 60 * 60 * 1000
      localStorage.setItem(TOKEN_EXPIRY_KEY, expiry.toString())
    }
  },

  getToken: () => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem(TOKEN_KEY)
      const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY)

      // Check if token has expired
      if (expiry && new Date().getTime() > Number.parseInt(expiry)) {
        sessionManager.clearSession()
        return null
      }

      return token
    }
    return null
  },

  setUser: (user: any) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(USER_KEY, JSON.stringify(user))
    }
  },

  getUser: () => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem(USER_KEY)
      return user ? JSON.parse(user) : null
    }
    return null
  },

  clearSession: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      localStorage.removeItem(TOKEN_EXPIRY_KEY)
    }
  },

  isSessionValid: () => {
    return !!sessionManager.getToken() && !!sessionManager.getUser()
  },
}
