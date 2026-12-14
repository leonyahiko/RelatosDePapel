# Relatos de Papel · Datos de prueba

Actividad 1 de Desarrollo Web Full Stack (UNIR). Los cuatro JSON son listas locales en UTF-8. Las fechas usan `AAAA-MM-DD` y los importes son números en euros.

| Archivo en `src/data/` | Contenido y relaciones |
| --- | --- |
| `books.json` | 36 libros. Cada ficha usa `id`, `title`, `author`, `genre`, `description`, `price`, `currency`, `stock`, `rating` e `image`. |
| `users.json` | 7 perfiles con ID, nombre, apellido, correo de ejemplo, ciudad, género favorito y fecha de alta. |
| `orders.json` | 32 pedidos. `userId` apunta a `users.id`. Cada elemento de `items` tiene `bookId` → `books.id`, `quantity`, `unitPrice` y `subtotal`. |
| `reviews.json` | 72 reseñas opcionales. `bookId` y `userId` identifican el libro y a quien lo compró. La media de las dos notas por libro es su `rating` de 1 a 5. |

## Importación en Vite

Tras revisar el paquete, copia los JSON a `src/data/` y las 36 portadas a `public/books/`. Desde `src/App.jsx` o cualquier módulo situado directamente en `src/`, usa estas rutas. En un despliegue en la raíz, `book.image` se puede pasar directamente al atributo `src` de la imagen. Para una subruta, usa `import.meta.env.BASE_URL + book.image.slice(1)`.

```js
import books from "./data/books.json"
import users from "./data/users.json"
import orders from "./data/orders.json"
import reviews from "./data/reviews.json"

const normalizar = texto => texto.trim().toLowerCase()
  .normalize("NFD").replace(/[\u0300-\u0301\u0308]/g, "")

const buscarPorTitulo = texto =>
  books.filter(libro => normalizar(libro.title).includes(normalizar(texto)))

const libroPorId = id => books.find(libro => libro.id === id)
const resenasDelLibro = id => reviews.filter(r => r.bookId === id)
const perfilPorCorreo = correo =>
  users.find(u => u.email === correo.trim().toLowerCase())

const pedidosDe = userId => orders
  .filter(pedido => pedido.userId === userId)
  .sort((a, b) => b.date.localeCompare(a.date))

const ultimosCinco = userId => pedidosDe(userId).slice(0, 5)
```

## Pruebas rápidas

- `buscarPorTitulo("JARDIN")` devuelve `book-001` y `book-021`. Una búsqueda vacía devuelve el catálogo. `libroPorId("book-999")` devuelve `undefined`.
- `perfilPorCorreo("lector01@example.com")` selecciona `user-001`. Simula la sesión en memoria y redirige al perfil si hay coincidencia. Un correo desconocido devuelve `undefined`. Protege perfil y checkout con el estado de sesión.
- `ultimosCinco("user-001")` devuelve, en orden, `order-031`, `order-026`, `order-020`, `order-016` y `order-011` de 8 pedidos. Prueba también `user-004` (5), `user-006` (2) y `user-007` (0).
- Añade solo desde el detalle. Mantén el carrito visible en catálogo y detalle. Guarda `bookId` y `quantity` en memoria, permite eliminar y comprueba el stock actual. `book-005` está agotado y `book-002` solo admite una unidad.
- Para el resumen, suma `Math.round(libro.price * 100) * cantidad` en céntimos. Dos unidades de `book-001` y una de `book-002` suman 53,25 €. En el historial usa `unitPrice` de cada línea. Sin gastos ni descuentos, `subtotal` y `total` coinciden.
- Tras confirmar el checkout, muestra `window.alert`, vacía el carrito y redirige al inicio, en ese orden. Los archivos importados permanecen intactos.
