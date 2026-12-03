# Marco teórico

## Sistema de gestión de pedidos para Pollos Liam

---

## Introducción

El registro de pedidos por encargo es un problema que afecta a negocios
pequeños de venta de comida. Pollos Liam actualmente utiliza un cuaderno
físico y notas temporales para registrar los pedidos, consultar los pedidos que
deben prepararse y comunicar al personal el menú disponible. Este apartado
compara alternativas conocidas y fundamenta por qué una aplicación web propia
es adecuada para las condiciones del negocio.

La comparación se centra en las necesidades observadas en el local: bajo costo,
uso desde el celular en el mostrador, consulta por fecha y hora, registro rápido
en momentos de atención simultánea y conservación centralizada de los datos.
Estas condiciones permiten justificar las decisiones de alcance, tecnología y
metodología del proyecto.

---

## Estado del arte

### Alternativas existentes

| Solución | Costo | Uso sin conexión permanente | Uso desde celular | Consulta por fecha y hora |
|---|---|---:|---|---|
| **Cuaderno de papel** *(actual)* | Bs 0 | sí | no aplica | no |
| **Planilla de cálculo compartida** | generalmente Bs 0 | no | posible, pero difícil de consultar con prisa | sí, mediante filtros |
| **Software comercial genérico** | suscripción periódica | depende del proveedor | sí | sí, junto con funciones adicionales |
| **Sistema a medida para negocios de comida** | inversión inicial mayor | depende del desarrollo | sí | sí |
| **Solución propuesta para Pollos Liam** | Bs 600/año, estimado | no; requiere conexión a internet | sí | sí |

### Análisis

**El cuaderno de papel** es gratuito y funciona sin servicios externos. Sin
embargo, no permite consultar de forma inmediata los pedidos pendientes por
fecha ni conservar una copia independiente. Además, la observación registró
que una llamada puede anotarse primero en papel suelto y pasarse al cuaderno
después, con riesgo de pérdida o demora. Por esto se conserva únicamente como
respaldo temporal durante la puesta en uso del sistema.

**La planilla compartida** permite organizar productos y pedidos y ofrece
filtros por fecha. No obstante, el acceso desde un celular mientras se atiende
al mostrador puede ser menos rápido que un formulario diseñado para la operación
diaria. También necesita conexión y permisos de edición compartida, lo que
aumenta el riesgo de modificaciones accidentales.

**El software comercial genérico** resuelve la gestión de pedidos y puede
utilizarse desde el navegador móvil. Su desventaja es que normalmente integra
inventario, facturación, proveedores y otras funciones que Pollos Liam no
solicitó. La suscripción y la curva de aprendizaje no se justifican para un
negocio pequeño que necesita principalmente registrar, consultar y marcar pedidos.

**Un sistema a medida** se ajustaría mejor al catálogo de platos, a la dirección
de entrega y al proceso observado en el local. Sin embargo, su costo inicial
puede superar el presupuesto disponible. Por ello se propone una solución
limitada a las necesidades documentadas, utilizando tecnologías conocidas por el
desarrollador: PHP 8 y MySQL.

### Conclusión del estado del arte

Ninguna alternativa combina todas las condiciones prioritarias de Pollos Liam:
costo compatible con un negocio familiar, uso desde el celular, consulta rápida
por fecha y hora, registro con pocos campos y administración limitada del
catálogo de platos. La aplicación web propuesta utiliza el frontend construido
previamente, añade una base de datos real y conserva la entrega y los datos del
cliente dentro del alcance definido.

La solución mantiene una desventaja frente al cuaderno: depende de conexión a
internet y de que el personal registre el pedido directamente en el sistema.
Esta limitación se mitiga manteniendo el cuaderno como respaldo de contingencia,
permitiendo el acceso desde el celular del mostrador y evitando el traspaso
tardío de notas sueltas.

---

## Metodología de desarrollo

Se adopta un **enfoque incremental** con entregas verificables al final de cada
semana. Esta metodología corresponde a un proyecto de cuatro semanas realizado
por una sola persona y permite construir primero el registro y la consulta,
luego el catálogo y finalmente las pruebas y el respaldo.

No se aplica Scrum en su forma completa, porque exige roles como Product Owner
y Scrum Master, además de ceremonias que no existen en el tamaño real del
proyecto. Sí se utilizan prácticas compatibles con el enfoque incremental:
desarrollar resultados pequeños que puedan ejecutarse y revisar el trabajo al
cierre de cada incremento.

El desarrollo se organizará de la siguiente manera:

