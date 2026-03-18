#!/bin/bash

# Short Video Platform Template - Setup Script
# Run this after extracting the archive

echo "🚀 Setting up Short Video Platform Template..."

# Create environment file
echo 'DATABASE_URL="file:./prisma/dev.db"' > .env

# Check if bun or npm is available
if command -v bun &> /dev/null; then
    PKG_MANAGER="bun"
elif command -v npm &> /dev/null; then
    PKG_MANAGER="npm"
else
    echo "❌ Error: Neither bun nor npm found. Please install one of them first."
    exit 1
fi

echo "📦 Using $PKG_MANAGER as package manager..."

# 1. Install dependencies
echo "📥 Installing dependencies..."
$PKG_MANAGER install

# 2. Create database directory if it doesn't exist
echo "📁 Creating database directory..."
mkdir -p prisma

# 3. Generate Prisma client
echo "🔧 Generating Prisma client..."
$PKG_MANAGER run db:generate 2>/dev/null || npx prisma generate

# 4. Push database schema
echo "🗄️ Creating database schema..."
$PKG_MANAGER run db:push 2>/dev/null || npx prisma db push

# 5. Seed the database with sample data
echo "🌱 Seeding database with sample data..."
if [ "$PKG_MANAGER" = "bun" ]; then
    bunx tsx prisma/seed.ts
else
    npx tsx prisma/seed.ts
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎯 To start the development server, run:"
echo "   $PKG_MANAGER run dev"
echo ""
echo "🌐 Then open http://localhost:3000 in your browser"
