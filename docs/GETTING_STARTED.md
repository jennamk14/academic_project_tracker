# Project Tracker - Getting Started

## Prerequisites

- Node.js 18+
- npm or yarn

## Installation

### 1. Root Directory Setup

```bash
cd /Users/kline.377/project_tracker

# Install root dependencies
npm install
```

### 2. Backend Setup

The backend is already configured. It uses:
- Express.js server
- SQLite database
- UUID for task IDs
- Multer for file uploads

### 3. Frontend Setup

```bash
cd src/frontend

# Install frontend dependencies
npm install
```

## Environment Configuration

Create a `.env` file in the root directory:

```env
# Backend Configuration
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL=./database/project_tracker.db

# Future integrations (optional for now)
SLACK_BOT_TOKEN=your_token_here
OUTLOOK_CLIENT_ID=your_id_here
GOOGLE_CLIENT_ID=your_id_here
```

## Running the Application

### Option 1: Development (Both Backend & Frontend)

From the root directory:

```bash
npm run dev
```

This will start:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:3000`

### Option 2: Run Separately

**Backend only:**
```bash
npm start
# or
npm run dev:backend
```

**Frontend only (from src/frontend):**
```bash
npm run dev
```

## Project Structure

```
project-tracker/
├── src/
│   ├── backend/
│   │   ├── models/       # Database models (Task, Project, etc.)
│   │   ├── routes/       # API endpoints
│   │   ├── server.js     # Express server
│   │   └── ...
│   └── frontend/
│       ├── components/   # Reusable UI components
│       ├── pages/        # Page components
│       ├── hooks/        # Custom React hooks
│       ├── utils/        # API utilities
│       ├── styles/       # CSS/Tailwind
│       └── ...
├── database/             # SQLite database (created on first run)
├── deadlines/            # Conference deadline tracker
├── projects/             # Project data
└── ...
```

## Features Implemented (Phase 1-2)

✅ **Core Backend**
- Express.js API server
- SQLite database with full schema
- Project CRUD operations
- Task CRUD operations with filtering
- File attachment handling
- Conference management

✅ **Frontend (React)**
- Dashboard with project sidebar
- Kanban board view with 4 columns (To-Do, Waiting, Pending, Done)
- Table view with sorting & filtering
- Task cards with priority colors, due dates, status
- Task modal for creating/editing
- Drag-and-drop between columns
- Real-time updates

## API Endpoints

### Projects
- `GET /api/projects` - List all projects
- `GET /api/projects/:id` - Get project with tasks
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks/project/:projectId` - Get tasks by project
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/status` - Move task to column
- `DELETE /api/tasks/:id` - Delete task

### Attachments
- `POST /api/attachments/task/:taskId/upload` - Upload file
- `GET /api/attachments/task/:taskId` - List attachments
- `DELETE /api/attachments/:id` - Delete attachment
- `GET /api/attachments/:id/download` - Download file

### Conferences
- `GET /api/conferences` - List all conferences
- `GET /api/conferences/upcoming` - Get upcoming deadlines
- `POST /api/conferences` - Create conference
- `PUT /api/conferences/:id` - Update conference
- `DELETE /api/conferences/:id` - Delete conference

## Next Steps

1. **Test the application** - Create projects, add tasks, test Kanban/Table views
2. **Slack Integration** (Phase 5) - Forward messages to tasks
3. **Outlook Integration** (Phase 6) - Import emails and calendar events
4. **Google Drive Integration** (Phase 7) - Link drive files
5. **Overleaf Integration** (Phase 7) - Link research papers
6. **Conference Dashboard** (Phase 8) - Display upcoming conference deadlines

## Troubleshooting

**Port already in use:**
- Change `PORT` in `.env` or modify `package.json` scripts

**Database errors:**
- Delete `database/project_tracker.db` and restart to reinitialize

**Frontend won't connect to backend:**
- Ensure backend is running on port 5000
- Check `src/frontend/utils/api.js` for correct API URL

## Development Tips

- Use React DevTools browser extension for debugging
- Check browser console for API errors
- Use Postman/Insomnia to test API endpoints directly
- Backend logs will show request details and errors
