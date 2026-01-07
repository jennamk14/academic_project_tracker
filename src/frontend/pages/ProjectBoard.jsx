import { useState, useEffect } from 'react';
import { tasksApi, projectsApi, tagsApi } from '../utils/api.js';
import { KanbanColumn } from '../components/KanbanColumn.jsx';
import { TableView } from '../components/TableView.jsx';
import { TaskModal } from '../components/TaskModal.jsx';

export const ProjectBoard = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('kanban');
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({});
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);

  const loadProjects = async () => {
    try {
      const response = await projectsApi.getAll();
      setProjects(response.data.filter(p => !p.archived));
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  const loadAllTasks = async () => {
    setLoading(true);
    try {
      // Load tasks from all selected projects
      const allTasks = [];
      for (const projectId of selectedProjects) {
        const response = await tasksApi.getByProject(projectId);
        const tasksWithProject = await Promise.all(
          response.data.map(async (task) => {
            const tagsRes = await tagsApi.getByTask(task.id);
            return {
              ...task,
              project: projects.find(p => p.id === projectId),
              tags: tagsRes.data || []
            };
          })
        );
        allTasks.push(...tasksWithProject);
      }
      setTasks(allTasks.filter(t => !t.archived));
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const handleSaveTask = async (taskData) => {
    try {
      let savedTask;
      const isNewTask = !selectedTask?.id;

      if (selectedTask?.id) {
        savedTask = await tasksApi.update(selectedTask.id, taskData);
      } else {
        savedTask = await tasksApi.create(taskData);
      }
      await loadAllTasks();

      // If this was a new task, reopen the modal with the created task so tags can be added
      if (isNewTask && savedTask?.data) {
        setTimeout(() => {
          setSelectedTask(savedTask.data);
          setIsModalOpen(true);
        }, 100);
      }

      return savedTask?.data || savedTask;
    } catch (error) {
      console.error('Failed to save task:', error);
      return null;
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await tasksApi.archive(taskId);
      await loadAllTasks();
    } catch (error) {
      console.error('Failed to archive task:', error);
    }
  };

  const handleDropTask = async (taskId, newStatus) => {
    try {
      await tasksApi.updateStatus(taskId, newStatus);
      await loadAllTasks();
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  const handleMoveTask = async (taskId, newStatus) => {
    // Used by the TableView to move tasks between statuses
    await handleDropTask(taskId, newStatus);
  };

  const toggleProjectFilter = (projectId) => {
    setSelectedProjects(prev =>
      prev.includes(projectId)
        ? prev.filter(id => id !== projectId)
        : [...prev, projectId]
    );
  };

  const selectAllProjects = () => {
    setSelectedProjects(projects.map(p => p.id));
  };

  const deselectAllProjects = () => {
    setSelectedProjects([]);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (projects.length > 0) {
      // Select all non-archived projects by default
      const activeProjectIds = projects.filter(p => !p.archived).map(p => p.id);
      setSelectedProjects(activeProjectIds);
    }
  }, [projects]);

  useEffect(() => {
    if (selectedProjects.length > 0) {
      loadAllTasks();
    }
  }, [selectedProjects]);

  // Note: all hooks must be declared before any early returns

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!filterDropdownOpen) return;
      const target = e.target;
      // Guard: only Elements have closest()
      if (target && typeof target.closest === 'function') {
        if (!target.closest('[data-dropdown]')) {
          setFilterDropdownOpen(false);
        }
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [filterDropdownOpen]);

  // Early returns AFTER hooks
  if (loading && tasks.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-dark-text-secondary">Loading tasks...</div>
      </div>
    );
  }

  if (selectedProjects.length === 0 && !loading) {
    return (
      <div className="flex flex-col h-full bg-dark-bg">
        <div className="px-8 py-6 bg-dark-surface border-b border-dark-border">
          <h2 className="text-3xl font-bold text-dark-text-primary mb-2">
            Research Projects Kanban
          </h2>
        </div>
        <div className="flex items-center justify-center flex-1">
          <div className="text-dark-text-secondary text-center">
            <p>No projects available or all projects are archived.</p>
            <p className="text-sm mt-2">Total projects: {projects.length}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-dark-bg">
      {/* Header */}
      <div className="px-8 py-6 bg-dark-surface border-b border-dark-border flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-dark-text-primary mb-2">
            Research Projects Kanban
          </h2>
          <p className="text-sm text-dark-text-secondary">
            Research project tasks — {tasks.length} task{tasks.length !== 1 ? 's' : ''} across {selectedProjects.length} project{selectedProjects.length !== 1 ? 's' : ''}
          </p>
          <p className="text-xs text-dark-text-muted mt-1">
            Board and table views show tasks from selected research projects (not the project detail view).
          </p>
        </div>

        {/* Project Filter Dropdown */}
        <div className="relative" data-dropdown>
          <button
            onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
            className="px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary hover:bg-dark-border transition-colors flex items-center gap-2 whitespace-nowrap"
            data-dropdown
          >
            <span>🔍 {selectedProjects.length}/{projects.length} Projects</span>
            <span className={`transition-transform ${filterDropdownOpen ? 'rotate-180' : ''}`}>▼</span>
          </button>

          {filterDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-dark-elevated border border-dark-border rounded-lg shadow-xl z-50" data-dropdown>
              <div className="p-3 border-b border-dark-border flex gap-2">
                <button
                  onClick={selectAllProjects}
                  className="flex-1 text-xs px-2 py-1 bg-dark-bg border border-dark-border rounded hover:bg-dark-border transition-colors text-dark-text-secondary"
                  data-dropdown
                >
                  Select All
                </button>
                <button
                  onClick={deselectAllProjects}
                  className="flex-1 text-xs px-2 py-1 bg-dark-bg border border-dark-border rounded hover:bg-dark-border transition-colors text-dark-text-secondary"
                  data-dropdown
                >
                  Clear
                </button>
              </div>
              <div className="max-h-64 overflow-y-auto" data-dropdown>
                {projects.map(project => (
                  <label
                    key={project.id}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-dark-bg cursor-pointer transition-colors border-b border-dark-border last:border-b-0"
                    data-dropdown
                  >
                    <input
                      type="checkbox"
                      checked={selectedProjects.includes(project.id)}
                      onChange={() => toggleProjectFilter(project.id)}
                      className="w-4 h-4 rounded border-dark-border"
                      style={{ accentColor: project.color || '#3b82f6' }}
                      data-dropdown
                    />
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: project.color || '#3b82f6' }}
                      data-dropdown
                    />
                    <span className="text-sm text-dark-text-primary flex-1" data-dropdown>
                      {project.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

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
            {tasks.length === 0 && !loading && (
              <div className="w-full flex items-center justify-center">
                <div className="text-dark-text-muted bg-dark-elevated border border-dark-border rounded-lg px-4 py-3">
                  No tasks found for selected projects.
                </div>
              </div>
            )}
            <KanbanColumn
              title="To-Do"
              status="todo"
              tasks={tasks}
              projects={projects}
              onTaskClick={(task) => {
                setSelectedTask(task);
                setIsModalOpen(true);
              }}
              onTaskDelete={handleDeleteTask}
              onDrop={handleDropTask}
            />
            <KanbanColumn
              title="Waiting"
              status="waiting"
              tasks={tasks}
              projects={projects}
              onTaskClick={(task) => {
                setSelectedTask(task);
                setIsModalOpen(true);
              }}
              onTaskDelete={handleDeleteTask}
              onDrop={handleDropTask}
            />
            <KanbanColumn
              title="Pending"
              status="pending"
              tasks={tasks}
              projects={projects}
              onTaskClick={(task) => {
                setSelectedTask(task);
                setIsModalOpen(true);
              }}
              onTaskDelete={handleDeleteTask}
              onDrop={handleDropTask}
            />
            <KanbanColumn
              title="Done"
              status="done"
              tasks={tasks}
              projects={projects}
              onTaskClick={(task) => {
                setSelectedTask(task);
                setIsModalOpen(true);
              }}
              onTaskDelete={handleDeleteTask}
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
            onTaskDelete={handleDeleteTask}
            onStatusChange={handleMoveTask}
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
        currentProjectId={null}
      />
    </div>
  );
};
