import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { after, afterEach, before, beforeEach, test } from "node:test"
import { JSDOM } from "jsdom"
import React, { act } from "react"
import { MemoryRouter, useLocation } from "react-router-dom"
import { createServer } from "vite"
import { CART_STORAGE_KEY, readSavedCart } from "../src/pages/carrito/utils/cartStorage.js"
import { cartMessages } from "../src/pages/carrito/utils/cartMessages.js"

const bookCount = JSON.parse(
  readFileSync(new URL("../src/data/books.json", import.meta.url), "utf8")
).length

let server, dom, root, container, App, CartProvider, useCart, Checkout, AuthProvider, useAuth, createRoot
const h = React.createElement
const originalFormData = globalThis.FormData
let runtimeErrors = []

before(async () => {
  dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: "http://localhost/" })
  globalThis.window = dom.window
  globalThis.document = dom.window.document
  globalThis.FormData = dom.window.FormData
  dom.window.addEventListener("error", (event) => runtimeErrors.push(event.error))
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  ;({ createRoot } = await import("react-dom/client"))
  container = document.getElementById("root")
  server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" })
  App = (await server.ssrLoadModule("/src/App.jsx")).default
  ;({ CartProvider } = await server.ssrLoadModule("/src/pages/checkout/context/CartProvider.jsx"))
  ;({ useCart } = await server.ssrLoadModule("/src/pages/checkout/context/CartContext.jsx"))
  const BaseCartProvider = CartProvider
  const CouponProvider = (await server.ssrLoadModule("/src/pages/carrito/context/CouponProvider.jsx")).default
  const LanguageProvider = (await server.ssrLoadModule("/src/context/LanguageProvider.jsx")).default
  CartProvider = ({ children, coupons }) => h(BaseCartProvider, null, h(CouponProvider, { coupons }, h(LanguageProvider, null, children)))
  ;({ AuthProvider } = await server.ssrLoadModule("/src/pages/perfil/context/AuthProvider.jsx"))
  ;({ useAuth } = await server.ssrLoadModule("/src/pages/perfil/context/AuthContext.jsx"))
  Checkout = (await server.ssrLoadModule("/src/pages/checkout/Checkout.jsx")).default
})

beforeEach(() => { window.localStorage.clear(); runtimeErrors = [] })

afterEach(async () => {
  if (root) await act(() => root.unmount())
  root = null
  assert.deepEqual(runtimeErrors, [], "Sin errores de ejecución en el DOM")
})

after(async () => {
  await server?.close()
  dom?.window.close()
  delete globalThis.window
  delete globalThis.document
  globalThis.FormData = originalFormData
  delete globalThis.IS_REACT_ACT_ENVIRONMENT
})

async function mount(path) {
  root = createRoot(container)
  await act(() => root.render(h(MemoryRouter, { initialEntries: [path] }, h(App))))
}

async function click(element) {
  assert.ok(element, "El control debe existir")
  await act(() => element.click())
}

function button(text) {
  return [...container.querySelectorAll("button")].find((node) => node.textContent === text)
}

function link(path) {
  return container.querySelector(`a[href="${path}"]`)
}

function labelled(label) {
  return container.querySelector(`button[aria-label="${label}"]`)
}

function badge() {
  return container.querySelector(".header__cart-badge").textContent
}

test("carrito vacío: cero EUR y checkout deshabilitado", async () => {
  await mount("/carrito")
  assert.match(container.textContent, /El carrito está vacío/)
  assert.match(container.querySelector(".cart-summary__total").textContent, /0,00/)
  assert.equal(button("Continuar al checkout →").disabled, true)
  assert.equal(badge(), "0")
  assert.equal(container.querySelector(".cart-panel"), null)
})

