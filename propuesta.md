# Sistema de gestión de pedidos para Pollos Liam

**Propuesta de Proyecto Integrador**
Programa Académico Desconcentrado "Técnico Superior en Informática"
UMSA · Sede Colquencha

Autor: [Jose Noel condori fernandez]
Fecha: 16 noviembre de 2026

---

## Tipo de proyecto

**Proyecto integrador.** Se resuelve un problema concreto de un cliente real
construyendo un producto de software funcional, acompañado de la documentación
de ingeniería que respalda las decisiones tomadas.

No es una monografía: no se estudia el estado del arte de los sistemas de
pedidos, se construye uno. No es una investigación: no se responde una pregunta
abierta, se resuelve un problema conocido.

---

## El punto de partida

Este proyecto continúa el trabajo del módulo de Programación Web, en el que se
construyó el frontend: una página funcional, publicada, con los datos del
cliente en un archivo JSON.

Para completar el proyecto falta lo siguiente:

| Ya existe | Se construye este módulo |
|---|---|
| el frontend funcionando y publicado | la propuesta que lo justifica |
| los datos en un archivo JSON | una base de datos real |
| "funciona en mi máquina" | requerimientos, pruebas, costos y puesta en producción|

---

## El cliente

**Pollos Liam**, Av. Principal, Colquencha. Negocio familiar de
tres personas, en funcionamiento desde 2011. Vende platos a base de pollo al
público y por encargo.

**Cómo trabaja hoy:** el personal que atiende anota los encargos que recibe
por llamada en un cuaderno sobre el mostrador. En el registro se escriben el
nombre, el producto, la cantidad y la hora de entrega. A veces, antes de pasar
al cuaderno, los pedidos se anotan en papeles sueltos; no existe una copia
digital inmediata.

**Fuente de esta información:** entrevista con la propietaria, 18 de noviembre
de 2026, en el local. La información se complementó con observación directa y
revisión del cuaderno de pedidos.

---


## Formulación del problema

La propietaria y el personal de Pollos Liam registran los pedidos por encargo
en un cuaderno físico. Quien recibe las llamadas anota el nombre del cliente,
el producto, la cantidad y la hora de entrega.

Según la propietaria, el proceso presenta dificultades documentadas mediante
entrevista, observación y revisión del cuaderno realizadas el 18 de noviembre
de 2026:

**Demoras y confusión con las notas.** Cuando el local tiene muchos clientes,
el personal debe atender el mostrador y recibir pedidos. Se observó que algunos
pedidos telefónicos se anotan primero en un papel suelto y se transcriben
después al cuaderno, lo que demora la consulta y puede ocasionar pérdidas o
confusiones.

**Ubicación del cliente.** Algunos registros no incluyen una dirección o
referencia completa. Cuando el pedido se entrega, el personal puede tener que
llamar para confirmar la ubicación, lo que puede retrasar la entrega.

**Menú actualizado.** Los clientes consultan al personal qué platos están
disponibles y cuáles son sus precios. Un catálogo actualizado permitiría
comunicar esa información con mayor claridad.

                    

### Árbol de problemas

```
   EFECTOS      Posible insatisfacción de clientes
                Riesgo de pérdida de ingresos y desperdicio de comida
                Tiempo del personal dedicado a reconstruir información
                          ↑
   PROBLEMA     Demoras y confusión en los pedidos
   CENTRAL      y el registro de pedidos por encargo no permite consultar
                de forma confiable qué debe prepararse cada día
                          ↑
   CAUSAS       Los pedidos pueden anotarse primero en papeles sueltos
                La consulta por fecha requiere revisar varias hojas
                Algunos registros no incluyen ubicación completa
                El catálogo no siempre está actualizado.
```

### Problema central

> El registro manual de pedidos por encargo de Pollos Liam dificulta
> consultar de manera confiable qué pedidos deben prepararse y entregarse,
> además de dispersar información sobre el cliente, el producto, la ubicación
> y el menú disponible. Esta situación ocasiona retrasos, confusión y pedidos
> mal atendidos.

---

## Objetivos

### Objetivo general

Desarrollar un sistema web de registro y consulta de pedidos por encargo para
Pollos Liam que centralice la información de los pedidos y el catálogo de
productos, incluyendo la fecha y hora de entrega y la dirección o referencia
de ubicación proporcionada por el cliente.

### Objetivos específicos

1. Diseñar la base de datos relacional que registre los productos y los
   pedidos de cada cliente, incluyendo nombre, producto, cantidad, dirección o
   referencia de ubicación, y fecha y hora de entrega.
2. Implementar desde el navegador el registro de pedidos con validación de
   los datos obligatorios y una confirmación visible al guardar.
3. Implementar la consulta de pedidos pendientes filtrados por fecha y hora de
   entrega y por nombre del cliente.