| Etapa | Actividades | Resultado esperado |
|---|---|---|
| **Análisis** | Recopilación de información, identificación del problema y definición de requerimientos | Requerimientos del sistema |
| **Diseño** | Diseño de la base de datos y organización de las interfaces | Estructura del sistema |
| **Construcción** | Desarrollo de las funciones de registro, consulta y administración de pedidos | Sistema web conectado a MySQL |
| **Verificación** | Ejecución de casos de prueba y corrección de errores | Sistema probado y funcional |
| **Cierre** | Respaldo de información y preparación para su publicación | Documentación y sistema final |

Esta metodología permite comprobar las funcionalidades principales, como el
registro de pedidos, la consulta del catálogo actualizado y el almacenamiento
de la dirección o referencia de ubicación del cliente.

| Herramienta | Uso | Por qué |
|---|---|---|
| **Visual Studio Code** | Edición del código fuente | Permite trabajar con los archivos del proyecto |
| **Git y GitHub** | Control de versiones | Facilitan conservar los cambios realizados durante el desarrollo |
| **XAMPP** | Entorno de desarrollo local | Permite ejecutar PHP y MySQL durante las pruebas |
| **HTML, CSS y JavaScript** | Desarrollo de la interfaz | Permiten construir las páginas y las funciones que utiliza el personal del negocio |
| **PHP 8** | Procesamiento del lado del servidor | Permite gestionar las operaciones y comunicarse con la base de datos |
| **MySQL** | Almacenamiento de información | Permite guardar pedidos y productos del catálogo |
| **Matriz de casos de prueba** | Verificación del sistema | Permite comprobar que las funciones cumplan los requerimientos |

### Métodos y técnicas

| Método o técnica | Aplicación en el proyecto |
|---|---|
| Entrevista semiestructurada | Obtener el proceso actual, las excepciones y las necesidades de la propietaria |
| Observación directa | Comparar el procedimiento declarado con el registro real durante dos horas en el mostrador |
| Revisión documental | Analizar el cuaderno y las hojas utilizadas para identificar datos faltantes y dificultades de consulta |
| Diseño basado en requerimientos | Derivar RF y RNF verificables a partir de la propuesta y del instrumento |
| Pruebas de casos | Comprobar el registro, la consulta, el catálogo y los datos incompletos |
### Fuentes no bibliográficas

La información sobre el funcionamiento actual de Pollos Liam y las
dificultades relacionadas con los pedidos, la ubicación de entrega y el
catálogo proviene de:

- Entrevista con la propietaria realizada el 18 de noviembre de 2026 en el local.
- Observación directa del proceso de atención y registro de pedidos.
- Revisión del cuaderno de pedidos y de hojas utilizadas para anotaciones temporales.

Estas fuentes se utilizan para describir el funcionamiento del negocio y
fundamentar las necesidades del sistema. Según las normas APA, las
comunicaciones personales se citan dentro del texto y no se incluyen en las
referencias bibliográficas.
### Herramientas de software

| Herramienta | Uso | Por qué se selecciona |
|---|---|---|
| HTML, CSS y JavaScript | Frontend existente y actualizado | Permite reutilizar la interfaz publicada previamente y funciona en navegadores móviles |
| PHP 8 | Procesamiento de solicitudes y acceso a datos | Puede ejecutarse en un hosting compartido compatible con el presupuesto |
| MySQL | Almacenamiento relacional de pedidos y catálogo | Permite conservar pedidos, clientes, productos y estados con relaciones claras |
| XAMPP | Desarrollo y prueba local | Reproduce PHP y MySQL sin depender de internet durante el desarrollo |
| Git y GitHub | Control de versiones | Conserva el historial y permite publicar y recuperar los cambios del proyecto |
| Matriz de casos de prueba | Verificación | Permite relacionar cada resultado probado con un requerimiento funcional o no funcional |

La elección técnica responde a una restricción verificable: el sistema debe
funcionar desde el navegador de un celular o computadora sin instalar software
adicional en cada equipo. PHP y MySQL son compatibles con el frontend existente
y con servidores de bajo costo. XAMPP permite desarrollar y comprobar el sistema
de forma local antes de publicarlo.

## Nota sobre integridad académica


La descripción del funcionamiento de Pollos Liam, la identificación del
problema y las decisiones de diseño se fundamentan en la información recopilada
mediante entrevista, observación directa y revisión documental. El autor debe
comprender y revisar el contenido para poder explicar las decisiones tomadas
durante el desarrollo.