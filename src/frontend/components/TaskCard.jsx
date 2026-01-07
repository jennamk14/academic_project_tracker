import { priorityColors } from '../utils/colors.js';
import { useState, useEffect } from 'react';
import { checklistApi } from '../utils/api.js';

export const TaskCard = ({ task, project, onClick, onDelete, isCompact = false }) => {
  const [checklistItems, setChecklistItems] = useState([]);
  const [checklistExpanded, setChecklistExpanded] = useState(false);

  useEffect(() => {
    if (task?.id && !isCompact) {
      loadChecklist();
    }
  }, [task?.id, isCompact]);

  const loadChecklist = async () => {
    try {
      const response = await checklistApi.getByTask(task.id);
      setChecklistItems(response.data || []);
    } catch (error) {
      console.error('Failed to load checklist:', error);
    }
  };
  
  // Use project color for border, fallback to priority color
  const getBorderColor = () => {
    if (project?.color) {
      return project.color;
    }
    return priorityColors[task.priority]?.bg || '#628EF1';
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

  const completedCount = checklistItems.filter(item => item.completed).length;
  const totalCount = checklistItems.length;
  const hasChecklist = totalCount > 0;

  const toggleChecklistItem = async (e, itemId, currentCompleted) => {
    e.stopPropagation();
    try {
      await checklistApi.update(itemId, { completed: currentCompleted ? 0 : 1 });
      await loadChecklist();
    } catch (error) {
      console.error('Failed to toggle checklist item:', error);
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-dark-card rounded-lg shadow-md border-l-4 p-4 cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all duration-200 border border-dark-border"
      style={{ borderLeftColor: getBorderColor() }}
    >
      {/* Project tag (if project provided) */}
      {!isCompact && project && (
        <div className="mb-2">
          <span
            className="inline-block px-2.5 py-1 text-xs font-semibold rounded-md"
            style={{ 
              backgroundColor: `${project.color || '#628EF1'}33`,
              color: project.color || '#628EF1',
              border: `1px solid ${project.color || '#628EF1'}`
            }}
          >
            {project.name}
          </span>
        </div>
      )}
      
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

      {/* Checklist Preview */}
      {!isCompact && hasChecklist && (
        <div className="mb-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setChecklistExpanded(!checklistExpanded);
            }}
            className="flex items-center gap-2 text-sm text-dark-text-secondary hover:text-dark-text-primary transition-colors"
          >
            <span className={`transform transition-transform ${checklistExpanded ? 'rotate-90' : ''}`}>
              ▶
            </span>
            <span className="font-medium">
              ✓ {completedCount}/{totalCount} tasks completed
            </span>
          </button>
          
          {checklistExpanded && (
            <div className="mt-2 space-y-1.5 pl-6">
              {checklistItems.map((item) => (
                <div key={item.id} className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={item.completed === 1}
                    onChange={(e) => toggleChecklistItem(e, item.id, item.completed)}
                    className="mt-1 h-4 w-4 rounded border-dark-border bg-dark-elevated text-blue-500 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  />
                  <span className={`text-sm flex-1 ${
                    item.completed ? 'line-through text-dark-text-muted' : 'text-dark-text-secondary'
                  }`}>
                    {item.content}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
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
