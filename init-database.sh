#!/bin/bash

# Database initialization script
# Ensures the dqdb database exists before starting services

set -e

echo "🔍 Checking and initializing database..."

# Wait for PostgreSQL to be ready
echo "⏳ Waiting for PostgreSQL to be ready..."
max_attempts=30
attempt=0

while [ $attempt -lt $max_attempts ]; do
    if docker-compose exec -T postgres pg_isready -U postgres >/dev/null 2>&1; then
        echo "✅ PostgreSQL is ready!"
        break
    fi
    
    attempt=$((attempt + 1))
    echo "  Attempt $attempt/$max_attempts - PostgreSQL not ready, waiting..."
    sleep 2
done

if [ $attempt -eq $max_attempts ]; then
    echo "❌ PostgreSQL failed to start after $max_attempts attempts"
    exit 1
fi

# Check if database exists and create if needed
echo "🔍 Checking if database 'dqdb' exists..."

DB_EXISTS=$(docker-compose exec -T postgres psql -U postgres -lqt | cut -d \| -f 1 | grep -w dqdb | wc -l)

if [ "$DB_EXISTS" -eq "0" ]; then
    echo "📦 Database 'dqdb' does not exist. Creating..."
    
    # Create the database
    docker-compose exec -T postgres psql -U postgres -c "CREATE DATABASE dqdb;" >/dev/null 2>&1
    
    if [ $? -eq 0 ]; then
        echo "✅ Database 'dqdb' created successfully!"
    else
        echo "❌ Failed to create database 'dqdb'"
        exit 1
    fi
else
    echo "✅ Database 'dqdb' already exists!"
fi

# Verify database is accessible
echo "🔍 Verifying database access..."
docker-compose exec -T postgres psql -U postgres -d dqdb -c "SELECT 1;" >/dev/null 2>&1

if [ $? -eq 0 ]; then
    echo "✅ Database 'dqdb' is accessible!"
else
    echo "❌ Database 'dqdb' is not accessible"
    exit 1
fi

echo "🎉 Database initialization completed successfully!"