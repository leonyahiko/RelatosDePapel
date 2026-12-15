/*
Props previstas para integrar posteriormente:
items, totals, onPay, onBack.
La vista es únicamente visual: no contiene lógica ni manejadores.
*/
import "./Checkout.css";

function Checkout() {
  return (
    <main className="checkout">
      <div className="checkout__container">
        <nav className="checkout__steps" aria-label="Progreso de compra">
          <div className="checkout__step checkout__step--completed">
            <span className="checkout__step-number">1</span>
            <span>Carrito</span>
          </div>
          <span className="checkout__step-line checkout__step-line--completed" />
          <div className="checkout__step checkout__step--active" aria-current="step">
            <span className="checkout__step-number">2</span>
            <span>Pago</span>
          </div>
          <span className="checkout__step-line" />
          <div className="checkout__step">
            <span className="checkout__step-number">3</span>
            <span>Confirmación</span>
          </div>
        </nav>

        <a className="checkout__back" href="#">
          <span aria-hidden="true">←</span> Volver al carrito
        </a>

        <div className="checkout__layout">
          <section className="checkout__form-column" aria-label="Información de pago">
            <section className="checkout__section">
              <div className="checkout__section-heading">
                <div>
                  <p className="checkout__eyebrow">PASO 2 DE 3</p>
                  <h1 className="checkout__title">Selecciona tu método de pago</h1>
                  <p className="checkout__description">
                    Elige cómo quieres realizar el pago de tu pedido.
                  </p>
                </div>
              </div>

              <div className="checkout__payment-options">
                <div className="checkout__payment-option checkout__payment-option--selected">
                  <span className="checkout__radio" />
                  <span className="checkout__payment-label">Tarjeta</span>
                  <span className="checkout__payment-detail">Crédito / Débito</span>
                  <span className="checkout__payment-symbol" aria-hidden="true">▰</span>
                </div>
                <div className="checkout__payment-option">
                  <span className="checkout__radio" />
                  <span className="checkout__payment-label">PayPal</span>
                  <span className="checkout__payment-symbol checkout__payment-symbol--paypal" aria-hidden="true">P</span>
                </div>
                <div className="checkout__payment-option">
                  <span className="checkout__radio" />
                  <span className="checkout__payment-label">PSE</span>
                  <span className="checkout__payment-detail">Transferencia</span>
                  <span className="checkout__payment-symbol" aria-hidden="true">↗</span>
                </div>
              </div>

              <div className="checkout__panel checkout__panel--payment">
                <div className="checkout__panel-heading">
                  <div>
                    <h2 className="checkout__panel-title">Datos de la tarjeta</h2>
                    <p className="checkout__panel-subtitle">Ingresa la información tal como aparece en tu tarjeta.</p>
                  </div>
                  <span className="checkout__secure-mini" aria-label="Pago protegido">▣</span>
                </div>

                <div className="checkout__fields">
                  <label className="checkout__field checkout__field--full">
                    <span>Nombre en la tarjeta</span>
                    <input type="text" placeholder="Ej. Camilo Serrano" readOnly />
                  </label>
                  <label className="checkout__field checkout__field--full">
                    <span>Número de tarjeta</span>
                    <input type="text" placeholder="0000  0000  0000  0000" readOnly />
                  </label>
                  <label className="checkout__field">
                    <span>Fecha de vencimiento</span>
                    <input type="text" placeholder="MM / AA" readOnly />
                  </label>
                  <label className="checkout__field">
                    <span>CVC / CVV</span>
                    <input type="text" placeholder="3 dígitos" readOnly />
                  </label>
                  <label className="checkout__field">
                    <span>Cuotas</span>
                    <select defaultValue="1 cuota" disabled>
                      <option>1 cuota</option>
                    </select>
                  </label>
                </div>

                <label className="checkout__check">
                  <input type="checkbox" defaultChecked disabled />
                  <span className="checkout__check-box" />
                  <span>Guardar esta tarjeta para futuras compras</span>
                </label>
              </div>
            </section>

            <section className="checkout__panel checkout__panel--billing">
              <div className="checkout__panel-heading">
                <div>
                  <h2 className="checkout__panel-title">Datos de facturación</h2>
                  <p className="checkout__panel-subtitle">Necesitamos estos datos para procesar tu compra.</p>
                </div>
              </div>

              <div className="checkout__fields">
                <label className="checkout__field checkout__field--wide">
                  <span>Correo electrónico</span>
                  <input type="email" placeholder="nombre@correo.com" readOnly />
                </label>
                <label className="checkout__field checkout__field--wide">
                  <span>Teléfono</span>
                  <input type="tel" placeholder="+57 300 123 4567" readOnly />
                </label>
              </div>

              <label className="checkout__check checkout__check--billing">
                <input type="checkbox" defaultChecked disabled />
                <span className="checkout__check-box" />
                <span>Agregar dirección de facturación</span>
              </label>

              <div className="checkout__fields">
                <label className="checkout__field">
                  <span>País</span>
                  <select defaultValue="Colombia" disabled>
                    <option>Colombia</option>
                  </select>
                </label>
                <label className="checkout__field">
                  <span>Departamento</span>
                  <select defaultValue="Antioquia" disabled>
                    <option>Antioquia</option>
                  </select>
                </label>
                <label className="checkout__field checkout__field--full">
                  <span>Dirección</span>
                  <input type="text" placeholder="Calle 123 # 45 - 67, Apto 401" readOnly />
                </label>
                <label className="checkout__field">
                  <span>Ciudad</span>
                  <select defaultValue="Medellín" disabled>
                    <option>Medellín</option>
                  </select>
                </label>
                <label className="checkout__field">
                  <span>Código postal</span>
                  <input type="text" placeholder="050001" readOnly />
                </label>
              </div>
            </section>
          </section>

          <aside className="checkout__summary-column">
            <section className="checkout__resumen">
              <div className="checkout__resumen-heading">
                <div>
                  <p className="checkout__eyebrow">TU COMPRA</p>
                  <h2 className="checkout__resumen-title">Resumen del pedido</h2>
                </div>
                <span className="checkout__items-count">3 libros</span>
              </div>

              <div className="checkout__resumen-table">
                <div className="checkout__resumen-row checkout__resumen-row--head">
                  <span>Cant.</span>
                  <span>Producto</span>
                  <span>Precio</span>
                </div>
                <div className="checkout__resumen-row">
                  <span>1</span>
                  <span className="checkout__book-name">Don Quijote de la Mancha</span>
                  <span>$ 58.000</span>
                </div>
                <div className="checkout__resumen-row">
                  <span>2</span>
                  <span className="checkout__book-name">Cien años de soledad</span>
                  <span>$ 65.000</span>
                </div>
                <div className="checkout__resumen-row">
                  <span>1</span>
                  <span className="checkout__book-name">Orgullo y prejuicio</span>
                  <span>$ 42.000</span>
                </div>
              </div>

              <div className="checkout__coupon">
                <label className="checkout__coupon-label" htmlFor="checkout-coupon">Cupón de descuento</label>
                <div className="checkout__coupon-control">
                  <input id="checkout-coupon" type="text" value="LECTURA15" readOnly />
                  <button className="button btnSecond" type="button">Aplicado</button>
                </div>
                <p className="checkout__coupon-success"><span aria-hidden="true">✓</span> Cupón LECTURA15 aplicado (15%)</p>
              </div>

              <div className="checkout__totals">
                <div className="checkout__total-line">
                  <span>Subtotal</span>
                  <span>$ 230.000</span>
                </div>
                <div className="checkout__total-line">
                  <span>Descuento (LECTURA15)</span>
                  <span>− $ 34.500</span>
                </div>
                <div className="checkout__total-line">
                  <span>Envío</span>
                  <span>$ 10.000</span>
                </div>
                <div className="checkout__total-line checkout__total-line--grand">
                  <strong>Total a pagar</strong>
                  <strong>$ 205.500</strong>
                </div>
              </div>

              <button className="button btnPpal checkout__pay-button" type="button">
                Pagar ahora <span aria-hidden="true">→</span>
              </button>
              <p className="checkout__security"><span aria-hidden="true">▣</span> Pago 100% seguro</p>
              <p className="checkout__security-note">Tus datos están protegidos durante toda la transacción.</p>
              <a className="checkout__cancel" href="#">Cancelar compra</a>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
