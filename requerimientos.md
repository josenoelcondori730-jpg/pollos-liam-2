# Especificación de requerimientos

## Sistema de gestión de pedidos - Pollos Liam

Basado en IEEE 830-1998
Versión 1.0 · 23 de noviembre de 2026

---

## 1. Introducción

### 1.1 Propósito

Especificar los requerimientos funcionales y no funcionales del sistema de
gestión de pedidos, de modo que sea posible verificar objetivamente si el
sistema entregado los cumple.

### 1.2 Alcance

El sistema de Pollos Liam registrará, consultará y actualizará pedidos por
encargo. Centralizará los datos del cliente, el producto, la cantidad, la
dirección o referencia de ubicación y la fecha y hora de entrega. También
permitirá consultar el catálogo y administrar su disponibilidad. Las
operaciones de registro y modificación estarán disponibles para operadores
autenticados. No incluye facturación, control de inventario, notificaciones
automáticas, geolocalización en tiempo real ni administración de múltiples
sucursales.

### 1.3 Definiciones

| Término | Significado en este documento |
|---|---|
| **Pedido** | encargo registrado con datos del cliente, un plato, una cantidad y fecha y hora de entrega |
| **Pedido pendiente** | pedido que aún no ha sido marcado como entregado |
| **Pedido entregado** | pedido marcado manualmente por el operador después de completar la entrega |
| **Operador** | propietaria o integrante del personal autorizado para registrar, consultar y actualizar pedidos |
| **Catálogo** | conjunto de platos registrados con precio y estado de disponibilidad |

### 1.4 Referencias

Ver el marco teórico del proyecto.

---

## 2. Requerimientos funcionales

| Id | Requerimiento | Prioridad | Origen |
|---|---|---|---|
| RF-01 | El sistema **debe** permitir registrar un pedido con nombre del cliente, teléfono opcional, plato, cantidad, dirección o referencia de ubicación, fecha y hora de entrega | alta | entrevista, observación y propuesta |
| RF-02 | El sistema **debe** rechazar el registro si falta el nombre del cliente, el plato, la cantidad, la dirección o referencia de ubicación o la fecha y hora de entrega | alta | propuesta y observación de datos incompletos |
| RF-03 | El sistema **debe** rechazar cantidades menores que uno o que no sean números enteros | alta | validación de datos del pedido |
| RF-04 | El sistema **debe** mostrar una confirmación visible después de guardar correctamente un pedido | alta | objetivo específico |
| RF-05 | El sistema **debe** listar los pedidos pendientes ordenados por fecha y hora de entrega, desde la más próxima | alta | problema central |
| RF-06 | El sistema **debe** permitir filtrar los pedidos pendientes por una fecha determinada | alta | objetivo específico |
| RF-07 | El sistema **debe** permitir buscar pedidos pendientes por nombre del cliente | alta | objetivo específico |
| RF-08 | El sistema **debe** permitir marcar un pedido pendiente como entregado | alta | ciclo de vida del pedido |
| RF-09 | El sistema **debe** mostrar el catálogo con nombre del plato, precio y estado de disponibilidad | alta | dificultad sobre el menú actualizado |
| RF-10 | El sistema **debe** permitir administrar la disponibilidad de un plato del catálogo | media | alcance de la propuesta |
| RF-11 | El sistema **debe** permitir registrar nuevos platos y actualizar sus datos y precios | media | alcance de la propuesta |
| RF-12 | El sistema **debe** permitir exportar una copia de la base de datos desde la interfaz | media | prevención de pérdida de pedidos |
| RF-13 | El sistema **debe** exigir autenticación al operador antes de registrar o modificar pedidos y catálogo | alta | protección de las operaciones y los datos compartidos |

---

## 3. Requerimientos no funcionales

| Id | Requerimiento | Cómo se verifica |
|---|---|---|
| RNF-01 | El registro completo de un pedido **debe** poder realizarse en no más de **60 segundos** por una persona después de una práctica breve | cronometra tres registros completos con el personal |
| RNF-02 | El formulario de registro **debe** presentar como máximo **seis campos obligatorios** | contar los campos marcados como obligatorios |
| RNF-03 | El sistema **debe** ser usable en navegadores móviles con ancho de al menos **360 px** sin desplazamiento horizontal | probar las funciones principales a 360 px de ancho |
| RNF-04 | Los botones principales usados en el registro y consulta **deben** tener al menos **44 × 44 px** | medir las dimensiones con las herramientas del navegador |
| RNF-05 | Los pedidos guardados **deben** seguir disponibles después de cerrar y volver a abrir el navegador | cerrar la sesión, abrir el sistema y consultar los pedidos |
| RNF-06 | Las credenciales **deben** ser requeridas para usar las funciones de registro y modificación | intentar acceder sin iniciar sesión y registrar el resultado |
| RNF-07 | Los datos registrados **deben** conservarse al recargar la página después de una operación exitosa | registrar un pedido, recargar y comprobar que permanece |
| RNF-08 | Los mensajes de validación **deben** indicar el campo faltante o incorrecto antes de guardar | intentar guardar con datos incompletos o inválidos |

---

## 4. Requerimientos omitidos de la norma

La IEEE 830 contempla secciones que no aplican a este proyecto y se omiten
explícitamente:

- **interfaces de hardware**: el sistema no interactúa con dispositivos
- **requisitos de rendimiento en tiempo real**: no existe coordinación o
  respuesta de tiempo crítico más allá del tiempo de registro medible en RNF-01
- **requisitos de portabilidad entre sistemas operativos**: al ser una
  aplicación web compatible con navegadores, no se requiere una instalación
  específica por sistema operativo

