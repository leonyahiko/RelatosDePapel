# Pedidos del perfil y cupones

## Actualización de Git

Se ejecutó git fetch origin y se comprobó la integración con git merge-tree antes de git merge origin/main. No hubo conflictos; la rama ya contenía la última versión disponible de main. Esta revisión no crea commits ni hace push.

## Pedidos

Checkout guarda el pedido asociado a user.id antes de mostrar la alerta de éxito, vaciar el carrito y redirigir. El pedido conserva fecha, estado pending, moneda EUR, títulos/precios/cantidades de la compra, subtotal, descuento, cupón y total. No guarda datos de tarjeta ni contraseñas.

El perfil combina los pedidos del navegador con src/data/orders.json, filtra por usuario y muestra los cinco más recientes. Los pedidos de ejemplo no se modifican. Usuarios distintos ven historiales distintos. La sesión continúa siendo la simulada del equipo; tras recargar puede ser necesario iniciar sesión otra vez con el mismo usuario para consultar sus compras.

La persistencia es localStorage (relatos-de-papel:orders:v1), no una base de datos remota. Se conserva en ese navegador y origen; no se comparte entre dispositivos ni cuentas de navegador. El frontend no puede escribir en orders.json del repositorio. Si el almacenamiento falla, checkout informa del error y conserva el carrito. Una protección evita generar dos pedidos con un doble clic.

## Contrato provisional de cupones aprobado

El adaptador busca src/data/cupones.json. No se crea ese archivo para no interferir con el trabajo del compañero. Su ausencia produce una lista vacía, no un error de compilación. Si se acuerda otro nombre o esquema, ajustar src/pages/carrito/utils/couponCatalog.js y el contrato de reglas.

Formato esperado: array de objetos. Ejemplo ilustrativo, no un código habilitado en la aplicación:

```json
[
  {
    "code": "EJEMPLO15",
    "type": "percentage",
    "value": 15,
    "active": false,
    "expiresAt": "2026-12-31",
    "minSubtotal": 30
  }
]
```

- code: string único, comparado sin espacios exteriores ni diferencias de mayúsculas.
- type: percentage o fixed. value es el porcentaje (mayor que 0 y máximo 100) o importe fijo en EUR (mayor que 0).
- active: debe ser true para aceptar el cupón.
- expiresAt: opcional/null; fecha YYYY-MM-DD inclusiva hasta 23:59:59.999 UTC, o fecha/hora ISO con zona horaria.
- minSubtotal: opcional, por defecto 0; importe mínimo en EUR antes del descuento.
- Un solo cupón por compra, sin acumulación. Los códigos duplicados en el JSON se rechazan.

Los controles de aplicar/quitar están solo en checkout; el estado del cupón sigue compartido vía `CouponProvider` (si el usuario vuelve al carrito, el total allí muestra subtotal sin descuento en la UI del carrito). Mensajes ES/EN, subtotal/total, panel y barra móvil se mantienen coherentes. El descuento se recalcula al cambiar cantidades y se limita al subtotal. Checkout vuelve a comprobar condiciones al pagar y no completa el pedido si el cupón seleccionado ya no es válido. El pedido guarda el descuento real aplicado.

La selección de cupón se mantiene al navegar durante la sesión; no se guarda entre recargas. Sin JSON real no hay códigos aceptados. Los códigos TEST15 usados en pruebas solo existen en los fixtures de pruebas, no en producción. Las condiciones son una simulación frontend; una futura API deberá validar nuevamente descuentos, precios y stock.

## Archivos y pruebas

- orderRepository.js, profileData.js y useProfileOrders.js: persistencia, combinación y suscripción del historial.
- Checkout.jsx: crear pedido, comprobar cupón, evitar duplicados y manejar fallo de almacenamiento.
- Perfil.jsx: priorizar el título histórico de cada compra cuando existe.
- CouponProvider, useCoupon, couponRules, couponCatalog y CouponEntry: estado/reglas/adaptador/interfaz de cupones.
- Totales del carrito, panel y barra móvil conectados al descuento.
- Eliminados los comentarios de src/pages/carrito; documentación y comentarios de otros módulos se conservan.

33 pruebas aprobadas. Incluyen recorrido catálogo/login/checkout/perfil, historial separado por usuario, restauración, fallo de almacenamiento, doble clic, cupón porcentual/fijo, vigencia, mínimo, configuración inválida, datos y comportamiento existente del carrito. Build correcto. Lint mantiene los dos errores preexistentes de Fast Refresh de los contextos originales; no se introducen errores nuevos.

Esta nota actualiza los apartados de pedidos y cupones de las auditorías anteriores: la funcionalidad ya está preparada localmente, pero siguen pendientes el JSON real, su validación conjunta y la publicación autorizada de estos cambios.
