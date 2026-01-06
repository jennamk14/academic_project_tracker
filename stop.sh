#!/bin/bash

# Project Tracker Stop Script
echo "🛑 Stopping Project Tracker..."

# Kill processes using PID files
if [ -f /tmp/project-tracker-backend.pid ]; then
    BACKEND_PID=$(cat /tmp/project-tracker-backend.pid)
    if ps -p $BACKEND_PID > /dev/null 2>&1; then
        kill -9 $BACKEND_PID 2>/dev/null
        echo "✓ Backend stopped (PID: $BACKEND_PID)"
    fi
    rm /tmp/project-tracker-backend.pid
fi

if [ -f /tmp/project-tracker-frontend.pid ]; then
    FRONTEND_PID=$(cat /tmp/project-tracker-frontend.pid)
    if ps -p $FRONTEND_PID > /dev/null 2>&1; then
        kill -9 $FRONTEND_PID 2>/dev/null
        echo "✓ Frontend stopped (PID: $FRONTEND_PID)"
    fi
    rm /tmp/project-tracker-frontend.pid
fi

# Cleanup any remaining processes on the ports
lsof -ti:5050 | xargs kill -9 2>/dev/null
lsof -ti:3000 | xargs kill -9 2>/dev/null

# Also kill by process name as backup
pkill -f "node.*server.js" 2>/dev/null
pkill -f "vite" 2>/dev/null

echo ""
echo "✅ All servers stopped"
echo ""
