# Template Setup Instructions

This is the template branch for creating your own public repository of Research Project Tracker.

## Before Publishing

Replace the following placeholders throughout the repository:

### 1. GitHub Repository URL

Replace `YOUR-USERNAME` and `research-project-tracker` with your actual GitHub details:

**Files to update:**
- `README.md` - Clone URL and badge links
- `docs/INSTALLATION.md` - Clone instructions
- `CONTRIBUTING.md` - Fork and PR instructions
- `docs/FAQ.md` - Issue and discussion links
- `ROADMAP.md` - Issue links

### 2. Package.json

Update [package.json](package.json):

```json
{
  "name": "your-project-name",
  "version": "1.0.0",
  "description": "Your description",
  "author": "Your Name",
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR-USERNAME/research-project-tracker.git"
  },
  "bugs": {
    "url": "https://github.com/YOUR-USERNAME/research-project-tracker/issues"
  },
  "homepage": "https://github.com/YOUR-USERNAME/research-project-tracker#readme"
}
```

### 3. Add Screenshots

Take screenshots of your running application and add them to `docs/screenshots/`:

- `kanban-board.png` - Main board view
- `table-view.png` - Table view
- `project-overview.png` - Projects page
- `task-modal.png` - Task editing modal
- `goals-page.png` - Goals section

Recommended size: 1920x1080 or 1280x720

### 4. Remove Personal Data

Before publishing:

```bash
# Remove your personal database
rm database/*.db

# The .gitignore already excludes *.db files, so they won't be committed
```

### 5. Update Configuration

Check `.env.template` and ensure default values are appropriate for public use.

## Publishing Steps

### 1. Create GitHub Repository

1. Go to https://github.com/new
2. Name it `research-project-tracker` (or your preferred name)
3. Make it public
4. **Do NOT** initialize with README (we already have one)

### 2. Push Template Branch

```bash
# Make sure you're on the template branch
git branch

# Add your remote
git remote add origin https://github.com/YOUR-USERNAME/research-project-tracker.git

# Push the template branch
git push -u origin template

# If you want template as main branch:
git branch -M template main
git push -u origin main
```

### 3. Set Up GitHub Settings

In your repository settings:

**General:**
- Add description: "A lightweight research project tracker for academics"
- Add topics: `research`, `project-management`, `kanban`, `academia`, `graduate-students`
- Enable Issues
- Enable Discussions (recommended)

**Pages (Optional):**
- Can host documentation if desired

### 4. Release Checklist

- [ ] All `YOUR-USERNAME` placeholders replaced
- [ ] Screenshots added
- [ ] Personal database removed
- [ ] `.env.template` configured
- [ ] `package.json` updated
- [ ] Test installation from fresh clone
- [ ] Create initial release (v1.0.0)

### 5. Announce

Once published, you can:
- Share on academic Twitter/X
- Post in research communities
- Share with your department
- Add to awesome lists
- Submit to relevant directories

## Maintaining the Template

### Keep Template Updated

When you make improvements to your personal version that would benefit others:

```bash
# From your main branch with personal data
git checkout main

# Cherry-pick specific commits to template
git checkout template
git cherry-pick <commit-hash>

# Or merge specific changes
git checkout template
git checkout main -- path/to/file
git commit -m "Update feature from main"
```

### Versioning

Follow semantic versioning:
- `1.0.0` - Initial public release
- `1.1.0` - New features
- `1.0.1` - Bug fixes
- `2.0.0` - Breaking changes

## Support

When people start using your template:

1. **Enable Discussions** - For questions and community
2. **Monitor Issues** - Respond to bug reports
3. **Review PRs** - Accept community contributions
4. **Update Docs** - Keep documentation current

## License Note

The MIT License in this repository allows anyone to:
- Use it commercially
- Modify it
- Distribute it
- Use it privately

Just keep the copyright notice.

---

**Good luck with your public release!** 🚀

Remember: The research community will benefit from your work!
