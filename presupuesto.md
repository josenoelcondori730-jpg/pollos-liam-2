# Presupuesto y estimación de costos

## Sitio web y sistema de pedidos - Pollos Liam

Basado en Dinwiddie, *Software Estimation Without Guessing*, cap. 2 y 3.

---

## 1. El método: descomponer y sumar

La estimación se divide en partes funcionales del proyecto: catálogo web,
conexión PHP/MySQL, toma de pedidos, panel privado y pruebas. Los valores son
horas de trabajo estimadas, no un registro de horas ya trabajadas ni una
cotización comercial.

## 2. Descomposición por funcionalidad

| Parte | Optimista | Probable | Pesimista |
|---|---:|---:|---:|
| Estructura MySQL y datos del catálogo | 3 h | 5 h | 8 h |
| Endpoints PHP y conexión a MySQL | 4 h | 7 h | 12 h |
| Catálogo dinámico y estados de interfaz | 5 h | 8 h | 14 h |
| Formulario y validación de pedidos en servidor | 3 h | 5 h | 9 h |
| Login, sesiones y panel del dueño | 4 h | 7 h | 12 h |
| Pruebas de integración y correcciones | 3 h | 6 h | 10 h |
| Documentación de instalación y despliegue | 2 h | 4 h | 7 h |
| Coordinación y ajustes imprevistos | 2 h | 4 h | 8 h |
| **Total** | **26 h** | **46 h** | **80 h** |

La estimación considera el panel con resumen diario, listado de los 50 pedidos
más recientes, autenticación de dueño, validación en servidor y verificación
del recorrido de pedido desde el formulario hasta MySQL y el panel.

## 3. De horas a dinero

Para comparar escenarios se conserva la tarifa referencial del documento:
**35 Bs por hora** (supuesto formativo; no es una cotización de mercado).

| Escenario | Horas | Costo de mano de obra |
|---|---:|---:|
| Optimista | 26 h | 910 Bs |
| **Probable** | **46 h** | **1.610 Bs** |
| Pesimista | 80 h | 2.800 Bs |

## 4. Costos de infraestructura

El sistema corre actualmente en XAMPP local, por lo que no tiene costo de
hosting mensual mientras se use solo en esa computadora. Para permitir acceso
público, el presupuesto debe incluir servicios de terceros. Como referencia
preliminar —a confirmar con proveedores al contratar—:

| Concepto | Costo mensual estimado | Nota |
|---|---:|---|
| Hosting compatible con PHP y MySQL | 30 a 60 Bs | Puede variar por recursos, soporte y copias |
| Dominio `.bo` | ~21 Bs/mes | Referencia de 250 Bs al año |
| Certificado HTTPS | 0 Bs | Puede obtenerse con Let's Encrypt; depende del hosting |
| **Total estimado publicado** | **~50 a 80 Bs** | No incluye correo ni soporte contratado |

## 5. Presupuesto final

| Concepto | Monto |
|---|---:|
| Desarrollo, escenario optimista | 910 Bs |
| Desarrollo, escenario probable | 1.610 Bs |
| Desarrollo, escenario pesimista | 2.800 Bs |
| Infraestructura, primer año (referencial) | 600 a 960 Bs |
| **Total probable con primer año de infraestructura** | **2.210 a 2.570 Bs** |
| **Rango completo, de optimista a pesimista con infraestructura** | **1.510 a 3.760 Bs** |

El rango no incluye mantenimiento posterior, capacitación, compra de equipos,
comisiones de pago, cambios de alcance ni el tiempo para contratar y configurar
un hosting. La infraestructura es un costo futuro: el sitio todavía está
instalado y probado localmente en XAMPP.

**Supuesto principal:** el cliente entrega a tiempo los datos de productos,
horarios, contacto y cuenta del dueño, y aprueba el alcance. Los costos de
hosting y dominio deben confirmarse antes de publicar el sitio.
