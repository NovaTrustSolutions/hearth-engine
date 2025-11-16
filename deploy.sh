#!/bin/bash

# 🚀 Hearth Beacon Insight - Deployment Script
# This script helps you deploy your application to various platforms

echo "🚀 Hearth Beacon Insight - Deployment Script"
echo "=============================================="
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Function to build the application
build_app() {
    echo "🔨 Building application for production..."
    npm run build
    
    if [ $? -eq 0 ]; then
        echo "✅ Build successful! Production files created in dist/ folder"
    else
        echo "❌ Build failed! Please check for errors"
        exit 1
    fi
}

# Function to deploy to Netlify
deploy_netlify() {
    echo "🌐 Deploying to Netlify..."
    
    # Check if Netlify CLI is installed
    if ! command -v netlify &> /dev/null; then
        echo "📦 Installing Netlify CLI..."
        npm install -g netlify-cli
    fi
    
    echo "🚀 Starting Netlify deployment..."
    netlify deploy --prod --dir=dist
}

# Function to deploy to Vercel
deploy_vercel() {
    echo "⚡ Deploying to Vercel..."
    
    # Check if Vercel CLI is installed
    if ! command -v vercel &> /dev/null; then
        echo "📦 Installing Vercel CLI..."
        npm install -g vercel
    fi
    
    echo "🚀 Starting Vercel deployment..."
    vercel --prod
}

# Function to prepare for traditional hosting
prepare_traditional() {
    echo "📁 Preparing for traditional hosting..."
    
    if [ -d "dist" ]; then
        echo "✅ Production build found in dist/ folder"
        echo "📋 Next steps:"
        echo "   1. Upload contents of dist/ folder to your web server"
        echo "   2. Configure your web server (Apache/Nginx)"
        echo "   3. Set up SSL certificate"
        echo "   4. Point your domain to the server"
        echo ""
        echo "📁 Your production files are ready in: $(pwd)/dist/"
    else
        echo "❌ Production build not found. Please run 'npm run build' first"
        exit 1
    fi
}

# Main menu
echo "Choose your deployment option:"
echo "1) Deploy to Netlify (Recommended)"
echo "2) Deploy to Vercel"
echo "3) Prepare for traditional hosting"
echo "4) Just build the application"
echo "5) Exit"
echo ""
read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        build_app
        deploy_netlify
        ;;
    2)
        build_app
        deploy_vercel
        ;;
    3)
        build_app
        prepare_traditional
        ;;
    4)
        build_app
        ;;
    5)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment process completed!"
echo "📖 Check the DEPLOYMENT_GUIDE.md for detailed instructions"
echo "📋 Use PRODUCTION_READINESS_CHECKLIST.md to verify everything"
















