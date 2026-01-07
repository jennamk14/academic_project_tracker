# First-Time Setup Guide

Quick guide to get started with Research Project Tracker.

## 1. Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd src/frontend
npm install
cd ../..
```

## 2. Configure Environment (Optional)

Copy the template environment file:

```bash
cp .env.template .env
```

Edit `.env` if you want to change:
- Port number (default: 5050)
- Database location

## 3. Initialize Database

The database will be created automatically when you first start the app.

### Option A: Empty Database (Default)

Just start the app - it will create an empty database:

```bash
npm run dev
```

### Option B: Student Template (Recommended for Students)

Start with pre-configured projects, tags, and goals:

```bash
npm run setup:student
```

This creates:
- 3 starter research projects
- 6 useful tags (reading, writing, experiment, analysis, meeting, admin)
- Monthly and semester goal templates
- Sample tasks to get you started

## 4. Access the Application

Open your browser to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5050/api/health

## 5. Start Using It!

### Create Your First Project

1. Click "New Project" on the Projects page
2. Give it a name (e.g., "Thesis Research")
3. Set status and priority
4. Add a description

### Add Your First Task

1. Go to the Kanban Board
2. Click "+" in the "To Do" column
3. Add task details:
   - Title (required)
   - Description
   - Priority (critical/high/medium/low)
   - Due date
   - Tags

### Set Your Goals

1. Navigate to Goals section
2. Add monthly goals (what you want to achieve this month)
3. Add semester goals (bigger picture objectives)

## Common First-Time Issues

### Port Already in Use

If you see "port already in use" error:

```bash
# Find and kill the process
# macOS/Linux:
lsof -ti:5050 | xargs kill -9

# Windows:
netstat -ano | findstr :5050
taskkill /PID <process_id> /F
```

### Dependencies Not Installing

Try clearing cache:

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Database Permission Errors

Make sure the database directory is writable:

```bash
mkdir -p database
chmod 755 database
```

## Next Steps

- Read the [User Guide](docs/USER_GUIDE.md) to learn all features
- Check out [Customization Guide](docs/CUSTOMIZATION.md) to personalize it
- Set up [automatic backups](docs/BACKUP.md)

## Getting Help

- Check [FAQ](docs/FAQ.md)
- See [Troubleshooting](docs/TROUBLESHOOTING.md)
- Open an [issue](https://github.com/yourusername/project_tracker/issues)

---

**You're all set!** Start tracking your research! 🎉
