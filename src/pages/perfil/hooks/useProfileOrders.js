import { useMemo } from "react"
import { getOrdersForUser } from "../utils/profileData"

/**
 * Últimos pedidos del usuario autenticado (máx. 5).
 * @param {string | undefined} userId
 * @returns {ReturnType<typeof getOrdersForUser>}
 */
export function useProfileOrders(userId) {
  return useMemo(() => {
    if (!userId) {
      return []
    }
    return getOrdersForUser(userId, 5)
  }, [userId])
}