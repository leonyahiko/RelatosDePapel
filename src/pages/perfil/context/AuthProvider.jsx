import { useCallback, useMemo, useState } from "react"
import { findUserByEmail } from "../utils/profileData"
import { AuthContext } from "./AuthContext"

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const login = useCallback((email) => {
    const profile = findUserByEmail(email)
    if (!profile) {
      return false
    }
    setUser(profile)
    return true
  }, [])
  const logout = useCallback(() => {
    setUser(null)
  }, [])
  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      login,
      logout,
    }),
    [user, login, logout]
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
