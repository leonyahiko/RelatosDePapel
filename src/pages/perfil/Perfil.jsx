import { useNavigate } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import { useProfileOrders } from "./hooks/useProfileOrders"
import {
  findBookById,
  formatOrderDate,
  orderStatusClass,
  orderStatusLabel,
} from "./utils/profileData"
import { formatMoney } from "../checkout/utils/money"
import "../../components/ui/Button/Button.css"
import "./Perfil.css"

function Perfil() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const orders = useProfileOrders(user?.id)

  if (!user) {
    return null
  }

  const fullName = `${user.firstName} ${user.lastName}`
  const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <main className="perfil">
      <div className="perfil__container">
        <header className="perfil__header">
          <div className="perfil__identity">
            <div className="perfil__avatar" aria-hidden="true">{initials}</div>
            <div className="perfil__identity-copy">
              <p className="perfil__eyebrow">MI CUENTA</p>
              <h1 className="perfil__name">{fullName}</h1>
              <p className="perfil__email">{user.email}</p>
            </div>
          </div>
          <button className="button btnSecond perfil__logout" type="button" onClick={handleLogout}>
            <span aria-hidden="true">↪</span> Cerrar sesión
          </button>
        </header>

        <section className="perfil__card perfil__details">
          <div className="perfil__section-heading">
            <div>
              <p className="perfil__eyebrow">INFORMACIÓN PERSONAL</p>
              <h2 className="perfil__section-title">Datos del perfil</h2>
              <p className="perfil__section-description">
                Consulta la información asociada a tu cuenta.
              </p>
            </div>
          </div>

          <div className="perfil__data-grid">
            <div className="perfil__data-item">
              <span className="perfil__data-label">Nombre completo</span>
              <span className="perfil__data-value">{fullName}</span>
            </div>
            <div className="perfil__data-item">
              <span className="perfil__data-label">Correo electrónico</span>
              <span className="perfil__data-value">{user.email}</span>
            </div>
            <div className="perfil__data-item">
              <span className="perfil__data-label">Ciudad</span>
              <span className="perfil__data-value">{user.city}</span>
            </div>
            <div className="perfil__data-item">
              <span className="perfil__data-label">Género favorito</span>
              <span className="perfil__data-value">{user.favoriteGenre}</span>
            </div>
            <div className="perfil__data-item">
              <span className="perfil__data-label">Miembro desde</span>
              <span className="perfil__data-value">{formatOrderDate(user.memberSince)}</span>
            </div>
          </div>
        </section>

        <section className="perfil__orders-section">
          <div className="perfil__section-heading perfil__orders-heading">
            <div>
              <p className="perfil__eyebrow">TU HISTORIAL</p>
              <h2 className="perfil__section-title">Últimos pedidos</h2>
              <p className="perfil__section-description">
                Aquí puedes consultar el estado de tus compras recientes.
              </p>
            </div>
            <span className="perfil__orders-count">
              {orders.length} {orders.length === 1 ? "pedido" : "pedidos"}
            </span>
          </div>

          {orders.length > 0 ? (
            <div className="perfil__orders">
              {orders.map((order) => {
                const statusKey = order.status in orderStatusLabel ? order.status : "delivered"
                return (
                  <article key={order.id} className="perfil__pedido">
                    <div className="perfil__pedido-main">
                      <div className="perfil__pedido-meta">
                        <span className="perfil__pedido-number">#{order.id}</span>
                        <span className="perfil__pedido-date">{formatOrderDate(order.date)}</span>
                      </div>
                      <div className="perfil__pedido-books">
                        {order.items.map((item) => {
                          const title = item.title ?? findBookById(item.bookId)?.title ?? item.bookId
                          return (
                            <span key={`${order.id}-${item.bookId}`} className="perfil__pedido-book">
                              {title}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                    <div className="perfil__pedido-side">
                      <span className={`perfil__status ${orderStatusClass[statusKey]}`}>
                        <span className="perfil__status-dot" />
                        {orderStatusLabel[statusKey]}
                      </span>
                      <span className="perfil__pedido-total">
                        {formatMoney(order.total, order.currency)}
                      </span>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="perfil__empty perfil__empty--visible">
              <span className="perfil__empty-icon" aria-hidden="true">▤</span>
              <h3>Aún no tienes pedidos</h3>
              <p>Cuando realices tu primera compra, podrás consultar aquí su información.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Perfil
