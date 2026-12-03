#!/usr/bin/env bash

set -euo pipefail

# ── Configuración ──────────────────────────────────────────────────────────
BASE="pollos local"
CARPETA="respaldos"
DIAS_A_CONSERVAR=30

FECHA=$(date +%Y-%m-%d-%H%M)
ARCHIVO="$CARPETA/${BASE}_${FECHA}.sql"

# ── Crear el respaldo ──────────────────────────────────────────────────────
mkdir -p "$CARPETA"

echo "Respaldando '$BASE' en $ARCHIVO ..."

mysqldump --single-transaction "$BASE" > "$ARCHIVO.parcial" && mv "$ARCHIVO.parcial" "$ARCHIVO"

# ── Verificar que el respaldo sirve ────────────────────────────────────────
if [[ ! -s "$ARCHIVO" ]]; then
  echo "ERROR: el respaldo salió vacío. Algo falló." >&2
  exit 1
fi

TAMANO=$(du -h "$ARCHIVO" | cut -f1)
echo "Respaldo creado: $TAMANO"

# ── Limpiar respaldos viejos ───────────────────────────────────────────────
echo "Borrando respaldos de más de $DIAS_A_CONSERVAR días ..."
find "$CARPETA" -name "${BASE}_*.sql" -type f -mtime +$DIAS_A_CONSERVAR -delete

echo "Listo."
