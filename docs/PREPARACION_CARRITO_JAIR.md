# Preparación local del carrito

Preparación realizada el 15 de diciembre de 2026. No se ha implementado el carrito ni modificado código existente. Este archivo describe los puntos concretos para su siguiente implementación.

## Entorno y Git

- Carpeta: `C:\Users\Jair\Documents\Desarrollos\RelatosDePapel`.
- Se revisó `Desarrollos`: ya contenía `desarrollo full Stack` y `mantenimiento-servidores`; se conservaron.
- Repositorio: https://github.com/leonyahiko/RelatosDePapel.
- Clon nuevo y limpio desde `main`, commit `74edc3eb783c2352d8496ae99515ff311564bb74`.
- Rama de trabajo creada: `feature/carrito-jair`. `main` no se modificó. No se hicieron commits ni push.
- Ramas remotas observadas: `origin/main` y `origin/camilo_serrano`.
- Git 2.56.0.windows.1, Node 26.13.0 y npm 11.20.0. Node satisface el requisito de Vite del lockfile (`^20.19.0 || >=22.12.0`).
- Se usó npm por el `package-lock.json` existente. No se actualizaron dependencias ni el lockfile.
- Instalado: React/React DOM 19.3.1, React Router DOM 7.18.7, Vite 8.4.2 y lucide-react 1.89.0.
- El Google Doc existente no se editó ni duplicó.

## Comandos ejecutados y resultado

Se ejecutaron comandos de listado y lectura, `rg --files`, `git status --short --branch`, `git branch -avv`, `git log -1`, lecturas de `package.json`, lockfile, README, rutas, estilos y componentes. No había AGENTS.md dentro del repositorio.

```powershell
git clone https://github.com/leonyahiko/RelatosDePapel.git 'C:\Users\Jair\Documents\Desarrollos\RelatosDePapel'
# Los siguientes comandos se ejecutaron dentro de esa carpeta:
git switch -c feature/carrito-jair
npm ci
npm run build
npm run lint
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
npm ls --depth=0
git diff --exit-code
git status --short --branch
```

- Instalación: 150 paquetes añadidos; auditoría de npm sin vulnerabilidades reportadas.
- Build: correcto, generado en `dist/` (ignorado por Git).
- Lint: falla con dos errores preexistentes `react-refresh/only-export-components`: `src/pages/checkout/context/CartContext.jsx:126` y `src/pages/perfil/context/AuthContext.jsx:42`. Exportan hooks junto con componentes. No se silenciaron reglas ni se modificó autenticación.
- Arranque: Vite listo en 209 ms. Se comprobó por `Invoke-WebRequest` HTTP 200 en `/`, `/catalogo`, `/libro/book-001`, `/carrito`, `/checkout` y `/src/main.jsx`.
- Estas peticiones verifican servicio HTTP y fallback SPA, no navegación React, renderizado ni autorización. No se usó pantalla ni navegador. El servidor se detuvo al terminar.
- No existe un script `test` en package.json. No se añadieron pruebas para esta preparación documental.
- Antes de añadir esta nota, Git seguía limpio y `git diff --exit-code` pasó.

## Integración basada en el código real

| Punto | Estado y trabajo pendiente |
| --- | --- |
| `src/main.jsx` y `src/App.jsx` | BrowserRouter y PerfilCheckoutProviders ya envuelven la aplicación. Mantener un solo CartProvider. |
| `src/pages/checkout/context/CartContext.jsx` | Ya contiene CartProvider y useCart. Reutilizarlos; no crear un carrito paralelo. |
| `src/pages/carrito/Carrito.jsx` | Marcador vacío. Implementar lista, estado vacío, eliminación y cantidades. |
| `src/pages/carrito/components/CartSummary/CartSummary.jsx` | Marcador vacío. Implementar total EUR y enlace a `/checkout` cuando haya productos. |
| `src/pages/libro/Libro.jsx` | El botón solo ejecuta una alerta. Conectarlo a addItem; es el único punto de alta de libros. |
| `src/pages/catalogo/Catalogo.jsx` | Marcador vacío ajeno al carrito. No implementar catálogo ni añadir botones de compra. |
| `src/components/layout/header/Header.jsx` | Tiene enlace al carrito y prop cartCount con valor 0 por defecto. Conectar totalUnits; un icono por sí solo no cumple la visibilidad del contenido exigida. |
| `src/routes/AppRouter.jsx` | Ya existen `/carrito`, `/libro/:id`, `/catalogo` y `/checkout`. Checkout ya está protegido con PrivateRoute; no duplicarlo. |

Crear dentro de `src/pages/carrito/` componentes reutilizables para línea y panel desplegable del carrito. Montar el panel mediante una integración mínima en el layout compartido, visible/desplegable en catálogo y detalle, sin desarrollar esas páginas. Conservar el enlace a la página completa del carrito y conectar el contador. El consumidor de useCart debe estar debajo de PerfilCheckoutProviders, no en el mismo componente que lo crea por encima del proveedor.

