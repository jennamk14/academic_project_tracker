import React from 'react';

export const KanbanColumn = ({ title, status, tasks, onTaskClick, onTaskDelete, onDrop }) => {
  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-gray-50');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('bg-gray-50');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('bg-gray-50');
    const taskId = e.dataTransfer.getData('taskId');
    onDrop?.(taskId, status);
  };

  const columnTasks = tasks.filter(t => t.status === status);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="bg-white rounded-lg border border-gray-200 flex flex-col h-full min-h-96"
    >
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
        <h2 className="font-semibold text-gray-800">
          {title}
          <span className="ml-2 text-sm text-gray-500 font-normal">
            ({columnTasks.length})
          </span>
        </h2>
      </div>

      <div className="flex-1 p-3 overflow-y-auto space-y-2">
        {columnTasks.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-8">No tasks</p>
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
                onDelete={onTaskDelete}
                isCompact={true}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

import { TaskCard } from './TaskCard.jsx';
