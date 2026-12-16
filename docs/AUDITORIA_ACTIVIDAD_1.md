# Auditoría de la Actividad 1

Revisión del 15 de diciembre de 2026 sobre la rama `feature/carrito-jair`, tras incorporar `origin/main` en `6486ed1`. Fuentes: enunciado DWFS_CHECKED_ACT_1.docx, requisitos expresos del usuario, código local y pruebas ejecutadas. Esta auditoría no certifica toda la actividad como terminada.

## Carrito y requisitos acordados

| Requisito | Estado | Evidencia |
| --- | --- | --- |
| Esquema id/title/author/genre/description/price/currency/stock/rating/image | Cumple | Reutiliza books.json sin cambiar los 36 registros. |
| Añadir solo desde detalle | Cumple | AddToCart solo se monta en Libro; pruebas verifican ausencia de alta en catálogo. |
| Visible en catálogo y detalle | Cumple | CartPanel desplegable en ambas rutas, con líneas, total y controles. |
| Estado compartido y hook personalizado | Cumple | Context y useCart existentes; mismo contador, carrito y checkout. |
| Cantidades y stock | Cumple en interfaz | Botones y entrada numérica; rechazo de cero, negativos, decimales, vacío y exceso. Validación al restaurar datos locales. |
| Eliminar y vaciar | Cumple | Eliminación individual, vaciado con confirmación/cancelación y mensajes accesibles. |
| Total EUR | Cumple | Cálculo en céntimos; caso 2 × 18,50 + 16,25 = 53,25. Formato según idioma sin convertir moneda. |
| Continuar a checkout sin implementar pago | Cumple | Ruta existente protegida; no se vacía al navegar. Checkout deshabilitado con carrito vacío. |
| Español e inglés | Cumple para carrito/encabezado | Selector compartido, persistencia de idioma, errores/confirmaciones/aria traducidos. Títulos y autores conservan su idioma original. |
| Datos simulados | Cumple | Datos locales, sin backend ni peticiones comerciales. |
| Adaptación móvil/escritorio | Comprobado | Pruebas headless y revisión visual; anchos 320/390/768/1440 sin desbordamiento horizontal. |
| Guardar al recargar | Cumple como mejora adicional | localStorage con recuperación segura; pruebas de corrupción y StrictMode. |
| Conservar trabajo ajeno | Cumple | Se integró main y se conserva Landing; no se reescribió catálogo, autenticación, perfil ni pago. |

## Requisitos globales del enunciado

| Requisito | Estado | Hallazgo |
| --- | --- | --- |
| Mínimo 10 componentes funcionales con JSX | Cumple por inspección | Entre otros: App, Header, Main, Logo, Landing, Hero, BenefitsBar, ExploreCollection, CardCollection, Libro, Carrito y CartSummary. No se cuentan marcadores vacíos para justificar el mínimo. |
| useState/useEffect/useContext | Cumple | Estado de carrito/UI, persistencia/idioma y consumo de contextos. |
| Hook personalizado utilizado | Cumple | useCart, useLanguage y useProfileOrders. |
| Mínimo 4 rutas | Cumple | 8 rutas registradas; algunas vistas aún están incompletas. |
| React Router V6 mencionado en el enunciado | Revisar con el equipo | El repositorio declara React Router DOM 7.18.7. No se cambió la versión unilateralmente. |
| Landing | Implementada, con enlaces pendientes | Se conserva la nueva Landing; véanse incidencias de navegación debajo. |
| Login con formulario y redirección a perfil | Pendiente | Login.jsx solo renderiza un marcador. El contexto de sesión existe, pero falta conectar el formulario. |
| Catálogo con búsqueda por título y enlaces a detalle | Pendiente | Catalogo.jsx es un marcador; Header navega con q pero no existe filtrado implementado en catálogo. |
| Detalle de libro y alta al carrito | Cumple | Datos, reseñas, cantidad y alta conectada; ruta restaurada después de incorporar main. |
| Checkout protegido, resumen y pago simulado | Componente comprobado; flujo desde login pendiente | Pruebas con sesión simulada verifican resumen y alerta antes de vaciar/redirigir a catálogo. No se implementó nuevo pago. |
| Perfil protegido y últimos 5 pedidos | Componente comprobado; acceso desde login pendiente | Pruebas de protección y datos de perfil/lista ordenada de cinco pedidos. |
| Uso de IA para estilos y datos | Evidencia parcial disponible | INFORME_IA.md para datos y CARRITO_IMPLEMENTACION.md para esta entrega. Completar evidencia de vídeo y métricas evaluadas por el equipo. |
| Despliegue público y TXT con URL | No verificado | No se encontró URL de despliegue en README/docs revisados; no se desplegó ni se dio por cumplido. |
| Vídeo MP4, máximo 20 minutos, enlace OneDrive institucional y entrega | Pendiente de evidencia | No se verificaron vídeo, enlace, equipo registrado ni paquete final sin node_modules. |
| Traducción de toda la aplicación | Pendiente fuera del carrito | Landing, detalle informativo, perfil y checkout todavía contienen textos en español. El proveedor de idioma queda disponible para su integración. |

