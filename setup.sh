#!/bin/bash
set -e

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

echo "Installing frontend dependencies..."
npm install

echo ""
echo "Setup complete."
echo ""
echo "Next steps:"
echo "1. Create the MySQL database and import database/hospital_management.sql"
echo "2. Start the PHP backend:"
echo "   php -S 127.0.0.1:8000 -t $PROJECT_DIR"
echo "3. Start the frontend:"
echo "   cd $PROJECT_DIR && npm run dev"
echo "4. Open http://localhost:5173"
echo ""
echo "Default login:"
echo "Username: admin"
echo "Password: admin123"
