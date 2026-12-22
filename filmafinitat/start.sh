#!/usr/bin/env bash
# Arranca l'API i el web. Ctrl+C atura els dos.
set -euo pipefail
cd "$(dirname "$0")"

[ -d web/node_modules ] || (cd web && npm install)
[ -d web/public/cartells ] || node api/baixa-cartells.js

trap 'trap - EXIT INT TERM; kill $(jobs -p) 2>/dev/null; wait' EXIT INT TERM

(cd api && exec node --watch server.js) &
(cd web && exec ./node_modules/.bin/ng serve) &

# Si un dels dos cau, s'atura tot.
wait -n
