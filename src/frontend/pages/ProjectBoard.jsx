import React, { useState, useEffect } from 'react';
import { useTasks } from '../hooks/useTasks.js';
import { KanbanColumn } from '../components/KanbanColumn.jsx';
import { TableView } from '../components/TableView.jsx';
import { TaskModal } from '../components/TaskModal.jsx';

export const ProjectBoard = ({ projectId }) => {
  const { tasks, loading, error, loadTasks, createTask, updateTask, deleteTask, moveTask } = useTasks(projectId);
  const [view, setView] = useState('kanban');
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    loadTasks();
  }, [projectId, loadTasks]);

  const handleCreateTask = async () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleSaveTask = async (taskData) => {
    if (selectedTask?.id) {
      await updateTask(selectedTask.id, taskData);
    } else {
      await createTask(taskData);
    }
  };

  const handleDropTask = async (taskId, newStatus) => {
    await moveTask(taskId, newStatus);
  };

  if (loading) {
    return <div className="p-8 text-center">Loading tasks...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">Error: {error}</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="space-x-2">
          <button
            onClick={() => setView('kanban')}
            className={`px-4 py-2 rounded-lg ${view === 'kanban' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            🎯 Board
          </button>
          <button
            onClick={() => setView('table')}
            className={`px-4 py-2 rounded-lg ${view === 'table' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
          >
            📊 Table
          </button>
        </div>
        <button
          onClick={handleCreateTask}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          + New Task
        </button>
      </div>

      {view === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KanbanColumn
            title="To-Do"
            status="todo"
            tasks={tasks}
            onTaskClick={(task) => {
              setSelectedTask(task);
              setIsModalOpen(true);
            }}
            onTaskDelete={deleteTask}
            onDrop={handleDropTask}
          />
          <KanbanColumn
            title="Waiting"
            status="waiting"
            tasks={tasks}
            onTaskClick={(task) => {
              setSelectedTask(task);
              setIsModalOpen(true);
            }}
            onTaskDelete={deleteTask}
            onDrop={handleDropTask}
          />
          <KanbanColumn
            title="Pending"
            status="pending"
            tasks={tasks}
            onTaskClick={(task) => {
              setSelectedTask(task);
              setIsModalOpen(true);
            }}
            onTaskDelete={deleteTask}
            onDrop={handleDropTask}
          />
          <KanbanColumn
            title="Done"
            status="done"
            tasks={tasks}
            onTaskClick={(task) => {
              setSelectedTask(task);
              setIsModalOpen(true);
            }}
            onTaskDelete={deleteTask}
            onDrop={handleDropTask}
          />
        </div>
      ) : (
        <TableView
          tasks={tasks}
          onTaskClick={(task) => {
            setSelectedTask(task);
            setIsModalOpen(true);
          }}
          onTaskDelete={deleteTask}
          onStatusChange={moveTask}
          filters={filters}
          onFilterChange={setFilters}
        />
      )}

      <TaskModal
        task={selectedTask}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
      />
    </div>
  );
};
