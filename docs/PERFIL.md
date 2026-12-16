# Perfil (`/perfil`)

Documentación del módulo de cuenta de **Relatos de Papel** (Actividad 1 · UNIR).  
Responsable de vista y lógica de perfil: **Camilo**.

---

## Objetivo

Vista protegida con datos del usuario autenticado y los **últimos cinco pedidos**, combinando el histórico mock (`orders.json`) con pedidos nuevos guardados en el navegador tras un checkout exitoso.

---

## Ruta y acceso

| Elemento | Detalle |
|----------|---------|
| **URL** | `/perfil` |
| **Protección** | `PrivateRoute` (`src/pages/perfil/components/PrivateRoute.jsx`) |
| **Sin sesión** | Redirección a `/login` |
| **Tras login correcto** | Enunciado: redirigir al perfil (implementado en la vista de login del equipo) |

Definición en `src/routes/AppRouter.jsx`.

---

## Estructura de archivos

```
src/pages/perfil/
├── Perfil.jsx              # Vista principal
├── Perfil.css              # Estilos (variables :root)
├── context/
│   └── AuthContext.jsx     # Sesión simulada (users.json)
├── hooks/
│   └── useProfileOrders.js # Custom hook: últimos 5 pedidos + reactividad
├── utils/
│   ├── profileData.js      # Usuario, pedidos, fechas, estados
│   └── orderRepository.js  # Pedidos en localStorage (checkout)
├── components/
│   └── PrivateRoute.jsx
└── providers/
    └── PerfilCheckoutProviders.jsx   # Auth + Cart + Coupon (App)
```

Maquetas de referencia iniciales: `docs/Camilo/Perfil.jsx` y `Perfil.css`.

---

## Sesión simulada (`AuthContext`)

- **Login:** `login(email)` busca en `src/data/users.json` con `findUserByEmail` (correo normalizado a minúsculas).
- **Sin registro:** solo usuarios ya presentes en el JSON.
- **Logout:** `logout()` y navegación a `/` desde la vista.
- **API del hook:** `useAuth()` → `{ user, isAuthenticated, login, logout }`.

### Uso desde Login (Cristian)

```jsx
import { useAuth } from "../perfil/context/AuthContext"

const { login } = useAuth()
if (login(email)) {
  navigate(location.state?.from ?? "/perfil")
}
```

### Campos de usuario mostrados

De `users.json`: nombre, apellido, email, ciudad, género favorito, fecha de alta (`memberSince`).  
Avatar: iniciales del nombre y apellido.

---

## Historial de pedidos

### `useProfileOrders(userId)`

- Máximo **5** pedidos, ordenados por fecha descendente.
- **Fuente 1:** `src/data/orders.json` (mock del equipo, no se modifica en runtime).
- **Fuente 2:** pedidos locales de `orderRepository` (`localStorage` clave `relatos-de-papel:orders:v1`).
- **Reactividad:** `useSyncExternalStore` para refrescar el perfil al completar un checkout sin recargar la página.

### Presentación en `Perfil.jsx`

- Por pedido: id, fecha formateada (es-ES), etiquetas de libros (`bookId` → título vía `findBookById`), estado (`delivered`, `pending`, etc.) y total en EUR.
- Si no hay pedidos: bloque vacío `.perfil__empty--visible`.

### `getOrdersForUser` / estados

Definidos en `profileData.js`: `orderStatusLabel`, `orderStatusClass`, `formatOrderDate`.

---

## Persistencia de pedidos (`orderRepository.js`)

Usado principalmente desde **checkout** al confirmar la compra.

| Función | Rol |
|---------|-----|
| `saveOrder(userId, cartItems, { discountCents, couponCode })` | Crea pedido `pending` en EUR, valida stock y descuento, dispara evento de cambio |
| `getLocalOrders()` | Lee y valida pedidos en `localStorage` |
| `subscribeOrders(listener)` | Suscripción para actualizar la UI del perfil |

Los pedidos locales se **mezclan** con `orders.json` al listar; no sustituyen el fichero del repositorio. Persistencia solo en el navegador actual (no compartida entre dispositivos).

---

## Proveedores globales

`PerfilCheckoutProviders` monta en `App.jsx`:

- `AuthProvider` (este módulo)
- `CartProvider` (checkout)
- `CouponProvider` (carrito)

Necesario para que perfil, checkout y carrito compartan sesión, carrito y cupón.

---

## UI de la vista

- Cabecera: identidad, email, **Cerrar sesión**.
- Tarjeta **Datos del perfil**: rejilla con campos del mock.
- Sección **Últimos pedidos**: lista de hasta cinco tarjetas `.perfil__pedido` o estado vacío.

Estilos: BEM `perfil__*`, alineados con la paleta del proyecto (`--bg-acent1`, etc.).

---

## Cómo probar manualmente

1. Login con un usuario de `users.json` (p. ej. `lector01@example.com` → `user-001`).
2. Abrir `/perfil`: deben verse datos y hasta 5 pedidos mock.
3. Completar un checkout con el mismo usuario.
4. Volver a `/perfil`: el pedido nuevo debe aparecer (suele ser el más reciente).
5. Probar `user-007` en datos si se necesita historial vacío (solo mock sin pedidos).
6. **Cerrar sesión** y comprobar que `/perfil` redirige a login.

---

## Pruebas automatizadas

- Protección sin sesión y datos + 5 pedidos mock: `tests/carrito.test.mjs`.
- Pedidos locales, usuarios separados y fallo al guardar: mismos tests + lógica en `orderRepository`.

---

## Referencias

- Checkout y guardado de pedidos: `docs/CHECKOUT.md`
- Cupones y contrato de pedidos: `docs/INTEGRACION_PEDIDOS_CUPONES.md`
- Usuarios y pedidos mock: `src/data/users.json`, `src/data/orders.json`