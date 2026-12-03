-- Base de datos: Sistema de gestion de pedidos - Pollos Liam
-- MySQL 8.0 o compatible

CREATE DATABASE IF NOT EXISTS pollos_liam
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE pollos_liam;

-- Operadores autorizados (RF-13 y RNF-06).
-- La contraseña real debe guardarse como hash generado por password_hash().
CREATE TABLE operadores (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(100) NOT NULL,
  usuario       VARCHAR(50) NOT NULL,
  password_hash VARCHAR(255) NOT NULL, 
  activo        BOOLEAN NOT NULL DEFAULT TRUE,
  creado        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_operadores_usuario (usuario),
  CONSTRAINT chk_operadores_nombre CHECK (CHAR_LENGTH(TRIM(nombre)) >= 1),
  CONSTRAINT chk_operadores_usuario CHECK (CHAR_LENGTH(TRIM(usuario)) >= 1)
) ENGINE=InnoDB;

-- Cuentas del panel privado del dueño.
CREATE TABLE usuarios (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(100) NOT NULL,
  usuario       VARCHAR(50) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  activo        BOOLEAN NOT NULL DEFAULT TRUE,
  creado        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_usuarios_usuario (usuario),
  CONSTRAINT chk_usuarios_nombre CHECK (CHAR_LENGTH(TRIM(nombre)) >= 1),
  CONSTRAINT chk_usuarios_usuario CHECK (CHAR_LENGTH(TRIM(usuario)) >= 1)
) ENGINE=InnoDB;

-- Categorias del catálogo: Combos, Platos, Porciones y Bebidas.
CREATE TABLE categorias (
  id     INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(50) NOT NULL,

  PRIMARY KEY (id),
  UNIQUE KEY uq_categorias_nombre (nombre),
  CONSTRAINT chk_categorias_nombre CHECK (CHAR_LENGTH(TRIM(nombre)) >= 1)
) ENGINE=InnoDB;

-- Proveedores informativos del catálogo.
CREATE TABLE proveedores (
  id       INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre   VARCHAR(100) NOT NULL,
  telefono VARCHAR(20) NULL,

  PRIMARY KEY (id),
  UNIQUE KEY uq_proveedores_nombre (nombre),
  CONSTRAINT chk_proveedores_nombre CHECK (CHAR_LENGTH(TRIM(nombre)) >= 1)
) ENGINE=InnoDB;

-- Productos/platos del catálogo (RF-09, RF-10 y RF-11).
CREATE TABLE productos (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre       VARCHAR(100) NOT NULL,
  categoria_id INT UNSIGNED NOT NULL,
  proveedor_id INT UNSIGNED NULL,
  precio       DECIMAL(10,2) NOT NULL,
  unidad       VARCHAR(20) NOT NULL,
  stock        INT UNSIGNED NOT NULL DEFAULT 0,
  disponible   BOOLEAN NOT NULL DEFAULT TRUE,
  descripcion  VARCHAR(255) NULL,
  imagen       VARCHAR(255) NULL,
  creado       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
               ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uq_productos_nombre (nombre),
  CONSTRAINT chk_productos_nombre CHECK (CHAR_LENGTH(TRIM(nombre)) >= 1),
  CONSTRAINT chk_productos_precio CHECK (precio >= 0),
  CONSTRAINT chk_productos_unidad CHECK (CHAR_LENGTH(TRIM(unidad)) >= 1),
  CONSTRAINT fk_productos_categoria
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT fk_productos_proveedor
    FOREIGN KEY (proveedor_id) REFERENCES proveedores(id)
    ON UPDATE CASCADE
    ON DELETE SET NULL,
  INDEX idx_productos_categoria (categoria_id),
  INDEX idx_productos_disponible (disponible)
) ENGINE=InnoDB;

