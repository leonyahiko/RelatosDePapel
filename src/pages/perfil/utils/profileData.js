import users from "../../../data/users.json"
import orders from "../../../data/orders.json"
import books from "../../../data/books.json"
import { getLocalOrders } from "./orderRepository"

/**
 * @param {string} email
 * @returns {typeof users[number] | undefined}
 */
export function findUserByEmail(email) {
  return users.find((user) => user.email === email.trim().toLowerCase())
}

/**
 * @param {string} userId
 * @param {number} limit
 * @returns {typeof orders}
 */
export function getOrdersForUser(userId, limit = 5, localOrders = getLocalOrders()) {
  return [...localOrders, ...orders]
    .filter((order) => order.userId === userId)
    .sort((a, b) => (b.createdAt ?? b.date).localeCompare(a.createdAt ?? a.date))
    .slice(0, limit)
}

/**
 * @param {string} bookId
 * @returns {typeof books[number] | undefined}
 */
export function findBookById(bookId) {
  return books.find((book) => book.id === bookId)
}

/**
 * @param {string} isoDate
 * @returns {string}
 */
export function formatOrderDate(isoDate) {
  const date = new Date(`${isoDate}T12:00:00`)
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

/** @type {Record<string, string>} */
export const orderStatusLabel = {
  delivered: "Entregado",
  shipping: "En camino",
  cancelled: "Cancelado",
  pending: "Pendiente",
}

/** @type {Record<string, string>} */
export const orderStatusClass = {
  delivered: "perfil__status--delivered",
  shipping: "perfil__status--shipping",
  cancelled: "perfil__status--cancelled",
  pending: "perfil__status--delivered",
}
