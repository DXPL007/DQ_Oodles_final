#!/bin/bash

# Run All Seeders Script
# This script will run all available seeders in the correct order

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Function to run a seeder
run_seeder() {
    local seeder_file=$1
    local seeder_name=$2
    
    if [ -f "$seeder_file" ]; then
        print_info "Running $seeder_name seeder..."
        node "$seeder_file"
        
        if [ $? -eq 0 ]; then
            print_success "$seeder_name seeder completed!"
            return 0
        else
            print_error "$seeder_name seeder failed!"
            return 1
        fi
    else
        print_warning "$seeder_name seeder not found: $seeder_file"
        return 1
    fi
}

print_info "🌱 Running All Seeders"
echo ""

# Track success/failure
total_seeders=0
successful_seeders=0
failed_seeders=0

# List of seeders in order (add more as needed)
seeders="seeders/user.seed.js:Users seeders/category.seed.js:Categories"

# Run each seeder
for seeder_info in $seeders; do
    seeder_file=$(echo "$seeder_info" | cut -d':' -f1)
    seeder_name=$(echo "$seeder_info" | cut -d':' -f2)
    total_seeders=$((total_seeders + 1))
    
    if run_seeder "$seeder_file" "$seeder_name"; then
        successful_seeders=$((successful_seeders + 1))
    else
        failed_seeders=$((failed_seeders + 1))
    fi
    echo ""
done

# Summary
print_info "📊 Seeding Summary:"
echo "  Total: $total_seeders"
echo "  Successful: $successful_seeders"
echo "  Failed: $failed_seeders"

if [ $failed_seeders -eq 0 ]; then
    print_success "🎉 All seeders completed successfully!"
    exit 0
else
    print_warning "⚠️  Some seeders failed. Check the output above."
    exit 1
fi