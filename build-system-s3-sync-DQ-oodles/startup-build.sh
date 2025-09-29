#!/bin/sh

# Build System Startup Script - Automatic Build + Sync

set -e

echo "🚀 Starting Build System with automatic build and sync..."

# Function to wait for API to be ready
wait_for_api() {
    echo "⏳ Waiting for DQ APIs to be ready..."
    until curl -f http://dq-apis:8000/api/health > /dev/null 2>&1; do
        echo "⏳ API not ready, waiting..."
        sleep 5
    done
    echo "✅ DQ APIs is ready!"
}

# Wait for API to be available
wait_for_api

echo "🔨 Step 1: Running npm run build..."
npm run build

echo "🔄 Step 2: Running npm run sync-new..."
npm run sync-new

echo "✅ Build and sync completed successfully!"

echo "🌐 Dist server should now have updated files at http://localhost:8001"

echo "🔄 Keeping container running..."
# Keep container running by starting the dev server
npm run dev