test("añadir desde detalle, sincronizar catálogo y carrito, actualizar y eliminar", async () => {
  await mount("/libro/book-001")
  await click(button("Añadir al carrito"))
  await click(button("Añadir al carrito"))
  assert.equal(badge(), "2")
  assert.equal(container.querySelectorAll(".cart-line").length, 1)
  assert.match(container.querySelector(".cart-summary__total").textContent, /37,00/)
  await click(link("/catalogo"))
  assert.ok(container.querySelector(".cart-panel details summary"))
  assert.equal(button("Añadir al carrito"), undefined)
  assert.equal(badge(), "2")
  await click(link("/carrito"))
  await click(labelled("Aumentar cantidad de El jardín de los recuerdos"))
  assert.equal(badge(), "3")
  assert.match(container.querySelector(".cart-summary__total").textContent, /55,50/)
  await click(labelled("Reducir cantidad de El jardín de los recuerdos"))
  assert.equal(badge(), "2")
  await click(labelled("Eliminar El jardín de los recuerdos"))
  assert.equal(badge(), "0")
  assert.match(container.textContent, /El carrito está vacío/)
})

test("stock máximo, unidades ya añadidas y cantidad mínima", async () => {
  await mount("/libro/book-001")
  for (let i = 1; i < 12; i++) await click(labelled("Agregar uno"))
  assert.equal(labelled("Agregar uno").disabled, true)
  await click(button("Añadir al carrito"))
  assert.equal(badge(), "12")
  assert.equal(button("Stock máximo en el carrito").disabled, true)
  assert.equal(labelled("Aumentar cantidad de El jardín de los recuerdos").disabled, true)
  await click(labelled("Reducir cantidad de El jardín de los recuerdos"))
  assert.equal(badge(), "11")
  assert.equal(labelled("Agregar uno").disabled, true)
  await click(button("Añadir al carrito"))
  assert.equal(badge(), "12")
  for (let i = 12; i > 1; i--) await click(labelled("Reducir cantidad de El jardín de los recuerdos"))
  assert.equal(labelled("Reducir cantidad de El jardín de los recuerdos").disabled, true)
  assert.equal(badge(), "1")
})

test("libro agotado no se puede añadir", async () => {
  await mount("/libro/book-005")
  assert.equal(button("No disponible").disabled, true)
  await click(button("No disponible"))
  assert.equal(badge(), "0")
})

test("libro con stock uno: una línea y una unidad", async () => {
  await mount("/libro/book-002")
  assert.equal(labelled("Agregar uno").disabled, true)
  await click(button("Añadir al carrito"))
  assert.equal(badge(), "1")
  assert.equal(button("Stock máximo en el carrito").disabled, true)
  assert.match(container.querySelector(".cart-summary__total").textContent, /16,25/)
})

test("checkout usa la protección existente y no vacía el carrito al navegar", async () => {
  await mount("/libro/book-001")
  await click(button("Añadir al carrito"))
  await click(link("/checkout"))
  assert.ok(container.querySelector(".login-form"))
  assert.equal(badge(), "1")
  assert.equal(container.querySelector(".cart-panel"), null)
  await click(link("/carrito"))
  assert.equal(container.querySelectorAll(".cart-line").length, 1)
})

test("checkout existente recibe las mismas líneas y total exacto sin cambios de contrato", async () => {
  let cart, auth
  function Probe() {
    cart = useCart()
    auth = useAuth()
    return h(Checkout)
  }
  root = createRoot(container)
  await act(() => root.render(h(MemoryRouter, null, h(AuthProvider, null, h(CartProvider, null, h(Probe))))))
  await act(() => {
    auth.login("lector01@example.com")
    cart.addItem("book-001", 2)
    cart.addItem("book-002", 1)
  })
  assert.deepEqual(cart.items, [{ bookId: "book-001", quantity: 2 }, { bookId: "book-002", quantity: 1 }])
  assert.equal(cart.subtotalCents, 5325)
  assert.match(container.textContent, /53,25/)
  assert.match(container.textContent, /El jardín de los recuerdos/)
  assert.match(container.textContent, /El tranvía de las seis/)
  await act(() => cart.clearCart())
  assert.match(container.textContent, /Tu carrito está vacío/)
})

test("ID inexistente no permite comprar", async () => {
  await mount("/libro/no-existe")
  assert.match(container.textContent, /Libro no encontrado/)
  assert.equal(button("Añadir al carrito"), undefined)
  assert.equal(badge(), "0")
})

