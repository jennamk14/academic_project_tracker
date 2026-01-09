# Views Guide

This guide provides a comprehensive overview of each view in the Research Project Tracker and how to use them effectively.

---

## 📊 Projects View (High-Level Project Overview)

**Purpose**: Manage all your research projects from a high-level perspective.

### Functionality

The Projects view gives you a bird's-eye view of all your active research initiatives. Each project acts as a container for related tasks, goals, and resources.

**Key Features**:
- **Project Cards**: Visual cards displaying project name, status, priority, and progress
- **Status Tracking**: Mark projects as `Active`, `Planning`, `On Hold`, or `Completed`
- **Priority Levels**: Assign `Critical`, `High`, `Medium`, or `Low` priority to each project
- **Progress Indicators**: See at-a-glance how many tasks are completed vs. total tasks
- **Quick Actions**: Edit, archive, or delete projects directly from the overview
- **Filtering**: Filter projects by status, priority, or search by name

**Common Use Cases**:
- Track multiple concurrent research projects (e.g., thesis, side projects, collaborations)
- Monitor overall project health and identify bottlenecks
- Prioritize which projects need immediate attention
- Archive completed projects while maintaining their history

**Example Projects**:
- "Dissertation Research" - Your main thesis work
- "Conference Paper" - A paper submission for an upcoming conference
- "Literature Review" - Systematic review of related work
- "Lab Experiments" - Ongoing experimental work

---

## 📅 Deadlines View (Deadline Tracker)

**Purpose**: Track all important deadlines including conferences, paper submissions, and task due dates.

### Functionality

The Deadlines view consolidates all time-sensitive items in one place, ensuring you never miss an important date.

**Key Features**:
- **Upcoming Deadlines**: Chronologically sorted list of all upcoming deadlines
- **Conference Deadlines**: Pre-populated list of major academic conferences
- **Color-Coded Urgency**: Visual indicators for deadlines that are approaching or overdue
  - Red: Overdue or within 3 days
  - Yellow: Within 1-2 weeks
  - Green: More than 2 weeks away
- **Deadline Types**:
  - Task deadlines (from your kanban board)
  - Conference submission deadlines
  - Goal deadlines
  - Custom milestone deadlines
- **Quick Add**: Add new deadlines directly from this view
- **Calendar Integration**: View deadlines in a calendar format

### Customizing Conference Deadlines

The tracker comes pre-loaded with deadlines for major conferences in computer science, engineering, and related fields. You can customize this list to match your research area.

**To Add a Conference Deadline**:
1. Navigate to the Deadlines view
2. Click "Add Conference Deadline"
3. Enter:
   - Conference name (e.g., "NeurIPS 2026")
   - Submission deadline date
   - Notification preference (e.g., 1 week before, 1 month before)
   - Conference website URL
4. Save

**To Edit Existing Conference Deadlines**:
1. Click on any conference deadline in the list
2. Update the information
3. Save changes

**Conference List Management**:
- The default conference list is stored in `/deadlines/conferences.json`
- You can edit this file directly to add your field's conferences
- Format:
  ```json
  {
    "name": "Conference Name",
    "deadline": "2026-05-15",
    "website": "https://conference-website.com",
    "notifyBefore": 30
  }
  ```

**Pro Tips**:
- Set notification reminders for 1 month, 2 weeks, and 3 days before major deadlines
- Link conference deadlines to specific "Conference Paper" projects
- Use tags like `#conference` or `#submission` to organize related tasks

---

## ✅ Kanban Board (Low-Level Tasks & Checklists)

**Purpose**: Manage day-to-day tasks and break them down into actionable checklists.

### Functionality

The Kanban board provides a visual, drag-and-drop interface for managing individual tasks and their progress through your workflow.

**Board Columns**:
- **To Do**: Tasks that haven't been started
- **In Progress**: Tasks you're actively working on
- **Review**: Tasks awaiting review or feedback
- **Done**: Completed tasks

**Key Features**:

