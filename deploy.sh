#!/usr/bin/env bash
set -euo pipefail

# Actualiza el parámetro de versión (?v=...) en index.html para evitar caché
VER=$(date +%s)
sed -i -E "s/\?v=[a-zA-Z0-9_]+/?v=${VER}/g" index.html

git add -A
git commit -m "${1:-Actualizar portafolio}" || true
git push origin main
echo "Desplegado correctamente (versión ${VER})."
