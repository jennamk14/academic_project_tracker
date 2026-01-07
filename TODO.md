Requirements for project management website

1. want it to be interactive, hosted on the web
2. trello board with columns for to-do, waiting, pending, done;
3. want to be able to switch between trello board and table view
4. for each card, want to be able to update due dates, have attachments, color-code tasks based on preset categories
5. forward items from my email and slack
6. integrate with my list of conferences 
7. link to google drive and overleaf 
8. project tracker with interactive deadlines, dropdown filters for each column, see xlsx file, want interactive version of this


Create public-facing version of the project management web application so that other researchers can use it for their own project tracking and management needs.


Next steps / fixes needed:
- on the deadlines tracker page, next steps should show the task name, not the string id
- want to be able to click on the project or task name and go to that project or task
- want different icons for Board and Goals buttons

next week: add email and slack integration to forward messages to create tasks



in project view, the next-step should show the task name, not the string id

ive noticed the due dates and checklists arent saved when the task is initially created; only after editing the task again

Updates to cards in trello board:
Make the cards in the trello board more compact so I can see more tasks at once without scrolling
also show the preview of the link, not just the url - for example if I link to a google doc, show the title of the doc
Save project association when editing a task
Want to be able to make new tags and edit existing tags, once a new tag is created, it should be available in a dropdown when creating/editing tasks
Want to be able to assign multiple tags to a task
Have tasks be listed in order of priority within each column


Kanban view:
- want to see all the tasks associated with all projects in the kanban view by default when I open the app
- want to be able to select multiple projects to filter the tasks shown in the kanban view
- want each project to be assigned a color and have the task border be that color


Goals view:
- want the weekly goals to be tasks, the monthly to be projects and tasks, and the yearly to be projects with associated tasks and projects, plus free text to add high-level goals not associated with specific projects

- want selection of default colors available. Colors to use:
#F205B3
#730255
#0460D9
#05AFF2
#05C7F2 
#730255
#F1BBF2
#0460D9
#05AFF2
#05C7F2
#628EF1
#336ACD
#B0CFFF
#E486EB
#FF41BF

Future
- add calendar view with deadlines from tasks and conferences, linked to outlook calendar
- add functionality to forward emails and slack messages to create tasks, have tag with project and type
- add background image with dark overlay
- fix conference deadline tracker to show upcoming deadlines only and run periodically to update deadlines



_________________________________________________________________

# Research Projects Kanban Board – Conversion README

This README describes how to convert a **generic Kanban task board** into a **research-focused project board** optimized for academic workflows (papers, datasets, fieldwork, defenses, reviews).

Use this as a **copy-paste guide** for designers, engineers, or future maintainers.

---

## Goal

Transform a task-oriented Kanban board into a **research lifecycle board** that supports:

- Long-horizon academic work
- Papers, datasets, defenses, reviews, and testbeds
- Progress tracking via checklists (not priority)
- Clear visibility into deadlines and blockers
- Glanceable project state awareness

> This is **not** a sprint board.  
> It is a **research lifecycle board**.

---

## Board-Level Changes

### Board Name
- Rename board to: **Research Projects**
- Remove “Unassigned” or backlog framing
- Treat all cards as intentional research artifacts

### Remove Priority Model
- Remove global priority labels (e.g., ⚡ Medium, P3)
- Do not rank work by urgency alone
- Replace with research context and progress indicators

---

## Column Structure

### Required Columns

| Column Name | Purpose |
|------------|--------|
| **Waiting** | Blocked by collaborators, reviews, or external processes |
| **To Do** | Actively actionable research work |
| **Pending** | Temporarily paused, expected to resume |
| **Blocked ❌** | Explicitly stalled work with known blockers |
| **Deadlines** | Fixed external commitments (submissions, defense, funding) |

### Column Rules

- **Deadlines ≠ Done**  
  This column is calendar-driven, not completion-driven.
- **Blocked ❌** must include a blocking reason in the card notes.
- Items should flow left → right as dependencies resolve.

---

## Card Design Rules

### Card Title
- Use **research artifacts**, not actions
- Prefer noun phrases over verbs

**Examples**
- ❌ “test”  
  ✅ “EcoEdge Testbed Validation”
- ❌ “Updates for Tanya”  
  ✅ “Advisor Progress Update (Tanya)”