test("vaciar requiere confirmación y permite cancelar", async () => {
  await mount("/libro/book-001")
  await click(button("Añadir al carrito"))
  await click(link("/carrito"))
  await click(button("Vaciar carrito"))
  assert.equal(badge(), "1")
  await click(button("Cancelar"))
  assert.equal(badge(), "1")
  await click(button("Vaciar carrito"))
  await click(button("Sí, vaciar carrito"))
  assert.equal(badge(), "0")
  assert.match(container.textContent, /Has vaciado el carrito/)
  assert.equal(window.localStorage.getItem(CART_STORAGE_KEY), "[]")
})

test("restaura al recargar sin duplicar líneas y persiste eliminación", async () => {
  await mount("/libro/book-001")
  await click(button("Añadir al carrito"))
  await click(button("Añadir al carrito"))
  await act(() => root.unmount())
  root = null
  await mount("/carrito")
  assert.equal(badge(), "2")
  assert.equal(container.querySelectorAll(".cart-line").length, 1)
  assert.match(container.querySelector(".cart-summary__total").textContent, /37,00/)
  await click(labelled("Eliminar El jardín de los recuerdos"))
  assert.equal(window.localStorage.getItem(CART_STORAGE_KEY), "[]")
})

test("restauración tolera datos corruptos y limita datos antiguos al stock actual", () => {
  const find = (id) => id === "valid" ? { id, stock: 3, currency: "EUR" } : undefined
  const read = (value) => readSavedCart({ getItem: () => value }, find)
  assert.deepEqual(read("{corrupto"), [])
  assert.deepEqual(read('{"bookId":"valid"}'), [])
  assert.deepEqual(read(JSON.stringify([
    null, { bookId: "unknown", quantity: 1 }, { bookId: "valid", quantity: 1.5 },
    { bookId: "valid", quantity: -1 }, { bookId: "valid", quantity: "2" },
    { bookId: "valid", quantity: 2 }, { bookId: "valid", quantity: 100 },
  ])), [{ bookId: "valid", quantity: 3 }])
  assert.deepEqual(readSavedCart({ getItem: () => { throw new Error("Bloqueado") } }, find), [])
})

test("edición directa: valida enteros y stock y no cambia total ante entradas inválidas", async () => {
  await mount("/libro/book-001")
  await click(button("Añadir al carrito"))
  await click(link("/carrito"))
  const input = container.querySelector('input[type="number"]')
  async function edit(value) {
    await act(() => {
      input.focus()
      Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set.call(input, value)
      input.dispatchEvent(new window.Event("input", { bubbles: true }))
    })
    await act(() => input.blur())
  }
  await edit("4")
  assert.equal(badge(), "4")
  assert.match(container.querySelector(".cart-summary__total").textContent, /74,00/)
  for (const invalid of ["0", "-1", "1.5", "13", ""]) {
    await edit(invalid)
    assert.equal(badge(), "4")
    assert.equal(input.value, "4")
    assert.equal(input.getAttribute("aria-invalid"), "true")
  }
  await edit("2")
  assert.equal(badge(), "2")
  assert.equal(input.getAttribute("aria-invalid"), "false")
})

test("StrictMode no duplica los productos restaurados", async () => {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([{ bookId: "book-001", quantity: 2 }]))
  root = createRoot(container)
  await act(() => root.render(h(React.StrictMode, null, h(MemoryRouter, { initialEntries: ["/carrito"] }, h(App)))))
  assert.equal(badge(), "2")
  assert.equal(container.querySelectorAll(".cart-line").length, 1)
})

test("español e inglés tienen todas las traducciones y los mismos parámetros", () => {
  assert.deepEqual(Object.keys(cartMessages.es).sort(), Object.keys(cartMessages.en).sort())
  for (const key of Object.keys(cartMessages.es)) {
    assert.ok(cartMessages.en[key].trim())
    assert.deepEqual(cartMessages.es[key].match(/\{\w+\}/g)?.sort() ?? [], cartMessages.en[key].match(/\{\w+\}/g)?.sort() ?? [], key)
  }
})

