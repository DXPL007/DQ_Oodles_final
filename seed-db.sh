#!/bin/bash

# Manual database seeding script

echo "🌱 Seeding database manually..."

# Run seeders inside the container using the run-seeders.sh script
docker-compose exec -T dq-apis sh -c "
    echo '🌱 Running run-seeders.sh script...'
    sh scripts/run-seeders.sh
"

echo "✅ Database seeding completed!"