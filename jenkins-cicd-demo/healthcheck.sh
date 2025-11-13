#!/usr/bin/env bash
set -euo pipefail
URL=${1:-http://localhost:3000/health}
echo "Checking health at $URL"
HTTP=$(curl -s -o /dev/null -w "%{http_code}" "$URL" || true)
if [ "$HTTP" = "200" ]; then
  echo "HEALTH OK"
  exit 0
else
  echo "HEALTH FAIL (http_code=$HTTP)"
  exit 2
fi
