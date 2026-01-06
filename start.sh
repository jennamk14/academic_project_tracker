#!/bin/bash

# Project Tracker Start Script
echo "🚀 Starting Project Tracker..."

# Kill any existing processes on ports 5050 and 3000
echo "🧹 Cleaning up existing processes..."
lsof -ti:5050 | xargs kill -9 2>/dev/null
lsof -ti:3000 | xargs kill -9 2>/dev/null
sleep 1

# Create database directory if it doesn't exist
mkdir -p database

# Check if database needs migration for archived column
echo "🔧 Checking database schema..."
if ! sqlite3 database/project_tracker.db "SELECT archived FROM projects LIMIT 1" 2>/dev/null; then
    echo "📊 Adding archived column to projects table..."
    sqlite3 database/project_tracker.db "ALTER TABLE projects ADD COLUMN archived INTEGER DEFAULT 0;" 2>/dev/null
fi

if ! sqlite3 database/project_tracker.db "SELECT archived FROM tasks LIMIT 1" 2>/dev/null; then
    echo "📊 Adding archived column to tasks table..."
    sqlite3 database/project_tracker.db "ALTER TABLE tasks ADD COLUMN archived INTEGER DEFAULT 0;" 2>/dev/null
fi

# Add new project fields for CSV compatibility
if ! sqlite3 database/project_tracker.db "SELECT next_steps FROM projects LIMIT 1" 2>/dev/null; then
    echo "📊 Adding next_steps column to projects table..."
    sqlite3 database/project_tracker.db "ALTER TABLE projects ADD COLUMN next_steps TEXT;" 2>/dev/null
fi

if ! sqlite3 database/project_tracker.db "SELECT paper_link FROM projects LIMIT 1" 2>/dev/null; then
    echo "📊 Adding paper_link column to projects table..."
    sqlite3 database/project_tracker.db "ALTER TABLE projects ADD COLUMN paper_link TEXT;" 2>/dev/null
fi

if ! sqlite3 database/project_tracker.db "SELECT collaborators FROM projects LIMIT 1" 2>/dev/null; then
    echo "📊 Adding collaborators column to projects table..."
    sqlite3 database/project_tracker.db "ALTER TABLE projects ADD COLUMN collaborators TEXT;" 2>/dev/null
fi

# Start backend server
echo ""
echo "🔧 Starting backend server on http://localhost:5050..."
node src/backend/server.js > /tmp/project-tracker-backend.log 2>&1 &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Check if backend started successfully
if ! ps -p $BACKEND_PID > /dev/null; then
    echo "❌ Backend failed to start. Check logs at /tmp/project-tracker-backend.log"
    cat /tmp/project-tracker-backend.log
    exit 1
fi

echo "✓ Backend running (PID: $BACKEND_PID)"

# Start frontend server
echo ""
echo "🎨 Starting frontend server on http://localhost:3000..."
cd src/frontend
npm run dev > /tmp/project-tracker-frontend.log 2>&1 &
FRONTEND_PID=$!
cd ../..

# Wait for frontend to start
sleep 3

# Check if frontend started successfully
if ! ps -p $FRONTEND_PID > /dev/null; then
    echo "❌ Frontend failed to start. Check logs at /tmp/project-tracker-frontend.log"
    cat /tmp/project-tracker-frontend.log
    kill -9 $BACKEND_PID 2>/dev/null
    exit 1
fi

echo "✓ Frontend running (PID: $FRONTEND_PID)"

echo ""
echo "✅ Project Tracker is now running!"
echo ""
echo "🌐 Open your browser to: http://localhost:3000"
echo ""
echo "📊 Backend API: http://localhost:5050/api"
echo "📝 Backend logs: tail -f /tmp/project-tracker-backend.log"
echo "📝 Frontend logs: tail -f /tmp/project-tracker-frontend.log"
echo ""
echo "🛑 To stop the servers, run: ./stop.sh"
echo "   Or press Ctrl+C and run: pkill -f 'node.*server.js' && pkill -f 'vite'"
echo ""

# Save PIDs to file for stop script
echo $BACKEND_PID > /tmp/project-tracker-backend.pid
echo $FRONTEND_PID > /tmp/project-tracker-frontend.pid

# Keep script running to show logs
echo "📋 Showing live logs (Ctrl+C to exit, servers will keep running):"
echo "================================================"
tail -f /tmp/project-tracker-backend.log /tmp/project-tracker-frontend.log
