#!/bin/bash

# Simple start script for DQ Project

echo "🚀 Starting DQ Project..."

# Stop any existing containers
docker-compose down

# Start PostgreSQL first
echo "📦 Starting PostgreSQL..."
docker-compose up -d postgres

# Initialize database
echo "🔧 Initializing database..."
bash init-database.sh

# Start all services
echo "🚀 Starting all services..."
docker-compose up -d

echo "✅ Services started!"
echo ""
echo "🌐 Access your applications:"
echo "   - Frontend: http://localhost:5173"
echo "   - Backend: http://localhost:8000"
echo "   - Database: localhost:5432 (user: postgres, password: postgres, db: dqdb)"
echo ""
echo "📋 Useful commands:"
echo "   - View logs: docker-compose logs -f [service-name]"
echo "   - Stop: docker-compose down"
echo "   - Restart: docker-compose restart [service-name]"