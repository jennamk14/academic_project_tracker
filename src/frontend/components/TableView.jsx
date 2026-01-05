import React, { useState } from 'react';
import { TaskCard } from './TaskCard.jsx';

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
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
        >
          <option value="all">All Statuses</option>
          {statuses.map(s => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>

        <select
          value={filters.priority || 'all'}
          onChange={(e) => onFilterChange({ ...filters, priority: e.target.value || undefined })}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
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
            <tr className="bg-gray-100 border-b border-gray-300">
              <th className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200" onClick={() => handleSort('title')}>
                Title {sortColumn === 'title' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200" onClick={() => handleSort('status')}>
                Status {sortColumn === 'status' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200" onClick={() => handleSort('priority')}>
                Priority {sortColumn === 'priority' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200" onClick={() => handleSort('due_date')}>
                Due Date {sortColumn === 'due_date' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayTasks.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-4 py-8 text-center text-gray-400">
                  No tasks match the selected filters
                </td>
              </tr>
            ) : (
              displayTasks.map(task => {
                const dueDate = task.due_date ? new Date(task.due_date) : null;
                return (
                  <tr
                    key={task.id}
                    className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer"
                    onClick={() => onTaskClick?.(task)}
                  >
                    <td className="px-4 py-3 font-semibold text-gray-800">{task.title}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-1 rounded text-white ${
                        task.status === 'todo' ? 'bg-gray-500' :
                        task.status === 'waiting' ? 'bg-blue-500' :
                        task.status === 'pending' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`}>
                        {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm">{task.priority}</td>
                    <td className="px-4 py-3 text-sm">
                      {dueDate ? dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '-'}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onTaskDelete?.(task.id);
                        }}
                        className="text-red-500 hover:text-red-700"
                      >
                        Delete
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
