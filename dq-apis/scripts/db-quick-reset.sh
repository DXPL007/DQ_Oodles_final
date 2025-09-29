#!/bin/bash

# Quick Database Reset - Drop Schema and Recreate
# Super fast method for development

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_info() { echo -e "${BLUE}ℹ️  $1${NC}"; }
print_success() { echo -e "${GREEN}✅ $1${NC}"; }
print_warning() { echo -e "${YELLOW}⚠️  $1${NC}"; }
print_error() { echo -e "${RED}❌ $1${NC}"; }

# Load environment variables
if [ -f .env.development ]; then
    set -a
    source .env.development
    set +a
elif [ -f .env ]; then
    set -a
    source .env
    set +a
else
    print_error "No .env file found!"
    exit 1
fi

print_warning "🚀 Quick Database Reset"
print_info "This will drop the public schema and recreate it"

# Quick confirmation
read -p "Continue? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    print_info "Cancelled."
    exit 0
fi

print_info "Dropping and recreating schema..."

# Drop and recreate schema in one command
PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -U $DB_USER -d $DB_NAME -c "
DROP SCHEMA IF EXISTS public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO $DB_USER;
GRANT ALL ON SCHEMA public TO public;
"

if [ $? -eq 0 ]; then
    print_success "✅ Schema reset completed!"
    print_info "Database is clean and ready for fresh setup"
    print_info "Run seeders manually if needed:
  node seeders/user.seed.js
  node seeders/category.seed.js"
else
    print_error "❌ Schema reset failed"
    exit 1
fi