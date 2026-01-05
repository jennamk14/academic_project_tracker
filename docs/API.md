# API Reference

## Base URL

```
http://localhost:5000/api
```

All responses are JSON. Errors follow the format: `{ error: "error message" }`

---

## Projects

### List All Projects
```http
GET /projects
```

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Research",
    "description": "Research project",
    "color": "#3b82f6",
    "created_at": "2026-01-05T...",
    "updated_at": "2026-01-05T..."
  }
]
```

### Get Project with Tasks & Stats
```http
GET /projects/:projectId
```

**Response:**
```json
{
  "id": "uuid",
  "name": "Research",
  "description": "...",
  "color": "#3b82f6",
  "tasks": [...],
  "stats": {
    "total": 10,
    "todo": 5,
    "waiting": 2,
    "pending": 2,
    "done": 1
  }
}
```

### Create Project
```http
POST /projects
Content-Type: application/json

{
  "name": "Research",
  "description": "Optional description",
  "color": "#3b82f6"
}
```

### Update Project
```http
PUT /projects/:projectId
Content-Type: application/json

{
  "name": "New Name",
  "description": "New description",
  "color": "#f59e0b"
}
```

### Delete Project
```http
DELETE /projects/:projectId
```

---

## Tasks

### Get Tasks by Project
```http
GET /tasks/project/:projectId?status=todo&categoryId=...&priority=high
```

**Query Parameters (optional):**
- `status` - Filter by status (todo, waiting, pending, done)
- `categoryId` - Filter by category
- `priority` - Filter by priority (low, medium, high, critical)

**Response:**
```json
[
  {
    "id": "uuid",
    "project_id": "uuid",
    "title": "Finish literature review",
    "description": "Review recent papers",
    "category_id": null,
    "status": "pending",
    "due_date": "2026-02-15T23:59:00Z",
    "color": "#3b82f6",
    "priority": "high",
    "created_at": "2026-01-05T...",
    "updated_at": "2026-01-05T...",
    "attachments": [...]
  }
]
```

### Get Single Task
```http
GET /tasks/:taskId
```

### Create Task
```http
POST /tasks
Content-Type: application/json

{
  "projectId": "uuid",
  "title": "Task title",
  "description": "Task description",
  "categoryId": null,
  "status": "todo",
  "dueDate": "2026-02-15T23:59:00Z",
  "color": "#3b82f6",
  "priority": "high"
}
```

### Update Task
```http
PUT /tasks/:taskId
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "status": "pending",
  "priority": "medium",
  "dueDate": "2026-02-20T..."
}
```

### Move Task (Change Status)
```http
PATCH /tasks/:taskId/status
Content-Type: application/json

{
  "status": "done"
}
```

### Delete Task
```http
DELETE /tasks/:taskId
```

---

## Attachments

### Upload File to Task
```http
POST /attachments/task/:taskId/upload
Content-Type: multipart/form-data

[file: File]
```

**Response:**
```json
{
  "id": "uuid",
  "task_id": "uuid",
  "filename": "document.pdf",
  "filepath": "/path/to/file",
  "file_type": "application/pdf",
  "file_size": 1024000,
  "source_type": "upload",
  "created_at": "2026-01-05T..."
}
```

### Get Task Attachments
```http
GET /attachments/task/:taskId
```

### Download Attachment
```http
GET /attachments/:attachmentId/download
```

### Delete Attachment
```http
DELETE /attachments/:attachmentId
```

---

## Conferences

### List All Conferences
```http
GET /conferences
```

### Get Upcoming Conferences
```http
GET /conferences/upcoming?daysAhead=90
```

**Query Parameters:**
- `daysAhead` - Number of days to look ahead (default: 90)

### Get Single Conference
```http
GET /conferences/:conferenceId
```

### Create Conference
```http
POST /conferences
Content-Type: application/json

{
  "name": "ICRA 2026",
  "url": "https://icra2026.org",
  "abstractDeadline": "2026-09-15T23:59:00Z",
  "paperDeadline": "2026-09-20T23:59:00Z",
  "notificationDate": "2026-10-01T23:59:00Z",
  "location": "Vienna, Austria",
  "website": "https://icra2026.org"
}
```

### Update Conference
```http
PUT /conferences/:conferenceId
Content-Type: application/json

{
  "name": "Updated name",
  "abstractDeadline": "2026-09-15T23:59:00Z"
}
```

### Delete Conference
```http
DELETE /conferences/:conferenceId
```

---

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad request (validation error)
- `404` - Not found
- `500` - Server error

---

## Example Usage (cURL)

### Create a Project
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Research",
    "description": "My research project"
  }'
```

### Create a Task
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "your-project-id",
    "title": "Review papers",
    "priority": "high",
    "dueDate": "2026-02-15T23:59:00Z"
  }'
```

### Upload File
```bash
curl -X POST http://localhost:5000/api/attachments/task/task-id/upload \
  -F "file=@/path/to/file.pdf"
```

### Move Task
```bash
curl -X PATCH http://localhost:5000/api/tasks/task-id/status \
  -H "Content-Type: application/json" \
  -d '{"status": "done"}'
```
