#!/bin/bash
set -e

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

echo "Starting Hospital Management System..."
echo ""
echo "Frontend will run at http://localhost:5173"
echo ""

PHP_PID=""
if command -v php >/dev/null 2>&1; then
  echo "Backend API will run at http://127.0.0.1:8000"
  php -S 127.0.0.1:8000 -t "$PROJECT_DIR" > /tmp/hms-php.log 2>&1 &
  PHP_PID=$!
else
  echo "PHP was not found, so the app is running in demo mode with local browser data."
fi

npm run dev -- --host 0.0.0.0 > /tmp/hms-vite.log 2>&1 &
VITE_PID=$!

echo "Vite server PID: $VITE_PID"
echo ""
echo "Press Ctrl+C to stop the server."

trap 'if [ -n "$PHP_PID" ]; then kill $PHP_PID 2>/dev/null; fi; kill $VITE_PID 2>/dev/null; exit 0' INT TERM
wait $VITE_PID
