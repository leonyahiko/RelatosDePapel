# Registro de uso de IA · Relatos de Papel

**UNIR · Desarrollo Web Full Stack · Actividad 1 · 14 de diciembre de 2026**

**Herramienta y alcance.** Se utilizó ChatGPT para crear datos ficticios, redactar descripciones y reseñas originales, generar ilustraciones y comprobar el conjunto. Se siguieron las páginas 5 a 7 del enunciado y los diez campos de libro aprobados por el equipo. No se modificó el proyecto React.

**Extracto del prompt original para la vídeo-memoria**

> Generar un conjunto coherente de datos simulados que pueda utilizarse para desarrollar las siguientes funcionalidades:
>
> - Catálogo de libros.
> - Detalle de libros.
> - Carrito de compras.
> - Inicio de sesión simulado.
> - Perfil de usuario.
> - Historial de los últimos cinco pedidos.
> - Checkout simulado.

## Resultado entregado

| Archivo | Registros | Líneas de JSON |
| --- | ---: | ---: |
| books.json | 36 libros | 434 |
| users.json | 7 perfiles | 65 |
| orders.json | 32 pedidos | 786 |
| reviews.json | 72 reseñas | 578 |
| **Total** | **147** | **1.863** |

Se contaron líneas físicas con sangría de dos espacios. El README incluye un ejemplo de JavaScript de 21 líneas contando separaciones. Las 36 portadas WebP y este informe se contabilizan aparte. El equipo debe registrar como código integrado solo lo que incorpore efectivamente al proyecto.

## Validaciones ejecutadas

- Los cuatro archivos se leyeron con `JSON.parse`. Se comprobaron los identificadores únicos, los correos de ejemplo y las referencias de pedidos y reseñas.
- Se recalcularon en céntimos las 72 líneas de pedido y los 32 totales. El resultado fue de 115 ejemplares y 2.051,27 € en compras simuladas.
- Se verificaron las fechas de alta, compra y reseña. Cada reseña corresponde a una compra anterior del mismo usuario. Las medias coinciden con las 36 valoraciones del catálogo.
- Se decodificaron los 36 WebP de 480 × 720 píxeles. Se revisó visualmente su correspondencia con el catálogo.
- Se ejecutaron las consultas del README con JavaScript. Buscar «JARDIN» recuperó dos títulos. El primer perfil devolvió cinco de ocho pedidos en orden descendente y el último, una lista vacía.

**Errores y correcciones.** Las pruebas del conjunto generado no revelaron errores de sintaxis, referencias, importes ni rutas de imagen. No se necesitaron correcciones de datos. El inicio de sesión, la navegación y el vaciado del carrito quedan por comprobar en la SPA del equipo.

**Limitaciones.** El correo selecciona un perfil ficticio sin verificar identidad. No hay credenciales, persistencia, pago real ni servicios externos. El stock es una fotografía actual, independiente de las ventas históricas. Todos los pedidos figuran como entregados, sin gastos, descuentos ni devoluciones.

## Evidencia para la vídeo-memoria

Mostrar el prompt completo de la conversación, la ficha de `book-001` y el resultado de `ultimosCinco("user-001")`. El enunciado pide valorar las respuestas de IA y el tiempo ahorrado. Estos datos dependen de la revisión del equipo.

- **Valoración del equipo.** Si acepta esta única respuesta como correcta o parcialmente correcta, ese grupo representa el 100 % de esta consulta y las incorrectas, el 0 %. Si la rechaza, los porcentajes se invierten. Para el balance de toda la actividad, contar también las demás respuestas y dividir cada grupo por el total.
- **Tiempo ahorrado.** Registrar una estimación comparable de creación y comprobación manual (___ min) y restar el tiempo de preparar el prompt, generar, revisar y corregir con IA (___ min). Ahorro estimado del equipo, ___ min. No se cronometró una ejecución manual.
