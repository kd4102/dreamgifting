import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, refreshSession, setAccessToken } from '../lib/api'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Restore the session from the HttpOnly refresh cookie on page load.
  useEffect(() => {
    let alive = true
    refreshSession()
      .then((data) => alive && setUser(data.user))
      .catch(() => {})
      .finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [])

  const start = useCallback((data) => {
    setAccessToken(data.accessToken)
    setUser(data.user)
    return data.user
  }, [])

  const login = useCallback(async (values) => start((await api.post('/auth/login', values)).data), [start])
  const register = useCallback(async (values) => start((await api.post('/auth/register', values)).data), [start])
  const logout = useCallback(async () => {
    try { await api.post('/auth/logout') } finally {
      setAccessToken(null)
      setUser(null)
    }
  }, [])

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading, login, register, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
