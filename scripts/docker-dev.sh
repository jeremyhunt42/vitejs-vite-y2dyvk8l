#!/bin/bash

# Development Docker setup script
set -e

echo "🐳 Setting up 400CRM development environment with Docker..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Create .env file if it doesn't exist
if [ ! -f server/.env ]; then
    echo "📝 Creating server/.env file..."
    cp server/.env.example server/.env
    sed -i 's/NODE_ENV=production/NODE_ENV=development/' server/.env
fi

# Build and start development services
echo "🏗️  Building development Docker images..."
docker-compose -f docker-compose.dev.yml build

echo "🚀 Starting development services..."
docker-compose -f docker-compose.dev.yml up -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 20

echo "✅ Development environment ready!"
echo ""
echo "🌐 Your application is available at:"
echo "   Frontend: http://localhost:5173"
echo "   Backend API: http://localhost:3001"
echo ""
echo "🛠️  Development commands:"
echo "   View logs: docker-compose -f docker-compose.dev.yml logs -f"
echo "   Stop services: docker-compose -f docker-compose.dev.yml down"
echo "   Restart: docker-compose -f docker-compose.dev.yml restart"