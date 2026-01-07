import React, { useState, useEffect, useRef } from 'react';
import { TaskCard } from './TaskCard.jsx';
import { statusColors } from '../utils/colors.js';

export const TableView = ({ tasks, onTaskClick, onTaskDelete, onStatusChange, filters, onFilterChange, highlightedTaskId }) => {
  const [sortColumn, setSortColumn] = useState('due_date');
  const [sortOrder, setSortOrder] = useState('asc');
  const highlightedRowRef = useRef(null);

  // Scroll to highlighted row when highlightedTaskId changes
  useEffect(() => {
    if (highlightedTaskId && highlightedRowRef.current) {
      highlightedRowRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [highlightedTaskId, tasks]);

  const statuses = ['todo', 'waiting', 'pending', 'done'];
  const priorities = ['low', 'medium', 'high', 'critical'];

  // Collect unique tags from tasks for filtering
  const allTags = Array.from(
    new Map(
      tasks
        .flatMap(t => t.tags || [])
        .map(tag => [tag.id, tag])
    ).values()
  );

  let displayTasks = [...tasks];

  // Apply filters
  if (filters.status && filters.status !== 'all') {
    displayTasks = displayTasks.filter(t => t.status === filters.status);
  }
  if (filters.priority && filters.priority !== 'all') {
    displayTasks = displayTasks.filter(t => t.priority === filters.priority);
  }

  if (filters.tags && filters.tags.length > 0) {
    displayTasks = displayTasks.filter(t => {
      const taskTagIds = (t.tags || []).map(tag => tag.id);
      return filters.tags.every(tagId => taskTagIds.includes(tagId));
    });
  }

  // Sort
  displayTasks.sort((a, b) => {
    let aVal = a[sortColumn];
    let bVal = b[sortColumn];

    if (sortColumn === 'due_date') {
      aVal = aVal ? new Date(aVal).getTime() : Infinity;
      bVal = bVal ? new Date(bVal).getTime() : Infinity;
    }

    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortOrder('asc');
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xl font-semibold text-dark-text-primary">Tasks</h3>
        <p className="text-sm text-dark-text-muted">Research project tasks with projects and tags</p>
      </div>

      <div className="flex gap-4 flex-wrap">
        <select
          value={filters.status || 'all'}
          onChange={(e) => onFilterChange({ ...filters, status: e.target.value || undefined })}
          className="px-3 py-2 bg-dark-elevated border border-dark-border rounded-lg text-sm text-dark-text-primary"
        >
          <option value="all">All Statuses</option>
          {statuses.map(s => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>

        <select
          value={filters.priority || 'all'}
          onChange={(e) => onFilterChange({ ...filters, priority: e.target.value || undefined })}
          className="px-3 py-2 bg-dark-elevated border border-dark-border rounded-lg text-sm text-dark-text-primary"
        >
          <option value="all">All Priorities</option>
          {priorities.map(p => (
            <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
          ))}
        </select>

        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-dark-text-muted">Tags:</span>
            {allTags.map(tag => {
              const active = filters.tags?.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  onClick={() => {
                    const current = new Set(filters.tags || []);
                    if (active) current.delete(tag.id); else current.add(tag.id);
                    const next = Array.from(current);
                    onFilterChange({ ...filters, tags: next.length ? next : undefined });
                  }}
                  className={`px-2 py-1 rounded text-xs font-semibold border transition-colors ${active ? 'bg-dark-elevated' : 'bg-dark-bg opacity-80 hover:opacity-100'}`}
                  style={{
                    color: tag.color || '#628EF1',
                    borderColor: tag.color || '#628EF1'
                  }}
                >
                  {tag.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-dark-elevated border-b border-dark-border">
              <th className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold" onClick={() => handleSort('title')}>
                Title {sortColumn === 'title' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left text-dark-text-primary font-semibold">Project</th>
              <th className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold" onClick={() => handleSort('status')}>
                Status {sortColumn === 'status' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold" onClick={() => handleSort('priority')}>
                Priority {sortColumn === 'priority' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold" onClick={() => handleSort('due_date')}>
                Due Date {sortColumn === 'due_date' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left text-dark-text-primary font-semibold">Tags</th>
              <th className="px-4 py-3 text-left text-dark-text-primary font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayTasks.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-4 py-8 text-center text-dark-text-muted">
                  No tasks match the selected filters
                </td>
              </tr>
            ) : (
              displayTasks.map(task => {
                const dueDate = task.due_date ? new Date(task.due_date) : null;
                const isHighlighted = task.id === highlightedTaskId;

                return (
                  <tr
                    key={task.id}
                    ref={isHighlighted ? highlightedRowRef : null}
                    className={`border-b border-dark-border hover:bg-dark-elevated cursor-pointer transition-all ${
                      isHighlighted ? 'bg-blue-600/20 ring-2 ring-blue-500/50' : ''
                    }`}
                    onClick={() => onTaskClick?.(task)}
                  >
                    <td className="px-4 py-3 font-semibold text-dark-text-primary">{task.title}</td>
                    <td className="px-4 py-3 text-sm text-dark-text-secondary">
                      {task.project?.name || '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="text-xs font-semibold px-2 py-1 rounded text-white"
                        style={{ backgroundColor: statusColors[task.status]?.bg || '#336ACD' }}
                      >
                        {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span className="inline-flex items-center gap-1">
                        <span>
                          {task.priority === 'critical' ? '⭐' : task.priority === 'high' ? '🔥' : task.priority === 'medium' ? '⚡' : '💡'}
                        </span>
                        <span className="text-dark-text-secondary capitalize">{task.priority}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-dark-text-secondary">
                      {dueDate ? dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '-'}
                    </td>
                    <td className="px-4 py-3 text-sm text-dark-text-secondary">
                      {task.tags && task.tags.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {task.tags.map(tag => (
                            <span
                              key={tag.id}
                              className="px-2 py-1 rounded text-xs font-semibold"
                              style={{
                                backgroundColor: `${tag.color || '#628EF1'}33`,
                                color: tag.color || '#628EF1',
                                border: `1px solid ${tag.color || '#628EF1'}`
                              }}
                            >
                              {tag.name}
                            </span>
                          ))}
                        </div>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onTaskDelete?.(task.id);
                        }}
                        className="text-yellow-500 hover:text-yellow-400 font-medium transition-colors"
                      >
                        Archive
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