### Task Cards
- **Title & Description**: Clear task identification
- **Priority Flags**: Visual indicators (🔴 Critical, 🟠 High, 🟡 Medium, ⚪ Low)
- **Due Dates**: See deadlines directly on cards
- **Tags**: Quick visual categorization
- **Progress Indicators**: Checklist completion percentage

### Checklists
Break complex tasks into smaller, manageable subtasks:
- Add unlimited checklist items to any task
- Check off items as you complete them
- Track completion percentage
- Reorder checklist items with drag-and-drop

**Example Task with Checklist**:
```
Task: "Write Literature Review"
Checklist:
☐ Identify 20 key papers
☐ Read and annotate papers
☐ Create synthesis matrix
☐ Write first draft (2000 words)
☐ Get advisor feedback
☐ Revise and finalize
```

### Advanced Features
- **Drag-and-Drop**: Move tasks between columns to update status
- **Filters**: Show only tasks for specific projects, tags, or priorities
- **Search**: Find tasks quickly by title or description
- **Bulk Actions**: Archive multiple completed tasks at once
- **Resource Links**: Attach links to Google Docs, Overleaf, GitHub repos, or any URL
- **Comments/Notes**: Add notes to track progress or issues

**Common Workflows**:

1. **Daily Task Management**:
   - Start your day by moving 2-3 tasks from "To Do" to "In Progress"
   - Focus on completing checklist items
   - Move completed tasks to "Done" at end of day

2. **Paper Writing**:
   - Create tasks for each paper section
   - Use checklists for subsections and revision rounds
   - Link to your Overleaf or Google Docs

3. **Experiment Workflow**:
   - Create tasks for experimental phases
   - Use checklists for experimental steps
   - Attach data files or analysis notebooks

**Pro Tips**:
- Keep "In Progress" to 3 tasks or fewer to maintain focus
- Use color-coded tags for quick visual scanning (e.g., 🟦 Reading, 🟩 Writing, 🟪 Coding)
- Add estimates to checklist items to improve time management
- Archive completed tasks weekly to keep the board clean

---

## 🎨 Whiteboard (Brainstorming & Idea Capture)

**Purpose**: A free-form space for capturing ideas, brainstorming, meeting notes, and parking lot items.

### Functionality

The Whiteboard is your digital scratch pad - a flexible space for capturing thoughts before they become structured tasks or projects.

**Key Features**:

### Idea Capture
- **Quick Entry**: Rapidly jot down ideas without structure
- **Rich Text**: Format with headers, lists, bold, italic
- **Categories**: Organize ideas with color-coded labels
- **Timestamps**: Automatically track when ideas were added

### Use Cases

#### 1. Research Ideas Repository
Capture future research directions and questions:
- "What if we applied technique X to problem Y?"
- "Potential collaboration with Dr. Smith's lab"
- "Interesting application: use our method for climate modeling"

**Organization**:
- Tag ideas as `#short-term`, `#long-term`, or `#exploratory`
- Mark ideas as `💡 New`, `🔥 Hot`, or `❄️ Backburner`
- Link related ideas together

#### 2. Meeting Notes
Document discussions with advisors, collaborators, or lab meetings:
- **Meeting Structure**:
  - Date and attendees
  - Discussion points
  - Action items
  - Follow-up questions
- **Integration**: Convert action items into Kanban tasks with one click

**Example Meeting Note**:
```
Meeting with Advisor - Jan 7, 2026
---
Discussed:
- Literature review progress
- Experimental design for Phase 2
- Conference submission timeline

Action Items:
→ Revise intro section [convert to task]
→ Run baseline experiments [convert to task]
→ Draft conference abstract by Friday [convert to task]

Questions for next meeting:
- Budget approval for equipment?
- Co-author expectations?
```

#### 3. Parking Lot
Store ideas that aren't ready to become tasks yet:
- "Maybe try approach X after current experiment"
- "Potential future project: extend work to domain Y"
- "Technical debt: refactor analysis pipeline"

**Benefits**:
- Prevents idea loss during busy periods
- Reduces mental clutter
- Creates a backlog for future work
- Provides a record of your thinking process

### Organization Features

