import React, { useState, useEffect } from 'react';
import { projectsApi, tasksApi } from '../utils/api.js';
import { linkifyText } from '../utils/linkify.jsx';

export const ProjectEditModal = ({ project, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState(project || {});
  const [projectTasks, setProjectTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [creatingTask, setCreatingTask] = useState(false);

  useEffect(() => {
    if (isOpen && project) {
      setFormData(project);
      loadProjectTasks();
      // Set selected task from next_steps if it's a task ID
      if (project.next_steps && project.next_steps.length === 36) {
        setSelectedTaskId(project.next_steps);
      }
    }
  }, [project, isOpen]);

  const loadProjectTasks = async () => {
    if (!project?.id) return;
    setLoadingTasks(true);
    try {
      const response = await tasksApi.getByProject(project.id);
      setProjectTasks(response.data || []);
    } catch (error) {
      console.error('Failed to load project tasks:', error);
    } finally {
      setLoadingTasks(false);
    }
  };

  if (!isOpen || !project) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStepChange = (e) => {
    const value = e.target.value;
    setSelectedTaskId(value);
    setFormData(prev => ({ ...prev, next_steps: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave?.(formData);
    onClose();
  };

  const handleArchive = async () => {
    if (!window.confirm('Archive this project? It will be hidden from default views.')) return;
    try {
      await projectsApi.update(project.id, { archived: 1 });
      onSave?.({ ...formData, archived: 1 });
      onClose();
    } catch (error) {
      console.error('Failed to archive project:', error);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !project?.id) return;

    setCreatingTask(true);
    try {
      await tasksApi.create({
        title: newTaskTitle,
        project_id: project.id,
        status: 'todo',
        priority: 'medium'
      });
      setNewTaskTitle('');
      await loadProjectTasks();
    } catch (error) {
      console.error('Failed to create task:', error);
    } finally {
      setCreatingTask(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Archive this task?')) return;

    try {
      await tasksApi.archive(taskId);
      await loadProjectTasks();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const getTaskStatus = (status) => {
    const statusColors = {
      'todo': 'bg-gray-500/20 text-gray-400',
      'waiting': 'bg-yellow-500/20 text-yellow-400',
      'pending': 'bg-blue-500/20 text-blue-400',
      'done': 'bg-green-500/20 text-green-400'
    };
    return statusColors[status] || 'bg-gray-500/20 text-gray-400';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-dark-surface rounded-lg shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-dark-border sticky top-0 bg-dark-surface z-10">
          <h2 className="text-2xl font-bold text-dark-text-primary">
            Edit Project
          </h2>
          <button
            onClick={onClose}
            className="text-dark-text-muted hover:text-dark-text-primary text-2xl"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Project Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name || ''}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description || ''}
                onChange={handleChange}
                rows="3"
                placeholder="Add project description, links to docs, etc..."
                className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              {formData.description && (
                <div className="mt-2 p-3 bg-dark-elevated rounded-lg text-sm text-dark-text-secondary">
                  <div className="font-medium mb-1">Preview:</div>
                  <div className="space-y-1">{linkifyText(formData.description)}</div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status || 'ideation'}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="ideation">Ideation</option>
                  <option value="in-progress">In Progress</option>
                  <option value="writing">Writing</option>
                  <option value="under-review">Under Review</option>
                  <option value="published">Published</option>
                  <option value="completed">Completed</option>
                  <option value="on-hold">On Hold</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Priority (0-4)
                </label>
                <input
                  type="number"
                  name="priority"
                  min="0"
                  max="4"
                  value={formData.priority ?? 3}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Project Type
                </label>
                <input
                  type="text"
                  name="project_type"
                  value={formData.project_type || ''}
                  onChange={handleChange}
                  placeholder="Research, Grant, Admin, etc."
                  className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Venue
                </label>
                <input
                  type="text"
                  name="venue"
                  value={formData.venue || ''}
                  onChange={handleChange}
                  placeholder="Conference, Journal, etc."
                  className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Due Date
              </label>
              <input
                type="datetime-local"
                name="due_date"
                value={formData.due_date ? new Date(formData.due_date).toISOString().slice(0, 16) : ''}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Next Step (Link to Task)
              </label>
              <select
                name="next_steps"
                value={selectedTaskId || ''}
                onChange={handleNextStepChange}
                className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">No linked task</option>
                {projectTasks.filter(t => !t.archived).map(task => (
                  <option key={task.id} value={task.id}>
                    {task.title} ({task.status})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Collaborators
              </label>
              <input
                type="text"
                name="collaborators"
                value={formData.collaborators || ''}
                onChange={handleChange}
                placeholder="Names of collaborators"
                className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Paper Link
              </label>
              <input
                type="url"
                name="paper_link"
                value={formData.paper_link || ''}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Color
              </label>
              <input
                type="color"
                name="color"
                value={formData.color || '#3b82f6'}
                onChange={handleChange}
                className="w-full h-12 border border-dark-border rounded-lg cursor-pointer bg-dark-elevated"
              />
            </div>
          </div>

          {/* Associated Tasks Section */}
          <div className="border-t border-dark-border pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-dark-text-primary">
                Associated Tasks ({projectTasks.filter(t => !t.archived).length})
              </h3>
            </div>

            {/* Add New Task */}
            <form onSubmit={handleCreateTask} className="mb-4 flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Add new task..."
                className="flex-1 px-3 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary placeholder-dark-text-muted focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                disabled={creatingTask || !newTaskTitle.trim()}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {creatingTask ? '...' : '+ Add Task'}
              </button>
            </form>

            {/* Tasks List */}
            {loadingTasks ? (
              <div className="text-dark-text-muted text-center py-4">Loading tasks...</div>
            ) : projectTasks.length === 0 ? (
              <div className="text-dark-text-muted text-center py-4">No tasks yet</div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {projectTasks.filter(t => !t.archived).map(task => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 bg-dark-elevated rounded-lg border border-dark-border hover:border-blue-500/50 transition-colors group"
                  >
                    <div className="flex-1">
                      <div className="font-medium text-dark-text-primary">{task.title}</div>
                      {task.description && (
                        <div className="text-sm text-dark-text-muted line-clamp-1">{task.description}</div>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getTaskStatus(task.status)}`}>
                        {task.status}
                      </span>
                      {task.due_date && (
                        <span className="text-xs text-dark-text-muted">
                          {new Date(task.due_date).toLocaleDateString()}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteTask(task.id)}
                        className="ml-2 px-2 py-1 text-yellow-400 hover:text-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Archive task"
                      >
                        📦
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-6 border-t border-dark-border">
            <button
              type="button"
              onClick={handleArchive}
              className="px-4 py-2 text-yellow-400 border border-yellow-600/30 rounded-lg hover:bg-yellow-600/10 transition-colors"
            >
              📦 Archive Project
            </button>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 text-dark-text-primary border border-dark-border rounded-lg hover:bg-dark-elevated transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
