@echo off
TITLE Tacos aTable - Starter
echo ------------------------------------------
echo 🌮 Starting Tacos aTable Project...
echo ------------------------------------------

:: Check for node_modules
if not exist node_modules (
    echo 📦 node_modules not found. Installing dependencies...
    call npm install
)

:: Push database schema changes (optional but safe)
echo 🗄️ Checking database schema...
call npx drizzle-kit push

:: Open the browser after a short delay
echo 🌐 Opening project in your browser...
start http://localhost:3000

:: Start the development server
echo 🚀 Launching Next.js dev server...
npm run dev

pause
