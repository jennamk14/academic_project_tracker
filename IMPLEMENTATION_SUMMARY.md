# Project Tracker - Implementation Summary

## ✅ Completed Features

### 1. **Visual Improvements**
- ✓ Background image now visible with 70% dark overlay
- ✓ Custom color scheme with your provided colors
- ✓ Status badges removed from task cards (redundant with column headers)
- ✓ Better contrast in table views (light text on dark background)

### 2. **View Structure**
Your app now has 4 main views accessible from the sidebar:

#### 📊 **Projects Overview** (Default View - Table)
- High-level view of all projects
- Shows project lifecycle status (can change inline)
- Sortable by: Name, Status, Type, Due Date, Created Date
- Filter by status

**Project Lifecycle Statuses:**
- Ideation
- In Progress
- Writing
- Under Review
- Published
- Completed
- On Hold

#### 📋 **Tasks View** (Table)
- All tasks from all projects in one table
- Shows which project(s) each task belongs to
- Sort by due date (default), priority, status
- Filter by status and priority
- Click to edit tasks

#### 🎯 **Task Board** (Kanban)
- Select a project from sidebar
- See tasks organized by task status columns:
  - To-Do
  - Waiting
  - Pending
  - Done
- Drag and drop between columns
- Each task shows its projects

#### 📌 **Notes/Whiteboard**
- Freeform sticky notes
- Drag to position
- Auto-saves to browser

### 3. **Data Model Updates**

#### Projects
- Now have lifecycle statuses (ideation → published)
- Can track project type, due dates
- Archive instead of delete
- Show in table view for high-level tracking

#### Tasks
- Belong to projects via many-to-many relationship
- **Can belong to multiple projects** (database ready, UI coming next)
- Have their own workflow status (todo → done)
- Archive instead of delete
- Show in Kanban board for detailed work

#### Database Schema Added:
```sql
task_projects (junction table)
  - task_id → tasks
  - project_id → projects

tags
  - id, name, color

task_tags (junction table)
  - task_id → tasks
  - tag_id → tags
```

### 4. **Archive Functionality**
- Tasks and projects can be archived instead of deleted
- Archived items don't show in main views
- Can be restored later (unarchive functionality exists in backend)

### 5. **Pre-seeded Projects**
10 projects automatically created on first run:
- Admin
- Research
- Grants
- Meetings
- Job Search
- WildDrone
- KABR
- Postdoc
- SmartWilds
- PhD Thesis

---

## 🚧 In Progress / Next Steps

### Multi-Project Task Assignment
**Status:** Database ready, UI implementation needed

The task modal needs to be updated to:
1. Show a multi-select dropdown for projects
2. Display selected projects as chips/badges
3. Save to `task_projects` junction table
4. Show project badges on task cards

### Tags System
**Status:** Database ready, not yet implemented

Tags would be used for cross-cutting categories like:
- `#service`
- `#reviewing`
- `#writing`
- `#fieldwork`
- `#admin`

Tasks can have multiple tags independent of projects.

### Project → Tasks Linking
**Status:** Partially done

Need to add:
- Click on a project in Projects Overview to see its tasks
- Show task count and completion % on each project
- Quick navigation between project table and task board

---

## 🎨 Color Scheme

### Priority Colors
- **Low:** #05C7F2 (Light Cyan) 💡
- **Medium:** #628EF1 (Periwinkle) ⚡
- **High:** #F205B3 (Hot Pink) 🔥
- **Critical:** #730255 (Dark Magenta) ⭐

### Status Colors (Tasks)
- **Todo:** #336ACD (Medium Blue)
- **Waiting:** #0460D9 (Bright Blue)
- **Pending:** #05AFF2 (Cyan)
- **Done:** #05C7F2 (Light Cyan)

### Available Project Colors
All your provided colors available for assignment:
- #F205B3, #730255, #0460D9, #05AFF2, #05C7F2
- #F1BBF2, #628EF1, #336ACD, #B0CFFF
- #E486EB, #FF41BF

---

## 📝 Usage Guide

### Creating a Project
1. Projects are pre-seeded, but you can add more
2. Set the status (ideation → published lifecycle)
3. Optionally set type, due date

### Creating a Task
1. Click "+ New Task" from any view
2. Select project(s) it belongs to
3. Set priority, due date, status
4. Task appears in the board under its status column

### Tracking a Paper from Ideation to Publication
1. **Project:** "SmartWilds Paper"
   - Status starts at "ideation"
   - As you progress: ideation → in-progress → writing → under-review → published

2. **Tasks under this project:**
   - "Literature review" (can also be linked to PhD Thesis project)
   - "Write methods section"
   - "Analyze results"
   - "Address reviewer comments" (appears when status = under-review)

### Ongoing Service Work
**Option A:** Create a project called "Service" (never archived)
**Option B:** Use tags: `#service`, `#reviewing` (coming soon)

---

## 🚀 Quick Start Commands

```bash
# Start everything
./start.sh

# Stop everything
./stop.sh

# Access
Frontend: http://localhost:3000
Backend:  http://localhost:5050
```

---

## 📊 Architecture

```
Projects (High-level)
  ↓ (many-to-many)
Tasks (Actionable items)
  ↓ (many-to-many)
Tags (Cross-cutting labels)
```

**Projects View:** Track progress of major initiatives
**Tasks Board:** Execute day-to-day work
**Tags:** Categorize by activity type (service, writing, etc.)