4. Implementar una sección de catálogo que muestre los productos disponibles,
   sus precios y su estado de disponibilidad.
5. Verificar el funcionamiento del sistema mediante casos de prueba para el
   registro, la consulta, el catálogo y los datos incompletos.

## Justificación

**Práctica.** El personal de Pollos Liam atiende llamadas y pedidos por encargo
mientras realiza otras funciones en el mostrador. Un sistema con registro único
permitirá conservar los datos completos, consultar los pedidos que
correspondan a cada día y evitar que una nota incompleta cause confusión.
También hará visible el catálogo y las referencias de ubicación proporcionadas
por el cliente.

**Técnica.** Se propone una aplicación web porque el negocio puede consultar
la información desde el teléfono del mostrador o desde una computadora sin
instalar otro programa en cada equipo. PHP y MySQL permiten integrar el
frontend construido para Pollos Liam con una base de datos relacional y pueden
ser publicados en un hosting compartido.

**Social.** Una información centralizada facilita que la propietaria y los
empleados trabajen con los mismos datos, reduzcan llamadas repetidas por
ubicaciones o características del pedido y ofrezcan al cliente una atención
más clara y oportuna.

---

## Factibilidad

**Técnica.** El sistema requiere un servidor compatible con PHP 8 y MySQL,
disponible en algunos servicios de hosting compartido. El desarrollo se hace
con XAMPP en local, que permite trabajar sin conexión a internet. El frontend
ya está construido y publicado.

**Operativa.** El sistema lo utilizarán la propietaria y el personal autorizado;
en total, son tres personas. Podrán acceder desde un teléfono con navegador o
una computadora. La operación diaria se reduce a registrar un pedido, consultar
la lista del día y verificar
los datos de entrega. Se conservará el cuaderno como respaldo temporal durante
la puesta en uso del sistema.

*Riesgo identificado:* el registro depende de que se cargue el pedido en el
momento. Si se sigue anotando en el cuaderno "para pasarlo después", el sistema
no resuelve nada. Se mitiga dejando el registro accesible desde el celular del
mostrador, sin instalar nada.

**Económica.** El desarrollo se realiza como parte del módulo, sin costo para
el cliente. La publicación puede utilizar un hosting compartido compatible con
PHP y MySQL; el precio final debe confirmarse según el proveedor elegido. Como
referencia inicial se puede considerar el siguiente presupuesto:

| Concepto | Costo anual (Bs) |
|---|---|
| Hosting compartido con PHP y MySQL | 350 |
| Dominio .bo | 250 |
| **Total** | **600** |

Este costo es una estimación y no sustituye una cotización real del proveedor.
Debido a que el proyecto utiliza herramientas ya conocidas, el beneficio
económico no depende de licencias o contratación de personal adicional.


## Alcances y límites

### Alcance

El sistema entregado incluye:

- registro de pedidos con cliente, teléfono opcional, producto, cantidad,
  dirección o referencia de ubicación y fecha y hora de entrega
- consulta de pedidos pendientes filtrados por fecha y por nombre del cliente
- marcado de un pedido como entregado
- listado de productos con precio y disponibilidad
- administración básica del catálogo desde la interfaz
- respaldo de la base de datos mediante exportación
- autenticación para el personal autorizado antes de registrar o modificar datos
- uso desde navegador móvil y computadora

### Límites

El sistema **no** incluye, y en cada caso se indica por qué:

- **Cobros ni facturación electrónica.** Pollos Liam no planteó este problema
  como prioritario y una integración tributaria excedería el alcance de un
  proyecto de cuatro semanas.
- **Control de inventario e insumos.** El problema central consiste en registrar
  y consultar encargos; automatizar el stock no es necesario para resolverlo.
- **Notificaciones automáticas al cliente.** Requiere integración con un
  servicio externo de mensajería y no forma parte del objetivo del proyecto.
- **Geolocalización en tiempo real.** El sistema podrá guardar la dirección
  o referencia indicada por el cliente, pero no calculará rutas ni ubicaciones
  sin un servicio externo.
- **Múltiples sucursales.** Pollos Liam cuenta con un solo local, por lo que
  la solución no implementará administración por sucursal.
---

## Cronograma de actividades

### Descomposición del trabajo

```
1. Propuesta
   1.1 Formulación del problema
   1.2 Objetivos y justificación
   1.3 Factibilidad, alcances y límites
   1.4 Cronograma

2. Análisis
   2.1 Instrumento de recolección y entrevista
   2.2 Marco teórico
   2.3 Requerimientos funcionales y no funcionales
   2.4 Historias de usuario

3. Construcción
   3.1 Modelo de datos y base de datos creada
   3.2 Endpoints de registro y consulta
   3.3 Frontend conectado al backend

4. Verificación y cierre
   4.1 Matriz de casos de prueba ejecutada
   4.2 Respaldo y plan de puesta en producción
   4.3 Documento final y defensa
```

