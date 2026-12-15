/*
Props previstas para integrar posteriormente:
user, orders, onEditProfile, onLogout, onViewOrder.
La vista es únicamente visual: no contiene lógica ni manejadores.
*/
import "./Perfil.css";

function Perfil() {
  return (
    <main className="perfil">
      <div className="perfil__container">
        <header className="perfil__header">
          <div className="perfil__identity">
            <div className="perfil__avatar" aria-hidden="true">CS</div>
            <div className="perfil__identity-copy">
              <p className="perfil__eyebrow">MI CUENTA</p>
              <h1 className="perfil__name">Camilo Serrano</h1>
              <p className="perfil__email">camilo.serrano@email.com</p>
            </div>
          </div>
          <button className="button btnSecond perfil__logout" type="button">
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
            <button className="button btnAcent perfil__edit" type="button">
              <span aria-hidden="true">✎</span> Editar
            </button>
          </div>

          <div className="perfil__data-grid">
            <div className="perfil__data-item">
              <span className="perfil__data-label">Nombre completo</span>
              <span className="perfil__data-value">Camilo Serrano</span>
            </div>
            <div className="perfil__data-item">
              <span className="perfil__data-label">Correo electrónico</span>
              <span className="perfil__data-value">camilo.serrano@email.com</span>
            </div>
            <div className="perfil__data-item">
              <span className="perfil__data-label">Teléfono</span>
              <span className="perfil__data-value">+57 300 456 7890</span>
            </div>
            <div className="perfil__data-item">
              <span className="perfil__data-label">Dirección</span>
              <span className="perfil__data-value">Carrera 43A # 12 - 35, Medellín</span>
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
            <span className="perfil__orders-count">5 pedidos</span>
          </div>

          <div className="perfil__orders">
            <article className="perfil__pedido">
              <div className="perfil__pedido-main">
                <div className="perfil__pedido-meta">
                  <span className="perfil__pedido-number">#RP-2026-0184</span>
                  <span className="perfil__pedido-date">12 de diciembre de 2026</span>
                </div>
                <div className="perfil__pedido-books">
                  <span className="perfil__pedido-book">Cien años de soledad</span>
                  <span className="perfil__pedido-book">El amor en los tiempos del cólera</span>
                </div>
              </div>
              <div className="perfil__pedido-side">
                <span className="perfil__status perfil__status--delivered"><span className="perfil__status-dot" />Entregado</span>
                <span className="perfil__pedido-total">$ 112.000</span>
              </div>
            </article>

            <article className="perfil__pedido">
              <div className="perfil__pedido-main">
                <div className="perfil__pedido-meta">
                  <span className="perfil__pedido-number">#RP-2026-0169</span>
                  <span className="perfil__pedido-date">05 de diciembre de 2026</span>
                </div>
                <div className="perfil__pedido-books">
                  <span className="perfil__pedido-book">Don Quijote de la Mancha</span>
                </div>
              </div>
              <div className="perfil__pedido-side">
                <span className="perfil__status perfil__status--shipping"><span className="perfil__status-dot" />En camino</span>
                <span className="perfil__pedido-total">$ 68.000</span>
              </div>
            </article>

            <article className="perfil__pedido">
              <div className="perfil__pedido-main">
                <div className="perfil__pedido-meta">
                  <span className="perfil__pedido-number">#RP-2026-0142</span>
                  <span className="perfil__pedido-date">26 de noviembre de 2026</span>
                </div>
                <div className="perfil__pedido-books">
                  <span className="perfil__pedido-book">Orgullo y prejuicio</span>
                  <span className="perfil__pedido-book">Mujercitas</span>
                </div>
              </div>
              <div className="perfil__pedido-side">
                <span className="perfil__status perfil__status--delivered"><span className="perfil__status-dot" />Entregado</span>
                <span className="perfil__pedido-total">$ 94.000</span>
              </div>
            </article>

            <article className="perfil__pedido">
              <div className="perfil__pedido-main">
                <div className="perfil__pedido-meta">
                  <span className="perfil__pedido-number">#RP-2026-0118</span>
                  <span className="perfil__pedido-date">14 de noviembre de 2026</span>
                </div>
                <div className="perfil__pedido-books">
                  <span className="perfil__pedido-book">La sombra del viento</span>
                </div>
              </div>
              <div className="perfil__pedido-side">
                <span className="perfil__status perfil__status--cancelled"><span className="perfil__status-dot" />Cancelado</span>
                <span className="perfil__pedido-total">$ 76.000</span>
              </div>
            </article>

            <article className="perfil__pedido">
              <div className="perfil__pedido-main">
                <div className="perfil__pedido-meta">
                  <span className="perfil__pedido-number">#RP-2026-0097</span>
                  <span className="perfil__pedido-date">02 de noviembre de 2026</span>
                </div>
                <div className="perfil__pedido-books">
                  <span className="perfil__pedido-book">El principito</span>
                  <span className="perfil__pedido-book">Rayuela</span>
                </div>
              </div>
              <div className="perfil__pedido-side">
                <span className="perfil__status perfil__status--delivered"><span className="perfil__status-dot" />Entregado</span>
                <span className="perfil__pedido-total">$ 83.000</span>
              </div>
            </article>
          </div>

          {/*
            Estado vacío: mostrar cuando el usuario todavía no tenga pedidos.
            La clase está definida en Perfil.css como .perfil__empty.
          */}
          <div className="perfil__empty">
            <span className="perfil__empty-icon" aria-hidden="true">▤</span>
            <h3>Aún no tienes pedidos</h3>
            <p>Cuando realices tu primera compra, podrás consultar aquí su información.</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Perfil;
