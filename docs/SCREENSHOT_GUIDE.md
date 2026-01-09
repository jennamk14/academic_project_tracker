# Screenshot Capture Guide

This guide explains what screenshots to capture for the project documentation.

## Required Screenshots

### 1. Projects Overview (`projects-overview.png`)
**Location**: Navigate to Projects view

**What to capture**:
- Show 3-4 active research projects
- Display different statuses (Active, Planning, On Hold)
- Show different priorities (Critical, High, Medium)
- Include progress indicators on project cards
- Capture the full screen showing the projects grid layout

**Recommended size**: 1920x1080 or 1440x900

---

### 2. Kanban Board (`kanban-board.png`)
**Location**: Navigate to Kanban Board / Tasks view

**What to capture**:
- Show all four columns: To Do, In Progress, Review, Done
- Include 2-3 task cards in each column
- Display tasks with different priorities (color indicators)
- Show tags on task cards
- Include at least one task with a visible checklist indicator
- Show the filter/search bar at the top

**Recommended size**: 1920x1080 or 1440x900

---

### 3. Task Details Modal (`task-modal.png`)
**Location**: Click on any task card to open the detail modal

**What to capture**:
- Full task modal showing:
  - Task title and description
  - Priority dropdown
  - Due date picker
  - Tags section with multiple tags
  - Checklist with 4-5 items (some checked, some unchecked)
  - Resource links section with 2-3 links (Google Docs, GitHub, etc.)
  - Project association
  - Status selection
- Make sure the modal is centered and fully visible

**Recommended size**: 1920x1080 or 1440x900

---

### 4. Deadlines View (`deadlines.png`)
**Location**: Navigate to Deadlines view

**What to capture**:
- List of upcoming deadlines sorted chronologically
- Show different urgency levels with color coding:
  - Red (urgent/overdue)
  - Yellow (approaching)
  - Green (future)
- Include a mix of:
  - Conference deadlines
  - Task deadlines
  - Goal deadlines
- Show at least 5-7 deadlines
- Display the conference list or deadline management interface

**Recommended size**: 1920x1080 or 1440x900

---

### 5. Whiteboard / Brainstorming (`whiteboard.png`)
**Location**: Navigate to Whiteboard view

**What to capture**:
- Show the whiteboard interface with:
  - 2-3 different note cards/sections
  - At least one meeting note example
  - At least one research idea example
  - Color-coded categories or labels
  - Timestamps on notes
- Display any organizing features (boards, categories, tags)

**Recommended size**: 1920x1080 or 1440x900

---

### 6. Goals Dashboard (`goals.png`)
**Location**: Navigate to Goals view

**What to capture**:
- Monthly goals section with 3-4 goals
- Semester/long-term goals section with 2-3 goals
- Show progress indicators
- Display different goal statuses (in progress, completed)
- Include due dates

**Recommended size**: 1920x1080 or 1440x900

---

## Screenshot Tips

### Before Capturing
1. Make sure demo data is loaded: `npm run setup:student`
2. Clear browser cache for a clean appearance
3. Use a neutral browser theme
4. Zoom to 100% for consistency
5. Close any browser developer tools
6. Ensure window size is consistent across all screenshots

### During Capture
- **macOS**: Cmd + Shift + 4, then press Space to capture window
- **Windows**: Use Snipping Tool or Win + Shift + S
- **Linux**: Use Screenshot tool or Shift + Print Screen

### After Capture
1. Save all images as PNG format
2. Name them exactly as specified above
3. Place in `/docs/screenshots/` directory
4. Optimize images if needed (keep under 1MB each)

### Image Optimization (Optional)
```bash
# Install imagemagick if needed
brew install imagemagick

# Resize and optimize
cd docs/screenshots
for img in *.png; do
  convert "$img" -resize 1920x1080 -quality 85 "$img"
done
```

---

## Verification Checklist

Before committing screenshots:

- [ ] All 6 required screenshots are present
- [ ] Images are named correctly (exact names from above)
- [ ] Images are PNG format
- [ ] Images are at least 1280px wide
- [ ] Images clearly show the described features
- [ ] No personal/sensitive data visible
- [ ] Images are optimized (reasonable file size)
- [ ] Screenshots show a consistent UI theme
- [ ] All screenshots are high quality (no blur or artifacts)

---

## Quick Capture Script

Run this after loading demo data:

```bash
#!/bin/bash
echo "Screenshot Capture Checklist"
echo "============================"
echo ""
echo "1. Open http://localhost:5173"
echo "2. Navigate to Projects view → Capture projects-overview.png"
echo "3. Navigate to Kanban Board → Capture kanban-board.png"
echo "4. Click a task card → Capture task-modal.png"
echo "5. Navigate to Deadlines → Capture deadlines.png"
echo "6. Navigate to Whiteboard → Capture whiteboard.png"
echo "7. Navigate to Goals → Capture goals.png"
echo ""
echo "Save all images to: docs/screenshots/"
echo ""
echo "Ready? Press Enter to open the app..."
read
open http://localhost:5173
```

---

## After Capturing Screenshots

1. Place all images in `docs/screenshots/`
2. Verify README.md references are correct
3. Test that images display properly in GitHub
4. Commit and push:
```bash
git add docs/screenshots/*.png
git commit -m "Add application screenshots"
git push
```

---

**Need help?** The demo data setup should provide good content for screenshots. If any view looks empty, make sure you ran `npm run setup:student`.
