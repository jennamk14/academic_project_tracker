# 🎓 Student Research Tracker Template

A lightweight, customizable research and task management system for graduate students and researchers.

## 🚀 For Students: Quick Start

**New to this project?** Check out [STUDENT_README.md](STUDENT_README.md) for setup instructions.

**Course assignment?** See [STUDENT_ASSIGNMENT.md](STUDENT_ASSIGNMENT.md) for requirements.

## 📦 Template Setup

### Option 1: Use the Template (Recommended for Students)

1. Click "Use this template" on GitHub (or download ZIP)
2. Clone your new repository
3. Run setup:
   ```bash
   npm install
   cd src/frontend && npm install && cd ../..
   npm run setup:student
   npm run dev
   ```

### Option 2: Clone and Customize

```bash
git clone <your-fork-url>
cd project_tracker
npm install
cd src/frontend && npm install && cd ../..
npm run dev
```

## 📋 What's Included

- ✅ Pre-configured student projects
- 🎯 Monthly and semester goal tracking
- 🏷️ Default tags for academic work
- 📊 Kanban board for task management
- ⏰ Deadline tracking
- 🔗 Link integration (Google Docs, Overleaf, etc.)
- ✓ Task checklists
- 🎨 Customizable themes and colors

## 🎨 Customization Guide

### For Instructors

Want to modify the template for your class?

1. **Edit Default Projects**: Modify `src/backend/scripts/init-student-template.js`
2. **Add Required Tags**: Update the tags array in the same file
3. **Set Semester Dates**: Adjust deadline dates in `init-student-template.js`
4. **Customize Assignment**: Edit `STUDENT_ASSIGNMENT.md`

### For Students

See [STUDENT_README.md](STUDENT_README.md) for customization options.

## 📚 Documentation Structure

- `README.md` - This file (template overview)
- `STUDENT_README.md` - Student setup and usage guide
- `STUDENT_ASSIGNMENT.md` - Course assignment requirements
- `docs/GETTING_STARTED.md` - Detailed technical documentation

## 🎯 Use Cases

### For Students
- Track research projects
- Manage coursework deadlines
- Organize reading lists
- Monitor progress toward goals
- Link to all project resources

### For Researchers
- Manage multiple research projects
- Track paper submissions
- Monitor conference deadlines
- Organize literature reviews

### For Instructors
- Provide students with a productivity tool
- Track student organization skills
- Require regular progress updates
- Teach project management

## 🔧 Technical Stack

- **Backend**: Node.js + Express
- **Database**: SQLite (portable, no server needed)
- **Frontend**: React + Vite
- **Styling**: Tailwind CSS

## 📊 Features

| Feature | Description |
|---------|-------------|
| Projects | Organize work into distinct projects |
| Tasks | Create, track, and manage tasks |
| Kanban Board | Visual workflow management |
| Goals | Set and track monthly/semester goals |
| Tags | Categorize tasks with custom tags |
| Checklists | Break tasks into sub-items |
| Links | Attach documents and resources |
| Deadlines | Never miss important dates |
| Archive | Keep completed work organized |

## 🎓 Educational Benefits

This tracker helps students develop:
- **Organization skills**: Structure projects and tasks
- **Time management**: Set and track deadlines
- **Goal setting**: Define and achieve objectives
- **Self-monitoring**: Track progress over time
- **Documentation**: Record research activities

## 🔒 Privacy & Data

- All data stored **locally** on student's computer
- No cloud storage or external servers
- Database file: `src/backend/data/tracker.db`
- Students maintain full control of their data
- Easy backup: `npm run backup`

## 🚀 Deployment Options

### Local Development (Default)
Run locally on student machines - no deployment needed.

### Optional: Share on GitHub
Students can backup to GitHub (private repos recommended):
```bash
# Create .gitignore for data
echo "src/backend/data/tracker.db" >> .gitignore
git add .
git commit -m "Initial setup"
git push
```

### Optional: Personal Server
For advanced users, can be deployed to personal server/VPS.

## 📝 License

MIT License - Free to use, modify, and distribute.

## 🤝 Contributing

This is a template project. Students and instructors are encouraged to:
- Fork and customize for their needs
- Share improvements (via pull requests)
- Report issues
- Suggest enhancements

## 📧 Support

For students: See your instructor or course materials.

For instructors: Open an issue or contribute improvements.

---

**Made with ❤️ for students and researchers**
