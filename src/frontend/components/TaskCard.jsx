import React from 'react';

export const TaskCard = ({ task, onClick, onDelete, isCompact = false }) => {
  const priorityColors = {
    low: 'border-blue-500',
    medium: 'border-yellow-500',
    high: 'border-orange-500',
    critical: 'border-red-500'
  };

  const statusBadge = {
    todo: 'bg-gray-500',
    waiting: 'bg-blue-500',
    pending: 'bg-yellow-500',
    done: 'bg-green-500'
  };

  const dueDate = task.due_date ? new Date(task.due_date) : null;
  const isOverdue = dueDate && dueDate < new Date();
  const isDueSoon = dueDate && (dueDate - new Date()) < 7 * 24 * 60 * 60 * 1000;

  return (
    <div
      onClick={onClick}
      className={`
        bg-white rounded-lg border-l-4 p-4 cursor-pointer
        hover:shadow-md transition-shadow
        ${priorityColors[task.priority] || 'border-gray-400'}
        ${task.color ? `border-t-4` : ''}
      `}
      style={task.color ? { borderTopColor: task.color } : {}}
    >
      {!isCompact && (
        <div className="flex justify-between items-start mb-2">
          <span className={`text-xs font-semibold px-2 py-1 rounded text-white ${statusBadge[task.status]}`}>
            {task.status.toUpperCase()}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(task.id);
            }}
            className="text-gray-400 hover:text-red-500 text-sm"
          >
            ✕
          </button>
        </div>
      )}

      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
        {task.title}
      </h3>

      {task.description && !isCompact && (
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
        <div className="flex items-center gap-2">
          {dueDate && (
            <span className={`${isOverdue ? 'text-red-500 font-semibold' : isDueSoon ? 'text-orange-500' : ''}`}>
              📅 {dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
