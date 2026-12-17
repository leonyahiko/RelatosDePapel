# Checkout (`/checkout`)

Documentación del módulo de pago de **Relatos de Papel** (Actividad 1 · UNIR).  
Responsable de vista y lógica de checkout: **Camilo**. Integración con carrito y cupones: **Jair**.

---

## Objetivo

Vista protegida donde el usuario autenticado revisa el resumen de compra, opcionalmente aplica el mismo cupón que en el carrito, completa datos de pago simulados y confirma el pedido según el enunciado: **alerta de éxito → vaciar carrito → redirigir al catálogo**.

---

## Ruta y acceso

| Elemento | Detalle |
|----------|---------|
| **URL** | `/checkout` |
| **Protección** | `PrivateRoute` (`src/pages/perfil/components/PrivateRoute.jsx`) |
| **Sin sesión** | Redirección a `/login` con `state.from` para volver tras iniciar sesión |
| **Carrito vacío** | Mensaje “Tu carrito está vacío” y enlace a `/catalogo` (no se muestra el formulario completo) |

Definición en `src/routes/AppRouter.jsx`.

---

## Estructura de archivos

```
src/pages/checkout/
├── Checkout.jsx          # Vista principal
├── Checkout.css          # Estilos (variables :root del proyecto)
├── context/
│   └── CartContext.jsx   # Estado global del carrito (compartido con carrito y detalle)
├── hooks/
│   └── useCheckoutSummary.js   # Custom hook: líneas y subtotal para el resumen
└── utils/
    ├── money.js          # formatMoney, céntimos
    └── bookLookup.js     # findBookById sobre books.json
```

Maquetas de referencia iniciales (solo diseño): `docs/Camilo/Checkout.jsx` y `Checkout.css` (copia integrada en `src/pages/checkout/`).

---

## Proveedores necesarios

Montados en `src/pages/perfil/providers/PerfilCheckoutProviders.jsx` y envueltos en `App.jsx`:

1. `AuthProvider` — sesión (perfil / checkout).
2. `CartProvider` — ítems del carrito.
3. `CouponProvider` — cupón compartido con carrito.

No crear un segundo carrito ni otro contexto de cupones.

---

## Hooks y datos del resumen

### Carrito

```jsx
import { useCart } from "./context/CartContext"

const { items, clearCart } = useCart()
```

Los productos llegan del mismo estado que el carrito de Jair (`CartPersistence`, `AddToCart`, etc.).

### Resumen de líneas

```jsx
import { useCheckoutSummary } from "./hooks/useCheckoutSummary"

const { lines, subtotal, totalUnits, currency } = useCheckoutSummary(items)
```

- Importes en **EUR**, cálculo en **céntimos** (`Math.round(price * 100) * quantity`).
- `lines`: cantidad, título, importe por línea para la tabla del aside.

### Cupones (mismo total que el carrito)

```jsx
import useCoupon from "../carrito/hooks/useCoupon"

const coupon = useCoupon()
// coupon.code, coupon.discountCents, coupon.totalCents, coupon.quote(), coupon.clearCoupon()
```

- UI de cupón: solo en checkout (`CouponEntry`); el carrito muestra subtotal sin aplicar códigos.
- Totales: subtotal de `useCheckoutSummary` + descuento + **total final** `coupon.totalCents / 100`.
- Al pagar: `coupon.quote()` debe devolver `status === "valid"` si hay código aplicado.

Catálogo de cupones: `src/data/cupones.json` normalizado vía `src/pages/carrito/utils/couponNormalize.js` (`discountPercentage` → reglas `percentage` / `value`).

---

## Flujo de pago (`handlePay`)

1. Comprobar que hay ítems y que no hay un envío en curso (`submitting` ref → evita doble pedido).
2. Comprobar `user.id` (sesión simulada).
3. Revalidar cupón con `coupon.quote()`.
4. **`saveOrder`** (`src/pages/perfil/utils/orderRepository.js`) con `discountCents` y `couponCode`.
5. Si falla el guardado: mensaje de error, **no** vaciar carrito.
6. Si ok: `window.alert` → `coupon.clearCoupon()` → `clearCart()` → `navigate("/catalogo")`.

No se persisten datos de tarjeta ni contraseñas.

---

## UI de la vista

- Pasos: Carrito → Pago → Confirmación.
- Métodos de pago (solo UI): tarjeta, PayPal, PSE (`useState` local).
- Panel de tarjeta condicional; facturación con email y ciudad del usuario logueado.
- Columna derecha: resumen, `CouponEntry`, totales, botón **Pagar ahora**, enlace **Cancelar compra** → `/carrito`.

Estilos: clases BEM `checkout__*`, botones `button btnPpal` / `btnSecond` de `src/components/ui/Button/`.

---

## Integración con otros módulos

| Módulo | Uso en checkout |
|--------|------------------|
| **Login** | Debe usar `useAuth().login(email)`; sin sesión no se accede. |
| **Carrito** | Única fuente de `items` vía `useCart`. |
| **Perfil** | `saveOrder` y pedidos locales aparecen en historial (`useProfileOrders`). |
| **i18n** | `useLanguage` para mensajes de éxito y errores. |

---

## Cómo probar manualmente

1. Iniciar sesión (p. ej. `lector01@example.com` en `users.json`).
2. Añadir libros desde el detalle (no desde el listado).
3. Ir a `/carrito` y opcionalmente aplicar cupón (p. ej. `TRAMA15`).
4. Abrir `/checkout` y verificar mismos totales.
5. **Pagar ahora** → alerta, carrito vacío, vuelta al catálogo.
6. En `/perfil`, comprobar que el pedido nuevo aparece entre los últimos cinco.

---

## Pruebas automatizadas

Incluidas en `tests/carrito.test.mjs` (flujo catálogo → login → checkout → pago) y casos de cupón / error al guardar.  
Cupones: `tests/coupons.test.mjs`.

---

## Referencias

- Pedidos y cupones (contrato compartido): `docs/INTEGRACION_PEDIDOS_CUPONES.md`
- Datos mock: `src/data/README.md`