## Incidencias y próximos pasos

1. **Alta prioridad: completar catálogo y login.** Bloquean el recorrido de compra desde la interfaz, aunque carrito/checkout funcionen con datos y sesión simulados.
2. **Revisar y fusionar el PR con los cambios del equipo.** Main en 6486ed1 había eliminado /libro/:id, /perfil y la protección de /checkout. Este PR restaura esas conexiones conservando Landing; las pruebas cubren la regresión.
3. **Lint global pendiente:** react-refresh/only-export-components en checkout/context/CartContext.jsx:126 y perfil/context/AuthContext.jsx:42. Separar hooks/contextos de componentes mediante un cambio coordinado; no desactivar reglas.
4. **Enlaces de landing:** LibroDelMes apunta a /libros/pedro-paramo, que no coincide con /libro/:id ni con IDs book-XXX. LinkButton sigue usando destino #. Revisar los enlaces y seleccionar un libro real del mock. No se modificó la landing.
5. **Ruta desconocida:** existe NotFound.jsx pero falta una ruta comodín. No es un requisito mínimo explícito, sí una mejora de navegación.
6. **Internacionalización del resto de vistas:** conectar useLanguage en los módulos correspondientes. El selector ahora comparte estado, pero no traduce automáticamente textos ajenos al carrito.
7. **Contexto heredado:** addItem devuelve un booleano calculado dentro de un actualizador de React; no es una confirmación síncrona fiable. Esta implementación confirma por estado y no depende del retorno. El contexto tampoco valida por sí solo todas las cantidades arbitrarias; la UI y restauración nuevas sí las validan. Coordinar endurecimiento del contrato si otros módulos lo invocan.
8. **Próxima validación del grupo:** ejecutar recorrido completo tras integrar login/catálogo, repetir build/lint y revisar despliegue público, idiomas y accesibilidad. No se afirma una certificación WCAG ni se han probado todos los navegadores.
9. **Entrega académica:** confirmar adecuación V7/V6, recopilar prompts/resultados y métricas reales de IA, grabar vídeo, publicar en OneDrive institucional y preparar archivo comprimido sin node_modules.

El import aventuras.jpg frente a Aventuras.jpg detectado en la preparación dejó de formar parte de la landing activa al integrar main; no se mantiene como bloqueo actual.

## Resultado de las comprobaciones

- 23 pruebas de integración aprobadas tras integrar main y restaurar las rutas.
- Build de producción correcto.
- Lint global: 2 errores preexistentes; lint del código nuevo/modificado correcto.
- Git diff --check sin errores.
- Pruebas headless ES/EN de interacción, recarga y dimensiones antes de la última integración; sin errores JavaScript.
- Sin cambios directos en main, sin despliegue y sin fusión automática del PR.

## Comprobaciones adicionales solicitadas

Contrato de datos: los 36 libros cumplen los diez atributos y tienen IDs y portadas válidos. La integración con la interfaz de catálogo y la recepción dinámica desde otra fuente siguen pendientes.

Cupones: no existe cupón funcional en checkout. LECTURA15 solo figura en la maqueta de docs/Camilo; la vista activa no aplica descuentos. Véase CONTRATO_LIBROS_Y_CUPONES.md para evidencia y criterios de integración.

