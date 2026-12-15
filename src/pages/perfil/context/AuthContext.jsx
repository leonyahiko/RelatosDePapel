import { createContext, useCallback, useContext, useMemo, useState } from "react"
import { findUserByEmail } from "../utils/profileData"

/** @typedef {import("../../../data/users.json")[number]} User */

/** @type {React.Context<{
 *  user: User | null,
 *  isAuthenticated: boolean,
 *  login: (email: string) => boolean,
 *  logout: () => void,
 * } | null>} */
const AuthContext = createContext(null)

/**
 * @param {{ children: React.ReactNode }} props
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(/** @type {User | null} */ (null))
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

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider")
  }
  return context
}