# Plan de puesta en producción

## Sitio web y sistema de pedidos - Pollos Liam

Basado en Orosz, *The Software Engineer's Guidebook*, cap. 17 (*Shipping to
Production*).

---

## 1. Estado actual: desarrollo en XAMPP

El proyecto está preparado para ejecutarse localmente en Windows con Apache,
PHP y MySQL de XAMPP. La URL local es:

`http://localhost/pollos%20liam%20c/`

El catálogo y los pedidos usan endpoints PHP conectados a MySQL. El panel del
dueño requiere una sesión iniciada; no se debe publicar como si ya estuviera
alojado en Internet. Para que clientes externos puedan usarlo hace falta
contratar y configurar un servidor accesible públicamente.

| En el entorno actual | Para publicar el sitio |
|---|---|
| Apache y MySQL se ejecutan en la computadora local | Hosting o servidor con Apache (o compatible), PHP y MySQL |
| Se accede mediante `localhost` | Dominio o dirección pública y DNS |
| Las credenciales locales son de desarrollo | Usuario MySQL dedicado, con permisos mínimos y contraseña segura |
| El panel se usa con sesión PHP | HTTPS obligatorio para proteger credenciales y cookies de sesión |

## 2. Pasos para preparar una instalación nueva

1. Instala XAMPP con PHP 8.2 o compatible, MySQL/MariaDB y la extensión PDO
   para MySQL. Inicia Apache y MySQL.
2. Coloca el proyecto en `C:\xampp\htdocs\pollos liam c`.
3. En phpMyAdmin (`http://localhost/phpmyadmin/`), importa `esquema.sql` para
   crear la base `pollos_liam`, sus tablas y los datos iniciales de ejemplo.
   No vuelvas a ejecutar las inserciones de muestra en una base que ya tiene
   productos o pedidos reales.
4. Comprueba la conexión. Por defecto, `conexion.php` usa
   `127.0.0.1:3306`, la base `pollos_liam` y el usuario local `root` sin
   contraseña. Se puede configurar mediante `DB_HOST`, `DB_PORT`, `DB_NAME`,
   `DB_USER` y `DB_PASS` en el entorno de Apache.
5. Crea la cuenta del dueño generando un hash con PHP; no guardes ni insertes
   la contraseña en texto plano:

   ```powershell
   Read-Host "Contraseña del dueño" | & 'C:\xampp\php\php.exe' -r '$clave = trim(fgets(STDIN)); echo password_hash($clave, PASSWORD_DEFAULT), PHP_EOL;'
   ```

   Inserta el hash resultante en phpMyAdmin:

   ```sql
   INSERT INTO usuarios (nombre, usuario, password_hash)
   VALUES ('Dueño Pollos Liam', 'dueno', 'PEGA_EL_HASH_GENERADO');
   ```

6. Abre `http://localhost/pollos%20liam%20c/`. El catálogo consulta
   `productos.php`; el formulario guarda pedidos mediante `pedidos.php`; el
   panel está en `http://localhost/pollos%20liam%20c/panel.html`.

## 3. Verificaciones antes de publicar

- Confirmar que el catálogo carga desde MySQL y conserva precios numéricos.
- Enviar un pedido de prueba y verificar que se guarda en `pedidos` y aparece
  en **Pedidos recientes** del panel, incluso si su entrega es futura.
- Confirmar que el resumen cuenta pedidos recibidos hoy según su fecha de
  creación, no según la fecha futura de entrega.
- Probar login, cierre de sesión y acceso sin sesión a los endpoints privados;
  estos deben rechazar la solicitud con HTTP 401.
- Revisar los estados de carga, error/reintento y catálogo vacío.
- Eliminar los datos de prueba sin borrar pedidos reales.

## 4. Configuración de producción

Antes de subir el proyecto:

- Crear una base `pollos_liam` y un usuario MySQL propio con permisos solo
  sobre esa base. No usar `root` ni dejar la contraseña vacía.
- Configurar las variables `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y
  `DB_PASS` para el proceso de PHP del servidor.
- Crear la cuenta del dueño con `password_hash()` y comprobar el acceso con
  `password_verify()` a través del login. No subir contraseñas ni hashes de
  cuentas personales al repositorio.
- Habilitar HTTPS y configurar las cookies de sesión para el dominio seguro.
- No habilitar errores detallados de PHP al público; conservarlos en los logs
  del servidor.
- Importar datos reales con cuidado: `esquema.sql` incluye datos iniciales de
  ejemplo que no deben duplicarse sobre una base existente.

## 5. Respaldos y recuperación

El archivo `respaldo.sh` es un script Bash y requiere un entorno con Bash y
`mysqldump`; no se ejecuta directamente desde una instalación estándar de
PowerShell/XAMPP. Además, su variable `BASE` todavía apunta a `pollos local`,
pero la base configurada por el proyecto se llama `pollos_liam`. Hay que
corregir esa configuración y proporcionar credenciales de respaldo seguras
antes de programarlo. En Windows puede usarse Git Bash/WSL o configurarse una
tarea equivalente con `mysqldump`.

Antes de publicar, probar que el respaldo se genere, no quede vacío y pueda
restaurarse. Mantener copias fuera del servidor y no guardar contraseñas
directamente en el script.

## 6. Operación y rollback

Después del despliegue, revisar periódicamente la disponibilidad, los logs de
PHP/Apache y el resultado de los respaldos. Antes de cada actualización,
guardar una copia de la base y conservar una versión anterior del código.
Probar primero en un entorno de prueba y tener claro cómo restaurar ambas
cosas si el cambio falla.

La aplicación está verificada en XAMPP local; el alojamiento público, el
dominio y el proceso automático de respaldo aún deben configurarse y probarse
por separado.
