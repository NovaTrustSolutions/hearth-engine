@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

REM 🚀 Hearth Beacon Insight - Deployment Script (Windows)
REM This script helps you deploy your application to various platforms

echo 🚀 Hearth Beacon Insight - Deployment Script
echo ==============================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ❌ Error: Please run this script from the project root directory
    pause
    exit /b 1
)

REM Function to build the application
:build_app
echo 🔨 Building application for production...
call npm run build

if %errorlevel% equ 0 (
    echo ✅ Build successful! Production files created in dist/ folder
) else (
    echo ❌ Build failed! Please check for errors
    pause
    exit /b 1
)
goto :eof

REM Function to deploy to Netlify
:deploy_netlify
echo 🌐 Deploying to Netlify...

REM Check if Netlify CLI is installed
netlify --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 📦 Installing Netlify CLI...
    call npm install -g netlify-cli
)

echo 🚀 Starting Netlify deployment...
call netlify deploy --prod --dir=dist
goto :eof

REM Function to deploy to Vercel
:deploy_vercel
echo ⚡ Deploying to Vercel...

REM Check if Vercel CLI is installed
vercel --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 📦 Installing Vercel CLI...
    call npm install -g vercel
)

echo 🚀 Starting Vercel deployment...
call vercel --prod
goto :eof

REM Function to prepare for traditional hosting
:prepare_traditional
echo 📁 Preparing for traditional hosting...

if exist "dist" (
    echo ✅ Production build found in dist/ folder
    echo 📋 Next steps:
    echo    1. Upload contents of dist/ folder to your web server
    echo    2. Configure your web server (Apache/Nginx)
    echo    3. Set up SSL certificate
    echo    4. Point your domain to the server
    echo.
    echo 📁 Your production files are ready in: %cd%\dist\
) else (
    echo ❌ Production build not found. Please run 'npm run build' first
    pause
    exit /b 1
)
goto :eof

REM Main menu
:menu
echo Choose your deployment option:
echo 1) Deploy to Netlify (Recommended)
echo 2) Deploy to Vercel
echo 3) Prepare for traditional hosting
echo 4) Just build the application
echo 5) Exit
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" (
    call :build_app
    call :deploy_netlify
) else if "%choice%"=="2" (
    call :build_app
    call :deploy_vercel
) else if "%choice%"=="3" (
    call :build_app
    call :prepare_traditional
) else if "%choice%"=="4" (
    call :build_app
) else if "%choice%"=="5" (
    echo 👋 Goodbye!
    pause
    exit /b 0
) else (
    echo ❌ Invalid choice. Please run the script again.
    pause
    exit /b 1
)

echo.
echo 🎉 Deployment process completed!
echo 📖 Check the DEPLOYMENT_GUIDE.md for detailed instructions
echo 📋 Use PRODUCTION_READINESS_CHECKLIST.md to verify everything
pause













