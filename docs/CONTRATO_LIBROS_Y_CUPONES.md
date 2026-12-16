# Integración de libros y estado de cupones

## Contrato de libro auditado

El esquema acordado es compatible con la implementación actual. Se verificaron los 36 libros de `src/data/books.json`, sus diez campos, identificadores únicos y la existencia de las 36 portadas.

| Campo | Tipo y regla | Consumo |
| --- | --- | --- |
| id | string no vacío, único | Libro.id se guarda como bookId en las líneas del carrito. |
| title | string no vacío | Detalle, carrito y resumen de checkout. |
| author | string no vacío | Detalle y carrito. |
| genre | string no vacío | Detalle y carrito; traducción de etiqueta al inglés. |
| description | string no vacío | Sinopsis en detalle; no se duplica dentro del carrito. |
| price | number finito, no negativo | Precio unitario en EUR; cálculo en céntimos. 18.50 y 18.5 son el mismo valor numérico JSON. |
| currency | EUR | Moneda de la actividad; cambia el formato ES/EN, no la moneda. |
| stock | integer seguro, no negativo | Disponibilidad, límites de cantidad y restauración local. |
| rating | number entre 0 y 5 | Valoración en detalle; no se requiere repetirla en la lista del carrito. |
| image | ruta /books/*.webp | Portada desde public/books. |

Los campos adicionales no son necesarios para el carrito y no se descartan del archivo original. No se sustituyen ni se traducen títulos/autores de libros.

## Qué recibe hoy y qué falta integrar

La vista de detalle ya recibe el objeto completo desde books.json y lo pasa a `AddToCart({ book })`. La acción del contexto es **addItem(book.id, quantity)**, no addItem(book). El carrito y checkout resuelven ese ID mediante `src/pages/checkout/utils/bookLookup.js`, que lee el mismo JSON.

El catálogo actual ya usa la misma fuente y enlaza a `/libro/{book.id}`. No añade directamente: el requisito exige hacerlo desde detalle. La integración local catálogo → detalle → carrito → login → checkout está comprobada mediante una prueba del recorrido completo sobre main 594a6ff.

**Limitación explícita:** no hay un contrato de entrada dinámica de objetos desde una API o un catálogo con otra colección en memoria. Un ID desconocido para books.json no se añade, y cambiar solo el objeto pasado a AddToCart no actualiza el precio/stock que conoce checkout. No se presenta la integración dinámica como terminada.

Para la futura integración dinámica, unificar el catálogo, detalle, `findBookById` y checkout bajo una fuente compartida de libros; cargar/validar los diez atributos antes de resolver IDs o restaurar el carrito; mostrar estados de carga/error/no encontrado y reconciliar cantidades si cambia stock. Conservar `{bookId, quantity}` para no romper checkout. No usar precios guardados en localStorage como fuente de verdad.

Prueba de aceptación futura: incorporar un libro nuevo con este esquema a la fuente común, abrir su detalle desde catálogo, añadirlo allí y verificar título, precio, stock, portada y total en carrito/checkout. Una fuente que solo actualice catálogo no satisface esta integración.

## Auditoría del cupón de descuento

**Estado: pendiente de implementación funcional.**

- `docs/Camilo/Checkout.jsx` contiene una maqueta con campo readOnly `LECTURA15`, texto fijo «aplicado (15%)» e importes de ejemplo. Esa maqueta no es la vista que monta el enrutador.
- `src/pages/checkout/Checkout.jsx`, la vista activa, no tiene campo de cupón, acción de aplicar/quitar ni estado de descuento.
- `Checkout.css` conserva clases de cupón, pero CSS no implementa la función.
- `useCheckoutSummary.js` calcula subtotal; el total mostrado equivale al subtotal. No hay descuento porcentual ni fijo.

El cupón no aparece como mínimo explícito del enunciado de Actividad 1 leído. Si forma parte de los requisitos generales/acuerdos del proyecto —el usuario lo pide revisar—, sigue pendiente y debe acordarse antes de declarar esa funcionalidad completa. No se añadió unilateralmente porque esta entrega se limita al carrito y debe conservar el checkout del equipo.

Para implementarlo faltan: reglas acordadas de códigos válidos, porcentaje/importe, vigencia y restricciones; entrada editable, aplicar/quitar y mensajes ES/EN; cálculo y redondeo en céntimos, descuento y total coherentes con checkout; recálculo al cambiar cantidades; prevención de descuentos duplicados o totales negativos; pruebas de código válido/inválido/vencido y carrito vacío. `LECTURA15` es solo una referencia de la maqueta, no un código comercial validado.

No se requieren pasarela real, backend ni cobros reales para esta actividad: el pago indicado en el enunciado sigue siendo una simulación.
