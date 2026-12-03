# Gestión de pedidos - Pollos liam

**Registra y consulta pedidos por encargo en menos de un minuto, para no
perder ventas mientras se atiende a otro cliente.**

---

## El problema

El personal de pollos liam toma los pedidos por encargo en un cuaderno. Cuando hay varios clientes, anotar
un pedido tarda y a veces se pierde: un teléfono que no se apuntó, una fecha
que no se lee, una direccion. Al día siguiente, saber qué preparar o la cantidad extra que se debe preparar obliga a revisar el cuaderno hoja por hoja.

## Qué hace el sistema

- Registra un pedido en cuatro campos, eligiendo del catálogo de productos
- Muestra de un vistazo los pedidos comprometidos para hoy
- Marca los pedidos como entregados, para que no se acumulen
- Funciona desde el celular, con las manos ocupadas del mostrador

## Cómo se usa

1. Abre el sistema en el navegador del celular o la computadora.
2. Para registrar: completa los cuatro campos y confirma.
3. Para ver el día: entra a "Pedidos de hoy".
4. Para cerrar un pedido: toca "Entregado".

## Para instalarlo (parte técnica)

Requiere PHP 8 y MySQL (incluidos en XAMPP).

1. Copia el proyecto en la carpeta `htdocs` de XAMPP.
2. Crea la base de datos y corre `esquema.sql`.
3. Copia `conexion.ejemplo.php` a `conexion.php` y completa tus datos.
4. Abre `http://localhost/panaderia/`.

## Estado del proyecto

Proyecto formativo, funcional en entorno local. No incluye facturación ni
inventario (ver los límites en la propuesta). El acceso con usuario y contraseña
(RNF-06) queda pendiente.
