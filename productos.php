<?php

require 'conexion.php';

header('Content-Type: application/json; charset=utf-8');

/* ── El parámetro opcional ────────────────────────────────────────────────── */
$categoria = $_GET['categoria'] ?? null;

$sql = "
    SELECT
      p.id,
      p.nombre,
      c.nombre AS categoria,
      p.precio,
      p.unidad,
      p.stock,
      (p.disponible AND p.stock > 0) AS disponible,
      p.descripcion,
      p.imagen,
      v.nombre AS proveedor
    FROM productos p
    JOIN categorias  c ON c.id = p.categoria_id
    LEFT JOIN proveedores v ON v.id = p.proveedor_id
";

if ($categoria !== null && $categoria !== '') {
    $sql .= " WHERE p.categoria_id = :categoria";
}

$sql .= " ORDER BY p.id";

$consulta = $pdo->prepare($sql);

if ($categoria !== null) {
    $consulta->bindValue(':categoria', $categoria, PDO::PARAM_INT);
}

$consulta->execute();
$filas = $consulta->fetchAll();

/* ── Arreglar los tipos ──────────────────────────────────────────────────── */
foreach ($filas as &$fila) {
    $fila['precio']     = (float) $fila['precio'];
    $fila['stock']      = (int)   $fila['stock'];
    $fila['disponible'] = (bool)  $fila['disponible'];
}
unset($fila);

echo json_encode($filas, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
