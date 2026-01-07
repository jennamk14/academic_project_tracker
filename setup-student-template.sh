#!/bin/bash

echo "🎓 Setting up Student Research Tracker..."

# Copy template database
cp src/backend/data/template.db src/backend/data/tracker.db

# Initialize with student defaults
node src/backend/scripts/init-student-template.js

echo "✅ Setup complete! Your tracker is ready."
echo ""
echo "📋 Default projects created:"
echo "   - Research Project 1"
echo "   - Coursework"
echo "   - Reading & Literature Review"
echo ""
echo "🎯 Default goals created:"
echo "   - Monthly Goals"
echo "   - Semester Goals"
echo ""
echo "To start: npm run dev"
