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

  // Extract links from description
  const extractLinks = (text) => {
    if (!text) return [];
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const matches = text.match(urlRegex);
    return matches || [];
  };

  const getLinkPreview = (url) => {
    if (url.includes('docs.google.com')) {
      return { icon: '📄', label: 'Google Doc', color: '#4285f4' };
    } else if (url.includes('drive.google.com')) {
      return { icon: '📁', label: 'Google Drive', color: '#4285f4' };
    } else if (url.includes('overleaf.com')) {
      return { icon: '📝', label: 'Overleaf', color: '#46a247' };
    } else if (url.includes('github.com')) {
      return { icon: '🐙', label: 'GitHub', color: '#333' };
    } else if (url.includes('notion.so')) {
      return { icon: '📋', label: 'Notion', color: '#000' };
    } else if (url.includes('figma.com')) {
      return { icon: '🎨', label: 'Figma', color: '#f24e1e' };
    } else if (url.includes('sheets.google.com')) {
      return { icon: '📊', label: 'Google Sheets', color: '#0f9d58' };
    } else if (url.includes('slides.google.com')) {
      return { icon: '📽️', label: 'Google Slides', color: '#f4b400' };
    } else {
      const domain = new URL(url).hostname.replace('www.', '');
      return { icon: '🔗', label: domain, color: '#628EF1' };
    }
  };

  const links = extractLinks(task.description);

  return (
    <div
      onClick={onClick}
      className="bg-dark-card rounded-lg shadow-md border-l-4 p-3 cursor-pointer hover:shadow-lg hover:scale-[1.01] transition-all duration-200 border border-dark-border"
      style={{ borderLeftColor: getBorderColor() }}
    >
      {/* Header: Project tag + Archive button */}
      <div className="flex items-start justify-between mb-2 gap-2">
        {project && (
          <span
            className="inline-block px-2 py-0.5 text-xs font-semibold rounded"
            style={{
              backgroundColor: `${project.color || '#628EF1'}33`,
              color: project.color || '#628EF1',
              border: `1px solid ${project.color || '#628EF1'}`
            }}
          >
            {project.name}
          </span>
        )}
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

      {/* Title */}
      <h3 className="font-semibold text-dark-text-primary mb-2 line-clamp-2 text-sm">
        {task.title}
      </h3>

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {task.tags.map(tag => (
            <span
              key={tag.id}
              className="inline-block px-2 py-0.5 text-xs rounded-full"
              style={{
                backgroundColor: `${tag.color}20`,
                color: tag.color,
                border: `1px solid ${tag.color}`
              }}
            >
              {tag.name}
            </span>
          ))}
        </div>
      )}

      {/* Link Previews */}
      {links.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {links.map((link, idx) => {
            const preview = getLinkPreview(link);
            return (
              <a
                key={idx}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded hover:opacity-80 transition-opacity"
                style={{
                  backgroundColor: `${preview.color}15`,
                  color: preview.color,
                  border: `1px solid ${preview.color}40`
                }}
                title={link}
              >
                <span>{preview.icon}</span>
                <span>{preview.label}</span>
                <span className="text-xs">↗</span>
              </a>
            );
          })}
        </div>
      )}

      {/* Checklist Preview - Compact */}
      {hasChecklist && (
        <div className="mb-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setChecklistExpanded(!checklistExpanded);
            }}
            className="flex items-center gap-1 text-xs text-dark-text-secondary hover:text-dark-text-primary transition-colors"
          >
            <span className={`transform transition-transform ${checklistExpanded ? 'rotate-90' : ''}`}>
              ▶
            </span>
            <span>
              ✓ {completedCount}/{totalCount}
            </span>
          </button>

          {checklistExpanded && (
            <div className="mt-1 space-y-1 pl-4">
              {checklistItems.map((item) => (
                <div key={item.id} className="flex items-start gap-1">
                  <input
                    type="checkbox"
                    checked={item.completed === 1}
                    onChange={(e) => toggleChecklistItem(e, item.id, item.completed)}
                    className="mt-0.5 h-3 w-3 rounded border-dark-border bg-dark-elevated text-blue-500 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  />
                  <span className={`text-xs flex-1 ${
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

      {/* Footer: Due date + Priority */}
      <div className="flex items-center gap-1 flex-wrap text-xs">
        {dueDate && (
          <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded ${
            isOverdue ? 'bg-red-600/20 text-red-400 font-semibold' :
            isDueSoon ? 'bg-orange-600/20 text-orange-400' :
            'bg-dark-elevated text-dark-text-secondary'
          }`}>
            📅 {dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        )}
        {task.priority && (
          <span
            className="px-1.5 py-0.5 rounded text-xs font-medium"
            style={getPriorityBadgeStyle(task.priority)}
          >
            {task.priority === 'critical' ? '⭐' : task.priority === 'high' ? '🔥' : task.priority === 'medium' ? '⚡' : '💡'}
          </span>
        )}
      </div>
    </div>
  );
};