Reutilizar las variables de `src/index.css` y los botones existentes. Limitar los estilos nuevos al carrito; contemplar móvil, foco de teclado, etiquetas accesibles y anuncio de cambios. No añadir dependencias para esta funcionalidad.

## Contrato del estado y los datos

- `src/data/books.json` contiene 36 libros, todos en EUR, con `id/title/author/genre/description/price/currency/stock/rating/image`. Mantener este esquema y los datos del grupo.
- El estado existente guarda líneas `{ bookId, quantity }`; `bookId` referencia `book.id`. No sustituirlas por objetos libro completos: checkout ya consume ese contrato.
- API disponible: `items`, `totalUnits`, `subtotalCents`, `subtotal`, `addItem(bookId, quantity)`, `removeItem(bookId)`, `updateQuantity(bookId, quantity)`, `clearCart()` y `getLineDetail(bookId)`.
- Usar `findBookById` y las utilidades `lineTotalCents`, `centsToUnits` y `formatMoney` de checkout; calcular en céntimos y presentar EUR. No inventar envío, descuentos o impuestos.
- En detalle, descontar del stock la cantidad ya añadida. Un libro repetido debe incrementar su línea, sin duplicados ni exceso de stock. Al cambiar de libro, reiniciar o acotar la cantidad seleccionada.
- Validar cantidades enteras y finitas, de 1 a stock. Rechazar decimales, NaN e infinitos. El contexto actual limita el máximo pero no valida todos estos casos; cualquier ajuste debe ser puntual y conservar la API consumida por checkout.
- No depender del booleano actual de `addItem`: cambia una variable dentro del actualizador de React y la devuelve inmediatamente; esa devolución no garantiza reflejar la actualización. Corregir el contrato de resultado o derivar la confirmación del estado confirmado sin efectos dentro del actualizador.
- Eliminar mediante `removeItem`; definir explícitamente el tratamiento de cero (el contexto actual lo elimina). Con carrito vacío, total cero y continuación deshabilitada.
- No vaciar el carrito al navegar a checkout. Checkout ya llama a clearCart tras el pago simulado. No tocar ese flujo.
- El estado actual es en memoria y se reinicia al recargar; persistencia no solicitada.

## Dependencias de otros módulos y verificaciones pendientes

El login sigue siendo un marcador; PrivateRoute redirige a `/login` al usuario no autenticado. La navegación a checkout se puede preparar, pero el flujo completo de compra depende de que el grupo termine el login. No implementar autenticación como parte del carrito.

La actividad menciona React Router V6 y el proyecto instala V7. Mantener la versión del grupo y revisar con el equipo la adecuación al enunciado, sin cambiarla unilateralmente.

Se detectó además un import `genero/aventuras.jpg` en ExploreCollection.jsx frente al archivo versionado `genero/Aventuras.jpg`. El build pasó en Windows; revisar esa diferencia antes de un despliegue en un sistema sensible a mayúsculas. No se modificó el módulo de inicio.

Antes de implementar, revisar de nuevo `git status` y `git diff`. Para conocer avances remotos, usar `git fetch origin` e inspeccionar la divergencia; no hacer reset, rebase o merge automático sobre cambios sin guardar. Esta preparación no incluyó fetch posterior al clon, commits, push ni publicación.

Pruebas de aceptación para la implementación futura: alta solo en detalle; mismo estado en catálogo/detalle/carrito; repetición sin duplicados; stock 0, 1 y límite máximo; cantidades inválidas; eliminación; total EUR exacto; panel desplegable y navegación accesibles; checkout conserva líneas; sin sesión redirige a login; build y lint, diferenciando errores nuevos de los dos existentes.

## Abrir y arrancar

Abrir en WebStorm la carpeta raíz `C:\Users\Jair\Documents\Desarrollos\RelatosDePapel`, donde están package.json y src, no node_modules ni dist. En su terminal ejecutar `npm run dev`. Detener con Ctrl+C.

## Prompt breve para implementar

En `feature/carrito-jair`, revisa el repositorio y su estado Git e implementa solo el carrito React. Reutiliza `useCart`/CartProvider existentes y líneas `{bookId, quantity}`, con libros `id/title/author/genre/description/price/currency/stock/rating/image`. Conecta añadir únicamente en Libro; muestra un panel desplegable en catálogo y detalle, contador, eliminación, cantidades enteras limitadas por stock y total EUR. Completa Carrito/CartSummary y enlaza a `/checkout` sin modificar pago, login ni catálogo. Conserva estilos y cambios ajenos; corrige únicamente lo imprescindible del contrato compartido. Ejecuta build/lint, prueba stock y sincronización, informa pendientes y no hagas push.