test("selector del encabezado traduce carrito vacío y conserva idioma al recargar", async () => {
  await mount("/carrito")
  await click(button("ES"))
  assert.match(container.textContent, /YOUR CART/)
  assert.match(container.textContent, /Your cart is empty/)
  assert.equal(button("Continue to checkout →").disabled, true)
  assert.equal(container.querySelector(".cart-page").getAttribute("lang"), "en")
  assert.match(container.querySelector(".cart-summary__total").textContent, /€0\.00/)
  assert.ok(container.querySelector('a[aria-label="View cart"]'))
  await act(() => root.unmount())
  root = null
  await mount("/carrito")
  assert.ok(button("EN"))
  assert.match(container.textContent, /Your cart is empty/)
  await click(button("EN"))
  assert.match(container.textContent, /El carrito está vacío/)
})

test("idioma sincronizado en alta, panel, resumen y confirmación sin perder productos", async () => {
  await mount("/libro/book-001")
  await click(button("ES"))
  assert.equal(button("Añadir al carrito"), undefined)
  assert.ok(labelled("Increase by one"))
  await click(button("Add to cart"))
  assert.match(container.querySelector(".cart-add__status").textContent, /In your cart: 1/)
  assert.equal(container.querySelector(".cart-panel").getAttribute("lang"), "en")
  assert.match(container.querySelector(".cart-summary__total").textContent, /€18\.50/)
  await click(link("/catalogo"))
  assert.match(container.querySelector(".cart-panel summary").textContent, /View your cart/)
  assert.equal(button("Add to cart"), undefined)
  await click(link("/carrito"))
  assert.match(container.querySelector(".cart-line .cart-eyebrow").textContent, /Fiction/)
  assert.ok(labelled("Increase quantity of El jardín de los recuerdos"))
  await click(button("Empty cart"))
  assert.match(container.textContent, /Remove all books from your cart/)
  await click(button("EN"))
  assert.match(container.textContent, /¿Eliminar todos los libros/)
  assert.equal(badge(), "1")
  await click(button("Cancelar"))
  await click(labelled("Eliminar El jardín de los recuerdos"))
  await click(button("ES"))
  assert.match(container.querySelector(".cart-notice").textContent, /has been removed/)
})

test("errores de cantidad se traducen incluso después de mostrarse", async () => {
  await mount("/libro/book-001")
  await click(button("Añadir al carrito"))
  await click(link("/carrito"))
  const input = container.querySelector('input[type="number"]')
  await act(() => {
    input.focus()
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set.call(input, "1.5")
    input.dispatchEvent(new window.Event("input", { bubbles: true }))
  })
  await act(() => input.blur())
  assert.match(container.querySelector(".cart-field-error").textContent, /número entero/)
  await click(button("ES"))
  assert.match(container.querySelector(".cart-field-error").textContent, /whole number from 1 to 12/)
  assert.equal(input.getAttribute("aria-label"), "Quantity of El jardín de los recuerdos")
  assert.equal(badge(), "1")
})

test("perfil conserva la protección de acceso sin sesión", async () => {
  await mount("/perfil")
  assert.ok(container.querySelector(".login-form"))
  assert.equal(container.querySelector(".perfil"), null)
})

test("checkout simulado avisa antes de vaciar y termina en catálogo", async () => {
  let cart, auth, location
  const alerts = []
  function Probe() {
    cart = useCart()
    auth = useAuth()
    location = useLocation()
    return h(Checkout)
  }
  window.alert = (message) => alerts.push({ message, count: cart.totalUnits })
  root = createRoot(container)
  await act(() => root.render(h(MemoryRouter, { initialEntries: ["/checkout"] }, h(AuthProvider, null, h(CartProvider, null, h(Probe))))))
  await act(() => { auth.login("lector01@example.com"); cart.addItem("book-001", 2) })
  await click(container.querySelector(".checkout__pay-button"))
  assert.equal(alerts.length, 1)
  assert.match(alerts[0].message, /pedido se ha realizado/)
  assert.equal(alerts[0].count, 2)
  assert.equal(cart.totalUnits, 0)
  assert.equal(location.pathname, "/catalogo")
})

