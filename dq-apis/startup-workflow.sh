#!/bin/bash

set -e

echo "🚀 Starting DQ APIs with seeder workflow..."

# Function to wait for database
wait_for_db() {
    echo "⏳ Waiting for database connection..."
    until node -e "
        const { Sequelize } = require('sequelize');
        const sequelize = new Sequelize(process.env.DB_URL);
        sequelize.authenticate()
            .then(() => { console.log('✅ Database connected'); process.exit(0); })
            .catch(() => { console.log('❌ Database not ready, retrying...'); process.exit(1); });
    " 2>/dev/null; do
        sleep 2
    done
}

# Wait for database to be ready
wait_for_db

echo "🎯 Step 1: Starting npm run dev for initial setup..."
# Start dev server in background
npm run dev &
DEV_PID=$!

# Wait for the server to initialize
echo "⏳ Waiting for server to initialize..."
sleep 15

echo "🛑 Step 2: Stopping dev server..."
kill $DEV_PID 2>/dev/null || true
sleep 3

echo "🌱 Step 3: Running seeders..."
echo "🌱 Running run-seeders.sh script..."
bash scripts/run-seeders.sh

echo "✅ Seeders completed!"

echo "🛑 Step 4: Brief pause before final startup..."
sleep 2

echo "🚀 Step 5: Starting npm run dev for normal operation..."
# Start the final dev server (this will run indefinitely)
exec npm run dev