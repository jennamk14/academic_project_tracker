#!/bin/bash

# Project Tracker Setup Script
echo "🚀 Setting up Project Tracker..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✓ Node.js found: $(node -v)"
echo "✓ npm found: $(npm -v)"

# Install root dependencies
echo ""
echo "📦 Installing backend dependencies..."
npm install

# Install frontend dependencies
echo ""
echo "📦 Installing frontend dependencies..."
cd src/frontend
npm install
cd ../..

# Create .env if it doesn't exist
if [ ! -f .env ]; then
    echo ""
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✓ .env created. Update it with your configuration if needed."
fi

# Create database directory
mkdir -p database

echo ""
echo "✅ Setup complete!"
echo ""
echo "📖 Next steps:"
echo "1. Update .env with your configuration"
echo "2. Run 'npm run dev' to start both backend and frontend"
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "📚 Documentation:"
echo "- Getting Started: docs/GETTING_STARTED.md"
echo "- API Reference: docs/API.md"
echo "- Development Plan: DEVELOPMENT_PLAN.md"