test("perfil muestra los datos y exactamente los cinco pedidos más recientes", async () => {
  const Perfil = (await server.ssrLoadModule("/src/pages/perfil/Perfil.jsx")).default
  const { getOrdersForUser } = await server.ssrLoadModule("/src/pages/perfil/utils/profileData.js")
  let auth
  function Probe() { auth = useAuth(); return h(Perfil) }
  root = createRoot(container)
  await act(() => root.render(h(MemoryRouter, null, h(AuthProvider, null, h(Probe)))))
  await act(() => auth.login("lector01@example.com"))
  assert.match(container.textContent, /lector01@example.com/)
  assert.equal(container.querySelectorAll(".perfil__pedido").length, 5)
  assert.deepEqual(getOrdersForUser("user-001").map((order) => order.id), ["order-031", "order-026", "order-020", "order-016", "order-011"])
})

test("catálogo real → detalle → carrito → login → checkout → pago simulado", async () => {
  await mount("/catalogo")
  assert.equal(container.querySelectorAll(".book-card").length, bookCount)
  assert.equal(button("Añadir al carrito"), undefined)
  await click(container.querySelector('.book-card a[href="/libro/book-001"]'))
  await click(button("Añadir al carrito"))
  await click(link("/carrito"))
  assert.match(container.querySelector(".cart-summary__total").textContent, /18,50/)
  assert.equal(container.querySelector(".cart-coupon"), null)
  await click(link("/checkout"))
  assert.ok(container.querySelector(".login-form"))
  for (const [id, value] of [["email", "lector01@example.com"], ["password", "demo"]]) {
    const input = container.querySelector(`#${id}`)
    await act(() => {
      Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set.call(input, value)
      input.dispatchEvent(new window.Event("input", { bubbles: true }))
    })
  }
  await click(container.querySelector(".login-form__submit"))
  assert.ok(container.querySelector(".checkout"))
  assert.equal(badge(), "1")
  const input = container.querySelector(".cart-coupon input")
  await act(() => {
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set.call(input, " trama15 ")
    input.dispatchEvent(new window.Event("input", { bubbles: true }))
  })
  await click(container.querySelector('.cart-coupon button[type="submit"]'))
  await click(button("ES"))
  assert.match(container.querySelector(".checkout__total-line--grand").textContent, /Total due.*€15\.72/)
  await click(button("EN"))
  assert.match(container.querySelector(".checkout__total-line--grand").textContent, /Total a pagar.*15,72/)
  const alerts = []
  window.alert = (message) => alerts.push(message)
  await click(container.querySelector(".checkout__pay-button"))
  assert.equal(alerts.length, 1)
  assert.equal(badge(), "0")
  assert.equal(container.querySelectorAll(".book-card").length, bookCount)
  assert.equal(window.localStorage.getItem(CART_STORAGE_KEY), "[]")
  const saved = JSON.parse(window.localStorage.getItem("relatos-de-papel:orders:v1"))
  assert.equal(saved.length, 1)
  assert.equal(saved[0].userId, "user-001")
  assert.equal(saved[0].subtotal, 18.5)
  assert.equal(saved[0].couponCode, "TRAMA15")
  assert.equal(saved[0].discount, 2.78)
  assert.equal(saved[0].total, 15.72)
  await click(link("/perfil"))
  assert.match(container.querySelector(".perfil__pedido").textContent, new RegExp(saved[0].id))
  assert.match(container.querySelector(".perfil__pedido").textContent, /15,72/)
})

test("pedidos nuevos se conservan, se mezclan con mocks y se separan por usuario", async () => {
  const { saveOrder, getLocalOrders } = await server.ssrLoadModule("/src/pages/perfil/utils/orderRepository.js")
  const { getOrdersForUser } = await server.ssrLoadModule("/src/pages/perfil/utils/profileData.js")
  const order = saveOrder("user-001", [{ bookId: "book-001", quantity: 2 }])
  assert.equal(order.subtotal, 37)
  assert.equal(order.total, 37)
  assert.equal(order.items[0].title, "El jardín de los recuerdos")
  assert.equal(getOrdersForUser("user-001")[0].id, order.id)
  assert.equal(getOrdersForUser("user-001").length, 5)
  assert.equal(getOrdersForUser("user-002").some((item) => item.id === order.id), false)
  const raw = window.localStorage.getItem("relatos-de-papel:orders:v1")
  window.localStorage.removeItem("relatos-de-papel:orders:v1")
  assert.equal(getLocalOrders().length, 0)
  window.localStorage.setItem("relatos-de-papel:orders:v1", raw)
  assert.equal(getLocalOrders()[0].id, order.id)
  assert.equal(Object.hasOwn(order, "password"), false)
  assert.equal(Object.hasOwn(order, "cardNumber"), false)
  assert.throws(() => saveOrder("unknown", [{ bookId: "book-001", quantity: 1 }]))
  assert.throws(() => saveOrder("user-001", [{ bookId: "book-001", quantity: 13 }]))
})

