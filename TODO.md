Requirements for project management website

1. want it to be interactive, hosted on the web
2. trello board with columns for to-do, waiting, pending, done;
3. want to be able to switch between trello board and table view
4. for each card, want to be able to update due dates, have attachments, color-code tasks based on preset categories
5. forward items from my email and slack
6. integrate with my list of conferences 
7. link to google drive and overleaf 
8. project tracker with interactive deadlines, dropdown filters for each column, see xlsx file, want interactive version of this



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