### Cronograma

| 1     | 16 al 19 nov 2026    | 1.1 a 1.4  | Propuesta del proyecto completa, incluyendo la formulación del problema, objetivos, justificación, factibilidad, alcances y límites **(Lab 1)** |
| 2     | 20 al 24 nov 2026    | 2.1 a 2.4  | Marco teórico, análisis del sistema y definición de los requerimientos funcionales y no funcionales **(Lab 2)**                                 |
| 3     | 25 nov al 01 dic 2026 | 3.1 a 3.3  | Desarrollo del sistema web de Pollos Liam, implementación de las funcionalidades principales y conexión con la base de datos **(Lab 3)** |
| 4     | 02 al 07 dic 2026    | 4.1 a 4.3  | Realización de pruebas, corrección de errores, respaldo de la base de datos y entrega del documento final |


## Resumen

Pollos Liam es un negocio familiar de comida rápida de Colquencha. El proyecto
implementa un sitio web para presentar el catálogo y facilitar a los clientes
el envío de pedidos con sus datos, productos, cantidades y horario de entrega.
Los pedidos se guardan en MySQL mediante endpoints PHP y se validan también en
el servidor.

El sistema incluye un panel privado para el dueño con inicio de sesión,
indicadores de pedidos recibidos en el día y una lista de pedidos recientes,
incluidos los que tienen una fecha de entrega futura. Las consultas y
actualizaciones privadas requieren una sesión autenticada. El catálogo muestra
estados de carga, error con opción de reintento y ausencia de productos.

La aplicación se ejecuta actualmente en XAMPP. Se verificó el registro de un
pedido desde el formulario hasta la base de datos y su aparición en el panel.
El despliegue público, el dominio y los respaldos automáticos aún requieren
configuración.

*(157 palabras aprox.)*

## Introducción

El presente documento describe el desarrollo del sitio web y sistema de pedidos
de Pollos Liam, elaborado como proyecto integrador del módulo Proyecto de
Software del Programa Académico Desconcentrado "Técnico Superior en Informática"
de la UMSA, Sede Colquencha.

El proyecto parte de la interfaz web del negocio y la conecta con una base de
datos MySQL mediante PHP. Los clientes pueden consultar el catálogo dinámico y
enviar pedidos; la aplicación comprueba los datos recibidos en el servidor antes
de guardarlos. El dueño puede iniciar sesión para consultar el resumen del día
y revisar los pedidos recientes. La fecha de recepción y la fecha programada de
entrega se consideran de forma diferenciada para que un pedido futuro también
sea visible en la lista.

La aplicación se ha probado en el entorno local XAMPP. El documento presenta el
problema, los objetivos y el alcance; describe la recopilación de información,
los requerimientos, la implementación y las verificaciones; y expone el plan de
despliegue, los costos estimados, las conclusiones y las recomendaciones.

---
## Conclusiones


1. **El catálogo está conectado a MySQL mediante PHP.** El frontend obtiene
   los productos desde el endpoint y distingue los estados de carga, error con
   reintento y catálogo vacío.

2. **Los pedidos se guardan con validación en el servidor.** Se comprobó el
   recorrido desde el formulario hasta MySQL y que un pedido programado para
   una fecha futura aparece en la lista de pedidos recientes del panel.

3. **El panel del dueño está protegido por sesiones.** Presenta un resumen de
   pedidos recibidos hoy y permite revisar los pedidos recientes; el acceso a
   los endpoints privados sin sesión se rechaza.

4. **La verificación realizada confirma el funcionamiento local en XAMPP,**
   pero no equivale a un despliegue público. El hosting, el dominio, HTTPS y
   los respaldos automáticos todavía deben configurarse y probarse.

## Recomendaciones


1. **Capacitar al dueño y al personal** en la recepción y consulta de pedidos,
   y usar temporalmente el sistema junto con el registro actual para facilitar
   la transición y detectar diferencias.

2. **Antes de publicar el sitio, configurar un entorno de producción seguro:**
   hosting compatible con PHP y MySQL, credenciales de base de datos con
   permisos limitados, HTTPS y una cuenta del dueño con contraseña segura.

3. **Preparar y probar respaldos periódicos** de `pollos_liam` y su restauración.
   El script `respaldo.sh` debe ajustarse al nombre correcto de la base y
   ejecutarse en un entorno con Bash y `mysqldump`, o reemplazarse por una tarea
   equivalente en Windows.

4. **Mantener el alcance enfocado en las necesidades del negocio.** Evaluar
   funciones adicionales, como facturación, solo si Pollos Liam las requiere
   y se planifican como una etapa posterior.

---