**Boards**:
Create multiple whiteboards for different purposes:
- "Research Ideas"
- "Meeting Notes"
- "Weekly Reflections"
- "Paper Brainstorming"

**Templates**:
Create reusable templates for common note types:
- Weekly meeting template
- Paper planning template
- Experiment design template

**Search & Filter**:
- Full-text search across all whiteboards
- Filter by date, category, or tags
- Quickly find that idea you had last month

### Moving from Whiteboard to Action

**Converting Ideas to Tasks**:
1. Select an idea or note section
2. Click "Convert to Task"
3. Choose the destination project
4. The idea becomes a structured task on your Kanban board

**Converting Ideas to Projects**:
1. Select a mature idea
2. Click "Convert to Project"
3. Set initial properties (status, priority)
4. Start adding related tasks

**Example Workflow**:
1. 🎨 Brainstorm paper ideas in Whiteboard
2. ⭐ Mark the most promising idea
3. 📊 Convert to a "Conference Paper" project
4. ✅ Break down into tasks on Kanban board
5. 📅 Add conference deadline
6. 🚀 Start working!

### Pro Tips

- **Daily Brain Dump**: Spend 5 minutes each morning capturing ideas and todos
- **Weekly Review**: Review whiteboard items weekly and convert ready ideas to tasks
- **Color Coding**: Use consistent colors (blue=ideas, green=meetings, yellow=questions)
- **Archive Old Notes**: Archive meeting notes older than 3 months to keep the whiteboard clean
- **Link to Tasks**: Reference specific tasks or projects in your notes using `#task-123` notation
- **Screenshots**: Paste screenshots or diagrams directly into whiteboard notes

---

## 🔄 Workflow: Using All Views Together

Here's how these views work together in a typical research workflow:

### 1. Planning Phase
1. **Whiteboard**: Brainstorm project ideas and approach
2. **Projects**: Create a new project for the research initiative
3. **Deadlines**: Add key milestones and conference deadlines

### 2. Execution Phase
1. **Kanban**: Break project into actionable tasks
2. **Tasks**: Work through checklists day-by-day
3. **Whiteboard**: Capture insights and meeting notes

### 3. Review Phase
1. **Projects**: Review project progress and health
2. **Deadlines**: Check upcoming deadlines
3. **Whiteboard**: Document lessons learned and next steps

### 4. Completion Phase
1. **Kanban**: Move all tasks to Done
2. **Projects**: Mark project as Completed
3. **Whiteboard**: Archive notes and ideas for future work

---

## 🎯 Best Practices

### For Graduate Students
- **Projects View**: One project per major commitment (thesis, coursework, TA duties)
- **Deadlines**: Track qualifying exam, dissertation defense, course deadlines
- **Kanban**: Daily task management with advisor feedback as review items
- **Whiteboard**: Meeting notes with advisor, research questions, paper ideas

### For Faculty
- **Projects View**: Research projects, courses, committees, grant proposals
- **Deadlines**: Paper submissions, grant deadlines, course milestones
- **Kanban**: Day-to-day academic tasks across all projects
- **Whiteboard**: Lab meeting notes, student discussions, grant ideas

### For Postdocs
- **Projects View**: Research projects, job applications, papers in review
- **Deadlines**: Application deadlines, paper revisions, conference submissions
- **Kanban**: Research tasks, networking activities, application materials
- **Whiteboard**: Research ideas for job talks, collaboration opportunities

---

## 💡 Customization Tips

All views are customizable to match your workflow:

- **Rename Views**: Change "Whiteboard" to "Lab Notebook" or "Research Journal"
- **Add Custom Fields**: Extend projects and tasks with custom metadata
- **Create Views**: Add custom views like "Publications" or "Experiments"
- **Modify Workflows**: Adjust Kanban columns to match your process (e.g., "Data Collection" → "Analysis" → "Writing" → "Revision")

See [CUSTOMIZATION.md](CUSTOMIZATION.md) for detailed customization guides.

---

**Questions?** Check the [FAQ](FAQ.md) or open an issue on GitHub.
