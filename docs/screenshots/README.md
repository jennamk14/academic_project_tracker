# Screenshots

Add application screenshots here to showcase features in the main README.

## Recommended Screenshots

### 1. kanban-board.png
- Main Kanban board view
- Show all columns (To Do, In Progress, Review, Done)
- Include sample tasks with tags, priorities, and due dates
- Show the drag-and-drop functionality

### 2. table-view.png
- Table view of tasks
- Show filtering and sorting options
- Display priority icons and status

### 3. project-overview.png
- Projects page showing multiple projects
- Display project cards with status and next steps
- Show project statistics

### 4. task-modal.png
- Task editing modal
- Show all fields: title, description, checklist, tags, due date
- Display link previews

### 5. goals-page.png
- Goals section
- Show monthly and semester goals
- Display goal progress

## Screenshot Guidelines

- **Resolution**: 1920x1080 or 1280x720 preferred
- **Format**: PNG for best quality
- **Content**: Use sample/demo data (no personal information)
- **Theme**: Consider taking both light and dark mode screenshots

## Taking Screenshots

1. Run the app with sample data:
   ```bash
   npm run setup:student  # Creates demo data
   npm run dev
   ```

2. Open http://localhost:5173

3. Navigate to each section and take screenshots

4. Save them in this directory with the names above

## Compressing Images (Optional)

To keep repository size small, consider compressing:

```bash
# Using ImageOptim (macOS)
# Or online tools like TinyPNG

# Or command line:
pngquant --quality=70-80 *.png
```

## Current Status

- [ ] kanban-board.png
- [ ] table-view.png
- [ ] project-overview.png
- [ ] task-modal.png
- [ ] goals-page.png

Once screenshots are added, they will automatically appear in the main README.
