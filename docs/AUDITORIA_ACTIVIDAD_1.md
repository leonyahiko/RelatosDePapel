# Auditoría de la Actividad 1

Revisión del 15 de diciembre de 2026 sobre `feature/carrito-jair`, incorporando main hasta `594a6ff`. Fuentes: DWFS_CHECKED_ACT_1.docx, requisitos expresos del usuario, código actual y pruebas. Esta revisión sustituye los hallazgos anteriores que describían catálogo/login como marcadores: el equipo ya los implementó y fusionó el PR original del carrito (#3).

## Resultado comprobado

**24 pruebas aprobadas y build correcto.** Incluyen el flujo real de componentes: catálogo → detalle → carrito → formulario de login → checkout protegido → alerta de compra → vaciado → catálogo. Se usaron datos locales y sesión simulada, sin cobro real.

El carrito recibe los libros del catálogo actual: ambos usan books.json y el enlace /libro/{book.id}. Los 36 registros cumplen los diez campos acordados, tienen IDs únicos y portadas existentes. Una futura API o fuente dinámica aún debe integrarse en una fuente compartida; no basta pasar un objeto con ID desconocido.

## Requisitos y estado

| Requisito | Estado | Evidencia o pendiente |
| --- | --- | --- |
| Esquema id/title/author/genre/description/price/currency/stock/rating/image | Cumple | Tres pruebas validan tipos, campos, IDs y 36 portadas. |
| Añadir exclusivamente desde detalle | Cumple | El catálogo enlaza a ficha; AddToCart solo aparece en Libro. |
| Carrito visible en catálogo y detalle | Cumple | Panel desplegable con productos, cantidades, total y checkout. |
| Context y hook personalizado | Cumple | CartProvider/useCart existentes; no hay carrito paralelo. |
| Cantidades enteras, stock, eliminación y total EUR | Cumple en interfaz | Validación numérica, stock 0/1/máximo, eliminación/vaciado y céntimos. |
| Navegar a checkout sin perder productos | Cumple | Prueba con formulario de login y retorno a checkout; contrato {bookId, quantity}. |
| Español/inglés del carrito | Cumple | Encabezado, panel, botones, mensajes, errores, aria, géneros y formato EUR; idioma persistido. |
| Idiomas de toda la aplicación | Pendiente | Catálogo, landing, login, detalle informativo, perfil, footer y checkout conservan textos en español. |
| Persistencia al recargar | Cumple como mejora | localStorage; valida datos guardados, IDs y stock; no sincroniza pestañas/inventario remoto. |
| Adaptación móvil/escritorio | Comprobada en versión del carrito | Revisión headless ES/EN a 320/390/768/1440, antes de últimas modificaciones globales del equipo. Repetir revisión visual final con footer/CSS global actuales. |
| Datos simulados sin backend | Cumple | JSON locales; no se realizaron cobros ni se implementó backend. |
| Mínimo 10 componentes funcionales JSX | Cumple por inspección | App, Header, Main, Logo, Landing, Hero, BookCard, Catalogo, Libro, Carrito, CartSummary, Checkout, Perfil, etc. |
| useState/useEffect/useContext y custom hook usado | Cumple | Estado UI/carrito, efectos de idioma/persistencia y contextos. |
| Mínimo 4 rutas | Cumple | Rutas para landing, catálogo, libro, login, perfil, home, checkout, registro y carrito; existe fallback a landing. |
| React Router V6 del enunciado | Revisar con equipo | El proyecto utiliza V7.18.7; no se cambió la versión unilateralmente. |
| Landing | Implementada | Se conservan las nuevas secciones del equipo. |
| Catálogo con navegación a detalle | Cumple | 36 tarjetas BookCard y enlaces /libro/book-XXX; prueba integrada. |
| Buscar por título | **Pendiente** | Header envía a /principal?q=..., ruta no registrada; Catalogo no lee q ni filtra books. |
| Login y redirección a perfil | **Parcial** | Formulario y sesión funcionan. Retorna a la ruta protegida si existe state.from; acceso normal usa /catalogo, no /perfil como exige el enunciado. |
| Checkout protegido y simulación | Cumple en prueba | PrivateRoute, resumen, alerta antes de vaciar y redirección a catálogo. |
| Perfil protegido y 5 pedidos recientes | Cumple en prueba | Protección, perfil y cinco pedidos ordenados comprobados. |
| Cupón de descuento | **Pendiente** | LECTURA15 solo está fijo en maqueta docs/Camilo. Checkout activo no aplica descuentos. No es mínimo explícito del enunciado leído; sí funcionalidad adicional a revisar según acuerdos del proyecto. |
| Uso de IA para estilos/datos | Evidencia parcial | INFORME_IA.md y CARRITO_IMPLEMENTACION.md. Completar métricas reales y evidencia en vídeo. |
| Despliegue público, TXT URL y vídeo/entrega | No verificado | No se verificaron despliegue, vídeo MP4 máximo 20 minutos, enlace OneDrive institucional ni paquete final sin node_modules. |

## Pendientes priorizados

1. **Búsqueda por título:** unificar ruta del buscador con /catalogo y aplicar filtro por título, incluidas búsqueda vacía y sin resultados. Footer también tiene enlaces a /principal que caen en el fallback.
2. **Cupón funcional:** acordar código/reglas, entrada editable, aplicar/quitar, validación, mensajes ES/EN y recálculo en céntimos; pruebas de código inválido/vencido, cambios de cantidad y total no negativo. No implementar solo un texto «aplicado». Véase CONTRATO_LIBROS_Y_CUPONES.md.
3. **Destino del login:** cumplir /perfil como destino normal; conservar retorno a /checkout cuando lo pide PrivateRoute. La contraseña actual solo comprueba longitud mínima y el contexto valida correo del mock: es una simulación de clase, no autenticación real.
4. **Lint global:** dos errores previos react-refresh/only-export-components en checkout/context/CartContext.jsx:126 y perfil/context/AuthContext.jsx:42. Separar exportaciones con un cambio coordinado.
5. **Internacionalización restante:** compartir LanguageProvider/useLanguage en las vistas del equipo; no se afirma traducción completa del sitio.
6. **Revisar enlaces:** /principal en Header/footer no existe; LinkButton genérico sigue con destino #. Libro del mes ya usa /libro/{featuredBook.id}, por lo que el antiguo problema /libros/pedro-paramo queda resuelto. Las rutas de políticas del footer caen también en el fallback.
7. **Fuente dinámica de libros:** cuando llegue API/catálogo remoto, unificar lookup y carga para detalle, carrito y checkout; reconciliar stock y precios. El catálogo local actual ya está conectado.
8. **Contexto heredado:** addItem devuelve un booleano calculado dentro del actualizador React, no fiable como confirmación síncrona. El carrito nuevo confirma por estado. La UI valida cantidades, pero otros consumidores no deberían enviar cantidades arbitrarias al contexto sin validación.
9. **Entrega:** confirmar V7/V6 con el equipo, completar revisión visual tras CSS/footer nuevos, probar despliegue, registrar prompts y métricas reales, grabar vídeo y preparar entrega.

No se implementaron cupones, búsqueda, autenticación real ni cambios de pago como parte de esta auditoría. Se conservaron los cambios ajenos.

## Comandos y límites

- npm.cmd test: 24 pruebas aprobadas, con detector de errores inesperados del DOM.
- npm.cmd run build: correcto sobre la integración actual.
- npm.cmd run lint: dos errores preexistentes.
- git diff --check: sin errores en el resultado final.
- No se declara certificación WCAG ni validación en todos los navegadores.
- No se fusiona el nuevo PR de auditoría ni se despliega automáticamente.
