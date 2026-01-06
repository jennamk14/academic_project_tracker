import { useState, useEffect } from 'react';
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
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-dark-text-secondary">Loading tasks...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-red-400">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-dark-bg">
      {/* Controls */}
      <div className="px-8 py-4 bg-dark-surface border-b border-dark-border flex justify-between items-center">
        <div className="flex gap-2">
          <button
            onClick={() => setView('kanban')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              view === 'kanban'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            🎯 Board
          </button>
          <button
            onClick={() => setView('table')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              view === 'table'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            📊 Table
          </button>
        </div>
        <button
          onClick={handleCreateTask}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors shadow-md"
        >
          + New Task
        </button>
      </div>

      {/* Kanban or Table View */}
      {view === 'kanban' ? (
        <div className="flex-1 overflow-x-auto overflow-y-hidden">
          <div className="h-full flex gap-4 p-6 min-w-max">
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
        </div>
      ) : (
        <div className="flex-1 overflow-auto p-6">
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
        </div>
      )}

      <TaskModal
        task={selectedTask}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        currentProjectId={projectId}
      />
    </div>
  );
};
