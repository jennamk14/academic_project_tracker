import { TaskCard } from './TaskCard.jsx';

export const KanbanColumn = ({ title, status, tasks, projects, onTaskClick, onTaskDelete, onDrop }) => {
  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-dark-elevated');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('bg-dark-elevated');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-dark-elevated');
    const taskId = e.dataTransfer.getData('taskId');
    onDrop?.(taskId, status);
  };

  const columnTasks = tasks.filter(t => t.status === status);

  // Create a lookup map for projects
  const projectsMap = projects.reduce((acc, project) => {
    acc[project.id] = project;
    return acc;
  }, {});

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="min-w-80 max-w-96 flex-shrink-0 bg-dark-surface rounded-lg border border-dark-border flex flex-col h-full"
    >
      <div className="bg-dark-elevated px-4 py-3 border-b border-dark-border rounded-t-lg">
        <h2 className="font-semibold text-dark-text-primary">
          {title}
          <span className="ml-2 text-sm text-dark-text-muted font-normal">
            ({columnTasks.length})
          </span>
        </h2>
      </div>

      <div className="flex-1 p-3 overflow-y-auto space-y-3">
        {columnTasks.length === 0 ? (
          <p className="text-center text-dark-text-muted text-sm py-8">No tasks</p>
        ) : (
          columnTasks.map(task => (
            <div
              key={task.id}
              draggable
              onDragStart={(e) => e.dataTransfer.setData('taskId', task.id)}
              onClick={() => onTaskClick?.(task)}
              className="cursor-grab active:cursor-grabbing"
            >
              <TaskCard
                task={task}
                project={projectsMap[task.project_id]}
                onClick={() => onTaskClick?.(task)}
                onDelete={() => onTaskDelete?.(task.id)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};