-- Pedidos por encargo (RF-01 a RF-08).
CREATE TABLE pedidos (
  id                 INT UNSIGNED NOT NULL AUTO_INCREMENT,
  cliente_nombre     VARCHAR(100) NOT NULL,
  cliente_telefono   VARCHAR(20) NULL,
  producto_id        INT UNSIGNED NOT NULL,
  cantidad           INT UNSIGNED NOT NULL,
  ubicacion          VARCHAR(255) NOT NULL,
  fecha_hora_entrega DATETIME NOT NULL,
  entregado          BOOLEAN NOT NULL DEFAULT FALSE,
  operador_id        INT UNSIGNED NULL,
  creado             TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  actualizado        TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                     ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  CONSTRAINT chk_pedidos_cliente
    CHECK (CHAR_LENGTH(TRIM(cliente_nombre)) >= 1),
  CONSTRAINT chk_pedidos_cantidad CHECK (cantidad >= 1),
  CONSTRAINT chk_pedidos_ubicacion
    CHECK (CHAR_LENGTH(TRIM(ubicacion)) >= 1),
  CONSTRAINT fk_pedidos_producto
    FOREIGN KEY (producto_id) REFERENCES productos(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT fk_pedidos_operador
    FOREIGN KEY (operador_id) REFERENCES operadores(id)
    ON UPDATE CASCADE
    ON DELETE SET NULL,
  INDEX idx_pedidos_entrega (entregado, fecha_hora_entrega),
  INDEX idx_pedidos_cliente (cliente_nombre),
  INDEX idx_pedidos_fecha (fecha_hora_entrega)
) ENGINE=InnoDB;

-- Datos iniciales alineados con datos.json.
INSERT INTO categorias (nombre) VALUES
  ('Combos'),
  ('Platos'),
  ('Porciones'),
  ('Bebidas');

INSERT INTO proveedores (nombre, telefono) VALUES
  ('Proveedor local', NULL);

INSERT INTO productos
  (nombre, categoria_id, proveedor_id, precio, unidad, stock, disponible, descripcion, imagen)
VALUES
  ('Pollo a la broaster', 1, 1, 17.00, 'combo',     40, TRUE,  'Cuarto de pollo a elección, con 2 guarniciones.', 'imagenes/pollo-broaster.jpg'),
  ('Pollo spiedo',        1, 1, 17.00, 'combo',     25, TRUE,  'Pollo entero o por presa.', 'imagenes/pollo-spiedo.jpg'),
  ('Milanesa de pollo',   2, 1, 15.00, 'plato',     8, TRUE,  'Plato de milanesa.', 'imagenes/milanesa-pollo.jpg'),
  ('Alitas de pollo',     3, 1, 10.00, 'porción',   0, FALSE, NULL, 'imagenes/alitas-pollo.jpg'),
  ('Nuggets de pollo',    3, 1, 10.00, 'porción',  30, TRUE,  NULL, 'imagenes/nuggets-pollo.jpg'),
  ('Papas fritas extra',  3, 1, 10.00, 'porción',   2, TRUE,  NULL, 'imagenes/papas-fritas.jpg'),
  ('Arroz chaufa',        3, 1, 12.00, 'porción',  50, TRUE,  NULL, 'imagenes/arroz-chaufa.jpg'),
  ('Fideo tallarín',      3, 1, 12.00, 'porción',   0, FALSE, NULL, 'imagenes/fideo-tallarin.jpg'),
  ('Coca-Cola 2 L',       4, 1, 15.00, 'botella',  50, TRUE,  NULL, 'imagenes/coca-cola.jpg'),
  ('Cocaquina 2 L',       4, 1, 11.00, 'botella',   0, FALSE, NULL, 'imagenes/cocaquina.jpg');

-- Ejemplos pendientes; las fechas usan el día actual al ejecutar el script.
INSERT INTO pedidos
  (cliente_nombre, cliente_telefono, producto_id, cantidad, ubicacion,
   fecha_hora_entrega, entregado)
VALUES
  ('María López', '63050938', 1, 2, 'Av. La Paz, frente a la plaza',
   CONCAT(CURDATE(), ' 12:30:00'), FALSE),
  ('Juan Pérez', NULL, 2, 1, 'Referencia: mercado central',
   CONCAT(CURDATE(), ' 13:00:00'), FALSE),
  ('Ana García', '70000000', 3, 3, 'Calle principal, casa amarilla',
   CONCAT(CURDATE() + INTERVAL 1 DAY, ' 18:00:00'), FALSE);

-- Consulta principal de pedidos pendientes, desde la entrega más próxima.
CREATE OR REPLACE VIEW vista_pedidos_pendientes AS
SELECT
  pe.id,
  pe.cliente_nombre,
  pe.cliente_telefono,
  pr.nombre AS producto,
  pe.cantidad,
  pr.precio,
  (pe.cantidad * pr.precio) AS total,
  pe.ubicacion,
  pe.fecha_hora_entrega,
  pe.entregado,
  pe.creado
FROM pedidos pe
JOIN productos pr ON pr.id = pe.producto_id
WHERE pe.entregado = FALSE
ORDER BY pe.fecha_hora_entrega ASC;

-- Consulta principal del catálogo.
CREATE OR REPLACE VIEW vista_catalogo AS
SELECT
  pr.id,
  pr.nombre,
  ca.nombre AS categoria,
  pr.precio,
  pr.unidad,
  pr.stock,
  pr.disponible,
  pr.descripcion,
  pr.imagen,
  pv.nombre AS proveedor
FROM productos pr
JOIN categorias ca ON ca.id = pr.categoria_id
LEFT JOIN proveedores pv ON pv.id = pr.proveedor_id;