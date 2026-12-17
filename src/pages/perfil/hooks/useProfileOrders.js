import { useMemo, useSyncExternalStore } from "react"
import { getOrdersForUser } from "../utils/profileData"
import { getLocalOrders, subscribeOrders } from "../utils/orderRepository"

/**
 * Últimos pedidos del usuario autenticado (máx. 5).
 * @param {string | undefined} userId
 * @returns {ReturnType<typeof getOrdersForUser>}
 */
export function useProfileOrders(userId) {
  const localOrders = useSyncExternalStore(subscribeOrders, getLocalOrders, getLocalOrders)
  return useMemo(() => {
    if (!userId) {
      return []
    }
    return getOrdersForUser(userId, 5, localOrders)
  }, [userId, localOrders])
}
