# Carrito de compras

Implementación en `feature/carrito-jair`, integrada con `origin/main` en `594a6ff`. La nueva landing del equipo se conserva. El PR debe revisarse antes de fusionar; no se ha desplegado el proyecto.

## Funciones

- Añadir exclusivamente desde el detalle de libro, sin duplicar líneas ni superar el stock.
- Panel desplegable en catálogo y detalle; página completa en `/carrito`.
- Contador compartido; cantidades mediante botones o edición directa, con validación de enteros entre 1 y stock.
- Eliminación y vaciado con confirmación; estado vacío y checkout deshabilitado sin libros.
- Totales en céntimos, expresados en EUR; se conservan todos los campos de books.json y las líneas `{bookId, quantity}`.
- Navegación al checkout existente sin implementar ni modificar pago.
- Persistencia local del carrito e idioma; restauración con validación de IDs, cantidades y stock. Si el navegador bloquea almacenamiento, funciona en memoria. No sincroniza pestañas ni inventario remoto.
- Español e inglés compartidos con el selector del encabezado: controles, mensajes, errores, textos accesibles, género e importes. Se conservan títulos y autores originales.
- Diseño con portadas amplias, resumen lateral fijo en escritorio y barra de continuación en móvil; estilos limitados al carrito y colores del proyecto.

## Arquitectura e integración

`src/pages/carrito/` contiene página, lista, resumen, panel, selector de cantidades, altas desde detalle y persistencia. Reutiliza `useCart` y CartProvider existentes, además de las utilidades monetarias. No cambia los contextos de carrito/autenticación ni el código de pago/perfil.

`src/context/LanguageProvider.jsx`, `LanguageContext.js` y `src/hooks/useLanguage.js` comparten la selección de idioma. Los mensajes están en `src/pages/carrito/utils/cartMessages.js`. El equipo puede reutilizar el proveedor para traducir sus vistas; esta entrega no traduce automáticamente catálogo, perfil, checkout ni sinopsis/reseñas del detalle.

Los únicos puntos de integración compartidos son:
- `App.jsx`: monta idioma, panel y adaptador del contador.
- `Header.jsx`: acepta las props opcionales `language` y `onLanguageChange`, conserva funcionamiento independiente y traduce etiquetas del encabezado.
- `Libro.jsx`: sustituye la alerta de compra por AddToCart; no cambia reseñas ni datos del libro.
- `AppRouter.jsx`: conserva la nueva Landing y restaura las rutas de detalle/perfil y PrivateRoute para checkout/perfil que habían desaparecido en main.

## Validación

`npm.cmd test`: 24 pruebas aprobadas. Incluyen stock, cantidades inválidas, totales, sincronización, persistencia, datos corruptos, StrictMode, idioma, protecciones, resumen/pago simulado existente y últimos cinco pedidos del perfil.

`npm.cmd run build`: correcto después de integrar main.

Lint de los archivos implementados: correcto. `npm.cmd run lint` conserva dos errores preexistentes de Fast Refresh en los contextos de checkout y autenticación. No se desactivaron reglas para ocultarlos.

También se realizaron pruebas mediante Edge sin ventana en una sesión aislada: altas, edición, recarga, vaciado, catálogo, panel e idiomas; sin errores JavaScript ni desbordamientos horizontales a 320, 390, 768 y 1440 px. Se inspeccionaron capturas de escritorio, móvil, panel y estado vacío. Estas pruebas de navegador preceden a la integración de la última landing; tras integrar se repitieron las 24 pruebas y el build.

## Uso local

Abrir la raíz del repositorio en Visual Studio Code:
```powershell
npm.cmd ci
npm.cmd run dev
```
Abrir el puerto que muestre Vite. Catálogo y login del equipo ya están integrados. Para pruebas de casos de stock: `/libro/book-001`, `/libro/book-002` (stock 1) y `/libro/book-005` (agotado). Para las pruebas: `npm.cmd test`.

Si Vite informa de otro proceso, utilizar la instancia ya abierta o detenerla con Ctrl+C en su terminal antes de iniciar otra.

## Referencia y uso de IA

Referencia funcional: [gestión de la bolsa de Adidas](https://www.adidas.co.uk/help/ordering/how-do-i-manage-the-content-of-my-shopping-bag). La página de carrito depende de sesión; no se afirma una reproducción exacta de su diseño actual. Se adaptaron controles directos, separación de productos/resumen y jerarquía visual a Relatos de Papel, sin usar marca ni recursos de Adidas.

Se utilizó ChatGPT/Codex para implementar React/CSS y pruebas. Prompts de esta entrega: implementar exclusivamente carrito con stock, Context, EUR y checkout existente; mejorar disposición tomando Adidas como inspiración; integrar español/inglés y auditar requisitos. Conservar esta conversación para la vídeo-memoria. Los porcentajes de aceptación y ahorro de tiempo deben valorarse por el equipo; no se inventaron métricas.

Consultar `AUDITORIA_ACTIVIDAD_1.md` para los pendientes.

## Actualización tras integración del equipo

El PR original #3 ya está fusionado en main. La auditoría actual incorpora catálogo y login reales y prueba el recorrido completo con 24 casos. La fuente local de libros está conectada; quedan búsqueda por título, destino normal de login, cupones y otros pendientes descritos en la auditoría actual.
