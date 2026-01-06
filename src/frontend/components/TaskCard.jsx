import { priorityColors } from '../utils/colors.js';

export const TaskCard = ({ task, onClick, onDelete, isCompact = false }) => {
  const getPriorityBorderColor = (priority) => {
    return priorityColors[priority]?.bg || '#628EF1';
  };

  const getPriorityBadgeStyle = (priority) => {
    const color = priorityColors[priority];
    if (!color) return {};
    return {
      backgroundColor: `${color.bg}33`,
      color: color.bg
    };
  };

  const dueDate = task.due_date ? new Date(task.due_date) : null;
  const isOverdue = dueDate && dueDate < new Date();
  const isDueSoon = dueDate && (dueDate - new Date()) < 7 * 24 * 60 * 60 * 1000;

  return (
    <div
      onClick={onClick}
      className="bg-dark-card rounded-lg shadow-md border-l-4 p-4 cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all duration-200 border border-dark-border"
      style={{ borderLeftColor: getPriorityBorderColor(task.priority) }}
    >
      {/* Category tag */}
      {!isCompact && task.category && (
        <div className="mb-2">
          <span
            className="inline-block px-2.5 py-1 text-xs font-semibold rounded text-white"
            style={{ backgroundColor: task.category.color || '#666' }}
          >
            {task.category.name}
          </span>
        </div>
      )}

      {!isCompact && (
        <div className="flex justify-end items-start mb-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(task.id);
            }}
            className="text-dark-text-muted hover:text-yellow-400 text-sm transition-colors"
            title="Archive task"
          >
            📦
          </button>
        </div>
      )}

      <h3 className="font-semibold text-dark-text-primary mb-2 line-clamp-2">
        {task.title}
      </h3>

      {task.description && !isCompact && (
        <p className="text-sm text-dark-text-secondary mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center gap-2 flex-wrap text-xs mt-3">
        {dueDate && (
          <span className={`flex items-center gap-1 px-2 py-1 rounded ${
            isOverdue ? 'bg-red-600/20 text-red-400 font-semibold' :
            isDueSoon ? 'bg-orange-600/20 text-orange-400' :
            'bg-dark-elevated text-dark-text-secondary'
          }`}>
            📅 {dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            {isOverdue && ' (Overdue!)'}
          </span>
        )}
        {task.priority && (
          <span
            className="px-2 py-1 rounded text-xs font-medium"
            style={getPriorityBadgeStyle(task.priority)}
          >
            {task.priority === 'critical' ? '⭐' : task.priority === 'high' ? '🔥' : task.priority === 'medium' ? '⚡' : '💡'}
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
        )}
      </div>
    </div>
  );
};