- ❌ “RA-L/IROS”  
  ✅ “RA-L / IROS Submission”

---

### Category Bars (Top of Card)

Replace priority labels with **colored category bars**.

- 1–4 thin color bars per card
- Bars appear **above the title**
- No text inside bars (color only)
- Multiple bars allowed

**Example categories**
- Dataset
- Paper
- Fieldwork
- Systems
- Multimodal
- Review / Service

---

### Progress Tracking

For long-running work:
- Add a checklist
- Display progress as `X / Y` on the card

Progress replaces urgency as the primary signal.

---

### Metadata Row

Each card may display (only if relevant):

- 📅 Due date
- 🗒 Notes / description indicator
- 🔗 Attachments
- ☑ Checklist progress

Avoid decorative or redundant icons.

---

## Column Semantics

### To Do
- Clear next actions
- Must have:
  - A checklist, **or**
  - A near-term due date

### Waiting
- Blocked by:
  - Reviews
  - Co-authors
  - External infrastructure
- No new subtasks added while waiting

### Pending
- Temporarily paused
- Used for:
  - Interviews
  - Testbeds
  - Prep work
- Should include a future reactivation date

### Blocked ❌
- Explicitly stalled
- Must document blocking reason
- Visually distinct from other columns

### Deadlines
- Date-anchored commitments only
- Minimal metadata
- No progress bars unless strictly necessary

---

## Visual & UX Guidelines

- Neutral card backgrounds
- Color used only for:
  - Category bars
  - Active/selected card outline
  - Blocked emphasis
- Allow titles to wrap to two lines
- Maintain generous spacing between cards
- Avoid dense, sprint-style layouts

---

## Interaction Model (If Supported)

- Drag-and-drop cards between columns
- Click card → open detail view (not inline edit)
- Column menus support:
  - Sorting by due date
  - Filtering by category bars

---

## Mental Model Shift

> This board tracks **research lifecycles**, not task velocity.

Success is measured by:
- Visible progress
- Deadline clarity
- Dependency awareness

—not by number of tasks completed.

---

## Acceptance Checklist

The conversion is complete when:

- No priority labels remain (⚡ Medium, P3, etc.)
- All cards represent research artifacts
- Category bars are visible on most cards
- Progress is visible without opening cards
- A **Blocked ❌** column exists and is used intentionally
- **Deadlines** contains only date-driven commitments

---

## Maintenance Notes

- Review Waiting and Blocked weekly
- Use Deadlines as a calendar mirror
- Archive completed research artifacts periodically
- Add new category bars sparingly to avoid color overload

---

End of README


want to add a page that looks like a whiteboard with sticky notes that I can drag around and write on to organize my thoughts visually and track future research ideas

the formatting isn't right, all the content is squished to the upper left and the columnns arent showing; please revamp - make the default dark mode, ask agent to revamp the formatting so it looks neat and tidy, should fill the screen; 

there is a difference between a task (From the trello board) and a project (From the excel sheet). A project can have multiple tasks and this hierarchy should be reflected in the UI.


next steps:
also want the different views shown in the top for easy access - trello, project list, idea board, and conference due date
add tags to the tasks for "type" - research, admin, grant, co-author, questions, meeting, wilddrone, KABR
create flag or column for weekly priority tasks that I want to focus on each week
also want to track monthy, quarterly, yearly goals - would be nice to have an overview dashboard that shows progress towards these goals