test("error al guardar un pedido conserva carrito y no anuncia pago correcto", async () => {
  let cart, auth
  function Probe() { cart = useCart(); auth = useAuth(); return h(Checkout) }
  root = createRoot(container)
  await act(() => root.render(h(MemoryRouter, null, h(AuthProvider, null, h(CartProvider, null, h(Probe))))))
  await act(() => { auth.login("lector01@example.com"); cart.addItem("book-001", 1) })
  const original = window.Storage.prototype.setItem
  const alerts = []
  window.alert = (message) => alerts.push(message)
  window.Storage.prototype.setItem = function (key, value) {
    if (key === "relatos-de-papel:orders:v1") throw new Error("Quota")
    return original.call(this, key, value)
  }
  try {
    await click(container.querySelector(".checkout__pay-button"))
    assert.equal(cart.totalUnits, 1)
    assert.equal(alerts.length, 0)
    assert.match(container.querySelector('[role="alert"]').textContent, /No pudimos guardar/)
  } finally { window.Storage.prototype.setItem = original }
})

test("cupón compartido, recálculo, eliminación y pedido con descuento sin duplicados", async () => {
  let cart, auth
  function Probe() { cart = useCart(); auth = useAuth(); return h(Checkout) }
  root = createRoot(container)
  const coupons = [{ code: "TEST15", type: "percentage", value: 15, active: true, minSubtotal: 30 }]
  await act(() => root.render(h(MemoryRouter, null, h(AuthProvider, null, h(CartProvider, { coupons }, h(Probe))))))
  await act(() => { auth.login("lector01@example.com"); cart.addItem("book-001", 2); cart.addItem("book-002", 1) })
  async function apply() {
    const input = container.querySelector(".cart-coupon input")
    await act(() => {
      Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set.call(input, " test15 ")
      input.dispatchEvent(new window.Event("input", { bubbles: true }))
    })
    await click(container.querySelector('.cart-coupon button[type="submit"]'))
  }
  await apply()
  assert.match(container.querySelector(".checkout__total-line--grand").textContent, /45,26/)
  await click(button("Quitar cupón"))
  assert.match(container.querySelector(".checkout__total-line--grand").textContent, /53,25/)
  await apply()
  await act(() => cart.updateQuantity("book-001", 1))
  assert.match(container.querySelector(".checkout__total-line--grand").textContent, /29,54/)
  await act(() => cart.updateQuantity("book-001", 2))
  await act(() => cart.removeItem("book-002"))
  await act(() => cart.updateQuantity("book-001", 1))
  assert.equal(container.querySelector(".checkout__pay-button").disabled, true)
  await act(() => cart.clearCart())
  await act(() => { cart.addItem("book-001", 2); cart.addItem("book-002", 1) })
  assert.equal(container.querySelector(".cart-coupon__selected"), null)
  await apply()
  await act(() => auth.logout())
  await act(() => auth.login("lector01@example.com"))
  assert.equal(container.querySelector(".cart-coupon__selected"), null)
  await apply()
  const pay = container.querySelector(".checkout__pay-button")
  window.alert = () => {}
  await act(() => { pay.click(); pay.click() })
  const orders = JSON.parse(window.localStorage.getItem("relatos-de-papel:orders:v1"))
  assert.equal(orders.length, 1)
  assert.equal(orders[0].couponCode, "TEST15")
  assert.equal(orders[0].discount, 7.99)
  assert.equal(orders[0].total, 45.26)
  assert.equal(cart.totalUnits, 0)
})
