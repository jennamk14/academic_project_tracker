# 📊 Research Project Tracker

> A lightweight, self-hosted research and task management system for researchers, graduate students, and academic teams.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)](https://nodejs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

---

## ✨ Features

### Core Views
- 📊 **Projects View** - High-level overview of all research projects with status and progress tracking
- 📅 **Deadlines Tracker** - Track conference submissions, paper deadlines, and milestones with customizable conference lists
- 🎯 **Kanban Board** - Visual task management with drag-and-drop, checklists, and resource links
- 🎨 **Whiteboard** - Free-form brainstorming space for research ideas, meeting notes, and future project parking lot

### Task Management
- ✅ **Task Checklists** - Break down complex tasks into manageable subtasks
- 🏷️ **Smart Tagging** - Categorize tasks with custom, color-coded tags
- 🔗 **Resource Links** - Integrate with Google Docs, Overleaf, GitHub, and more
- 🔍 **Smart Filtering** - Filter by project, tags, status, and priority

### Planning & Tracking
- 🎯 **Goal Management** - Set and track monthly and semester-level objectives
- 📈 **Progress Tracking** - Visual indicators for projects, tasks, and goals
- ⏰ **Smart Notifications** - Customizable deadline reminders

### Privacy & Control
- 💾 **Self-Hosted** - All data stays on your machine - complete privacy
- 📦 **No Account Required** - Install and start using immediately
- 🌓 **Dark Mode** - Easy on the eyes during late-night research sessions

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/YOUR-USERNAME/research-project-tracker.git
cd research-project-tracker

# 2. Install dependencies
npm install
cd src/frontend && npm install && cd ../..

# 3. Start the application
npm run dev

# 4. Open in browser
# Navigate to http://localhost:5173
```

That's it! You're ready to start tracking your research.

## 📸 Screenshots

### Projects Overview
*High-level view of all research projects with status and progress tracking*
![Projects Overview](docs/screenshots/projects-overview.png)

### Kanban Board
*Visual task management with drag-and-drop, checklists, and resource links*
![Kanban Board](docs/screenshots/kanban-board.png)

### Task Details
*Rich task details with checklists, resource links, and tags*
![Task Modal](docs/screenshots/task-modal.png)

### Deadlines Tracker
*Track conference submissions and paper deadlines with customizable lists*
![Deadlines](docs/screenshots/deadlines.png)

### Conference Deadline Tracker
*Standalone dark-themed tracker for academic conference deadlines - customizable for your research field*
![Conference Deadlines](docs/screenshots/conference-deadlines.png)

> **Bonus Feature**: Includes a standalone HTML tracker for conference deadlines with auto-sorting, color-coded urgency, and countdown timers. See [deadlines/readme.md](deadlines/readme.md) for customization instructions.

### Whiteboard
*Brainstorming space for research ideas, meeting notes, and future projects*
![Whiteboard](docs/screenshots/whiteboard.png)

### Goals Dashboard
*Track monthly and semester-level research goals*
![Goals](docs/screenshots/goals.png)

## 🎯 Who Is This For?

- **Graduate Students** - Manage thesis work, coursework, and research projects
- **Researchers** - Track multiple research projects and paper submissions
- **Academic Labs** - Organize lab projects and experiments (fork for each member)
- **Postdocs** - Balance research, writing, and collaboration
- **Faculty** - Manage research, teaching, and service commitments

## 💡 Use Cases

### Research Project Management
- Track literature review progress
- Manage experiment workflows
- Organize paper writing tasks
- Monitor revision deadlines

### Academic Workflow
- Plan dissertation chapters
- Track paper submissions and reviews
- Manage conference deadlines (includes standalone tracker - see [deadlines/readme.md](deadlines/readme.md))
- Organize teaching responsibilities

### Collaboration
- Link to shared documents (Google Docs, Overleaf)
- Track code repositories (GitHub links)
- Organize meeting notes and action items
- Share progress with advisors

## 📚 Documentation

- [Views Guide](docs/VIEWS_GUIDE.md) - Comprehensive guide to all views (Projects, Deadlines, Kanban, Whiteboard)
- [Installation Guide](docs/INSTALLATION.md) - Detailed setup instructions
- [User Guide](docs/USER_GUIDE.md) - Complete feature walkthrough
- [Customization Guide](docs/CUSTOMIZATION.md) - Tailor it to your workflow
- [Backup & Export](docs/BACKUP.md) - Keep your data safe
- [FAQ](docs/FAQ.md) - Common questions answered
- [Troubleshooting](docs/TROUBLESHOOTING.md) - Fix common issues

### For Educators
- [Student Template](STUDENT_README.md) - Ready-to-use student version
- [Course Integration](STUDENT_ASSIGNMENT.md) - Assignment template

## 🛠️ Technology Stack

| Component | Technology |
|-----------|-----------|
| Backend | Node.js + Express |
| Database | SQLite (portable, serverless) |
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| State Management | React Hooks |

**Why this stack?**
- **No database server needed** - SQLite is just a file
- **Easy to backup** - Copy one file, backup complete
- **Fast and lightweight** - Minimal dependencies
- **Self-contained** - Everything runs locally
- **Cross-platform** - Works on Windows, Mac, Linux

## ⚙️ Installation

### Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)
- 100MB disk space

### Full Installation

See [INSTALLATION.md](docs/INSTALLATION.md) for detailed instructions including:
- System requirements
- Installation on different OS
- Common issues and solutions
- Optional configurations

## 🎨 Customization

Make it yours! The tracker is designed to be customizable:

- **Themes** - Customize colors and styling
- **Projects** - Create unlimited projects
- **Tags** - Define your own categorization system
- **Views** - Tailor the interface to your workflow
- **Fields** - Add custom data fields to projects/tasks

See [CUSTOMIZATION.md](docs/CUSTOMIZATION.md) for detailed guides.

## 💾 Data & Privacy

- **100% Local** - All data stored on your machine
- **No Cloud** - No external servers or accounts
- **No Tracking** - No analytics or telemetry
- **Your Data** - You own and control everything
- **Easy Backup** - One file: `src/backend/data/tracker.db`

### Backup Your Data

```bash
# Quick backup
npm run backup

# Manual backup
cp src/backend/data/tracker.db my-backup.db
```

## 🔧 Development

Want to contribute or customize?

```bash
# Install dependencies
npm install
cd src/frontend && npm install && cd ../..

# Run in development mode
npm run dev

# Run backend only
npm run dev:backend

# Run frontend only
npm run dev:frontend

# Build for production
npm run build
```

## 🤝 Contributing

Contributions are welcome! Whether you're fixing bugs, adding features, or improving documentation.

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Quick Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📋 Roadmap

### Current Version: 1.0
- ✅ Kanban board
- ✅ Project management
- ✅ Task tracking
- ✅ Tags and filtering
- ✅ Goals tracking
- ✅ Deadline management

### Planned Features
- [ ] Calendar view
- [ ] Export to CSV/PDF
- [ ] Data import from Trello/Notion
- [ ] Mobile-responsive improvements
- [ ] Dark/light theme toggle
- [ ] Advanced search
- [ ] Time tracking (optional)
- [ ] Gantt chart view (optional)

See [ROADMAP.md](ROADMAP.md) for full details and vote on features!

## 🐛 Bug Reports & Feature Requests

Found a bug or have a feature idea?

- **Bug Reports**: [Create an issue](https://github.com/yourusername/project_tracker/issues/new?template=bug_report.md)
- **Feature Requests**: [Request a feature](https://github.com/yourusername/project_tracker/issues/new?template=feature_request.md)
- **Questions**: [Start a discussion](https://github.com/yourusername/project_tracker/discussions)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

**TL;DR**: Free to use, modify, and distribute. No warranty.

## 🌟 Support the Project

If you find this useful:
- ⭐ Star the repository
- 🐛 Report bugs
- 💡 Suggest features
- 🔀 Submit pull requests
- 📢 Share with colleagues

## 🙏 Acknowledgments

Built for researchers, by researchers.

Inspired by:
- Trello (for the Kanban interface)
- Notion (for flexibility)
- Academic workflows (for features)

## 📞 Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/project_tracker/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/project_tracker/discussions)
- **Email**: your.email@example.com

---

**Made with ❤️ for the research community**

*Star ⭐ this repo if you find it useful!*