fixes:
- edit the projets each task is associated with
- save the info when editing a task
- ability to archive completed tasks and projects instead of deleting them
- table view not legible with dark text on navy background
- want to add back in fun background image
- want prettier colored labels for priority levels (#F205B3
#730255
#0460D9
#05AFF2
#05C7F2)
- want flags by project
- add projects for Admin, Research, Grants, Meetings, Job Search, WildDrone, KABR, Postdoc
- want to be able to sort by due date in table view


please work on these updates next: 
clean up the repo and remove unnecessary files
- fixes needed for the UI functionality:
    -  edit the projets each task is associated with
    - save the info when editing a task
    - ability to archive completed tasks and projects instead of deleting them
    - table view not legible with dark text on navy background
    - want to add back in fun background image - /Users/kline.377/project_tracker/trello/photo-1550745165-9bc0b252726f.jpg
    - want prettier colored labels for priority levels and create flags color-coded for each project
     #F205B3
#730255
#0460D9
#05AFF2
#05C7F2 
#730255
#F1BBF2
#0460D9
#05AFF2
#05C7F2
#628EF1
#336ACD
#B0CFFF
#E486EB
#FF41BF


additional features:
- add projects for Admin, Research, Grants, Meetings, Job Search, WildDrone, KABR, Postdoc, SmartWilds, PhD Thesis
- create a goals tracker view for monthly, quartler, and weekly goals; able to associate tasks and projects with these goals and track progress
- want to be able to sort by due date in table view
- ability to forward emails and slack messages to create tasks, have tag with project and type
- add function to save commonly used tags for quick access when creating tasks
- ability to save ideas - backup on github or something, make sure to keep this private
- project dashboard overview with progress bars for each project showing % tasks completed, upcoming deadlines, priority tasks for the week

# Project Management Web Application
This project management web application is designed to help users organize and track their projects and tasks efficiently. It features an interactive Kanban board, table view, task management with attachments, and integration with conference deadlines.

future: publish version for my laboratory to use
need to create a github account for my laboratory and push the code there so that others can contribute and use it


UI fixes and improvements:
 - i dont see the photo as the background - want to have the photo as the background with a dark overlay so its subtle but visible
 - want to see all the projects listed in the table by default when I open the app, not just one project
 - some tasks can be associated with multiple projects - want to be able to select multiple projects when creating/editing a task
 - dont need status badge on the task card since its already in the column header

 The tasks section is not needed, this is captured in the board and table views - please remove this section. 
Please create the same view of the project as project/tracker.csv. i want to be able to filter the project by status and select multiple statuses at once.


 The following features are more complex and would benefit from discussion about requirements:
Goals tracker view - Would you like monthly/quarterly/weekly goals as separate views or integrated into projects?
Email/Slack integration - This requires external API setup and authentication
Common tags function - Would you like a tag system separate from projects?
Ideas/notes backup - Should this be a separate section with its own database table?
Project dashboard overview - Would you like this as a new page or integrated into the existing dashboard?


---
The core fixes and UI improvements are complete! Your app now has:
Better color scheme with your custom colors
Archive instead of delete
Editable project assignments
Improved contrast and readability
Background image
Pre-loaded projects ready to use
Would you like me to continue with any of the remaining features, or would you prefer to test these changes first?



Next steps:
- Email/Slack integration - This requires external API setup and authentication
- create color for each project and use that color for the task border
- add deadlines tracker view

- my goals werent saved - want the weekly goals to be tasks, the monthly to be projects and tasks, and the yearly to be projects with associated tasks and projects, plus free text to add high-level goals not associated with specific projects




What's Been Created
Documentation Files
README.md - Comprehensive public-facing README with features, quick start, badges, and placeholders for screenshots
ROADMAP.md - Detailed feature roadmap with planned versions (1.1, 1.2, 2.0) and community priorities
docs/FAQ.md - Extensive FAQ covering installation, features, troubleshooting, and philosophy
docs/INSTALLATION.md - Platform-specific installation guide for Windows, macOS, and Linux
CONTRIBUTING.md - Contribution guidelines, code style, and community standards
SETUP.md - First-time setup guide for new users
TEMPLATE_SETUP.md - Instructions for YOU on how to publish this to a public GitHub repo
GitHub Templates
.github/ISSUE_TEMPLATE/bug_report.md - Structured bug report template
.github/ISSUE_TEMPLATE/feature_request.md - Feature request template with priority levels
.github/pull_request_template.md - PR template with checklist
Configuration
.env.template - Environment configuration template
LICENSE - MIT License for open source use
docs/screenshots/README.md - Guidelines for adding screenshots
Current Branch Status
You're now on the template branch with all changes committed. Your personal data remains on the main branch.

Next Steps
When you're ready to publish:
Take screenshots - Run npm run setup:student to create demo data, then capture screenshots
Create a new public GitHub repository (e.g., research-project-tracker)
Follow TEMPLATE_SETUP.md - It has step-by-step publishing instructions including:
Replacing YOUR-USERNAME placeholders
Pushing the template branch
Setting up GitHub repository settings
Creating your first release
Switch back to your personal work:

git checkout main
Your template is now completely separate from your personal project tracker and ready for the research community!