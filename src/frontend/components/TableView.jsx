import React, { useState } from 'react';
import { TaskCard } from './TaskCard.jsx';
import { statusColors } from '../utils/colors.js';

export const TableView = ({ tasks, onTaskClick, onTaskDelete, onStatusChange, filters, onFilterChange }) => {
  const [sortColumn, setSortColumn] = useState('due_date');
  const [sortOrder, setSortOrder] = useState('asc');

  const statuses = ['todo', 'waiting', 'pending', 'done'];
  const priorities = ['low', 'medium', 'high', 'critical'];

  let displayTasks = [...tasks];

  // Apply filters
  if (filters.status && filters.status !== 'all') {
    displayTasks = displayTasks.filter(t => t.status === filters.status);
  }
  if (filters.priority && filters.priority !== 'all') {
    displayTasks = displayTasks.filter(t => t.priority === filters.priority);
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
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-dark-elevated border-b border-dark-border">
              <th className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold" onClick={() => handleSort('title')}>
                Title {sortColumn === 'title' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold" onClick={() => handleSort('status')}>
                Status {sortColumn === 'status' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold" onClick={() => handleSort('priority')}>
                Priority {sortColumn === 'priority' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold" onClick={() => handleSort('due_date')}>
                Due Date {sortColumn === 'due_date' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-3 text-left text-dark-text-primary font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayTasks.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-dark-text-muted">
                  No tasks match the selected filters
                </td>
              </tr>
            ) : (
              displayTasks.map(task => {
                const dueDate = task.due_date ? new Date(task.due_date) : null;
                return (
                  <tr
                    key={task.id}
                    className="border-b border-dark-border hover:bg-dark-elevated cursor-pointer transition-colors"
                    onClick={() => onTaskClick?.(task)}
                  >
                    <td className="px-4 py-3 font-semibold text-dark-text-primary">{task.title}</td>
                    <td className="px-4 py-3">
                      <span
                        className="text-xs font-semibold px-2 py-1 rounded text-white"
                        style={{ backgroundColor: statusColors[task.status]?.bg || '#336ACD' }}
                      >
                        {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-dark-text-secondary capitalize">{task.priority}</td>
                    <td className="px-4 py-3 text-sm text-dark-text-secondary">
                      {dueDate ? dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '-'}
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
