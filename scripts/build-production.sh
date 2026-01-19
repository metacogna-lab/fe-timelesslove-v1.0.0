#!/bin/bash
# Production Build Script for Cloudflare Pages
# This script builds the frontend for production deployment

set -e

echo "🏗️  Building Timeless Love Frontend for Production..."
echo ""

# Check for required environment variables
if [ -z "$VITE_SUPABASE_URL" ]; then
  echo "❌ Error: VITE_SUPABASE_URL is not set"
  exit 1
fi

if [ -z "$VITE_SUPABASE_ANON_KEY" ]; then
  echo "❌ Error: VITE_SUPABASE_ANON_KEY is not set"
  exit 1
fi

if [ -z "$VITE_API_BASE_URL" ]; then
  echo "⚠️  Warning: VITE_API_BASE_URL is not set (defaulting to https://api.timelesslove.ai)"
fi

echo "✅ Environment variables validated"
echo ""

# Install dependencies
echo "📦 Installing dependencies with Bun..."
bun install
echo ""

# Generate types from backend (if backend is available)
echo "🔧 Generating TypeScript types from backend..."
if bun run generate:types; then
  echo "✅ Types generated successfully"
else
  echo "⚠️  Warning: Failed to generate types (backend may not be available)"
  echo "   Continuing with build..."
fi
echo ""

# Build for production
echo "🚀 Building production bundle..."
bun run build
echo ""

# Verify build output
if [ ! -d "dist" ]; then
  echo "❌ Error: Build failed - dist directory not found"
  exit 1
fi

if [ ! -f "dist/index.html" ]; then
  echo "❌ Error: Build failed - index.html not found in dist"
  exit 1
fi

# Copy Cloudflare configuration files to dist
echo "📋 Copying Cloudflare configuration..."
cp public/_headers dist/_headers 2>/dev/null || echo "⚠️  Warning: _headers file not found"
cp public/_redirects dist/_redirects 2>/dev/null || echo "⚠️  Warning: _redirects file not found"
echo ""

# Display build summary
echo "✅ Production build completed successfully!"
echo ""
echo "📊 Build Summary:"
echo "   Output directory: dist/"
echo "   Bundle size:"
du -sh dist/ 2>/dev/null || echo "   (size calculation unavailable)"
echo ""
echo "🌐 Ready for deployment to Cloudflare Pages"
echo ""
