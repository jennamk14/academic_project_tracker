import React, { useState, useEffect } from 'react';
import { projectsApi, checklistApi } from '../utils/api.js';
import { linkifyText } from '../utils/linkify.jsx';
import { TagEditor } from './TagEditor.jsx';

export const TaskModal = ({ task, isOpen, onClose, onSave, currentProjectId }) => {
  const [formData, setFormData] = useState(task || {});
  const [projects, setProjects] = useState([]);
  const [checklistItems, setChecklistItems] = useState([]);
  const [newChecklistItem, setNewChecklistItem] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadProjects();
      // When editing a task, preserve its project_id; when creating, use currentProjectId
      if (task) {
        setFormData({
          ...task,
          projectId: task.project_id || task.projectId || currentProjectId
        });
      } else {
        setFormData({ projectId: currentProjectId });
      }
      if (task?.id) {
        loadChecklist();
      } else {
        setChecklistItems([]);
      }
    }
  }, [task, isOpen, currentProjectId]);

  const loadProjects = async () => {
    try {
      const response = await projectsApi.getAll();
      // Filter out archived projects by default
      const activeProjects = response.data.filter(p => !p.archived);
      setProjects(activeProjects);
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  const loadChecklist = async () => {
    try {
      const response = await checklistApi.getByTask(task.id);
      setChecklistItems(response.data || []);
    } catch (error) {
      console.error('Failed to load checklist:', error);
    }
  };

  const addChecklistItem = async () => {
    if (!newChecklistItem.trim()) return;
    
    if (task?.id) {
      // If task exists, save to backend
      try {
        await checklistApi.create({
          taskId: task.id,
          content: newChecklistItem,
          position: checklistItems.length
        });
        await loadChecklist();
        setNewChecklistItem('');
      } catch (error) {
        console.error('Failed to add checklist item:', error);
      }
    } else {
      // If new task, keep in local state for now
      setChecklistItems([...checklistItems, {
        id: `temp-${Date.now()}`,
        content: newChecklistItem,
        completed: 0,
        position: checklistItems.length
      }]);
      setNewChecklistItem('');
    }
  };

  const toggleChecklistItem = async (itemId, currentCompleted) => {
    if (task?.id) {
      try {
        await checklistApi.update(itemId, { completed: currentCompleted ? 0 : 1 });
        await loadChecklist();
      } catch (error) {
        console.error('Failed to toggle checklist item:', error);
      }
    } else {
      // Update local state
      setChecklistItems(checklistItems.map(item =>
        item.id === itemId ? { ...item, completed: currentCompleted ? 0 : 1 } : item
      ));
    }
  };

  const deleteChecklistItem = async (itemId) => {
    if (task?.id && !itemId.toString().startsWith('temp-')) {
      try {
        await checklistApi.delete(itemId);
        await loadChecklist();
      } catch (error) {
        console.error('Failed to delete checklist item:', error);
      }
    } else {
      setChecklistItems(checklistItems.filter(item => item.id !== itemId));
    }
  };

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convert form data to match backend field names
    const taskData = {
      ...formData,
      // Convert due_date to dueDate for backend
      dueDate: formData.due_date,
      categoryId: formData.category_id
    };
    // Remove snake_case versions
    delete taskData.due_date;
    delete taskData.category_id;

    // Save the task first
    const savedTask = await onSave?.(taskData);

    // If this is a new task and we have checklist items, save them
    if (!task?.id && checklistItems.length > 0 && savedTask?.id) {
      try {
        for (const item of checklistItems) {
          await checklistApi.create({
            taskId: savedTask.id,
            content: item.content,
            position: item.position,
            completed: item.completed
          });
        }
      } catch (error) {
        console.error('Failed to save checklist items:', error);
      }
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full mx-4">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold">
            {task?.id ? 'Edit Task' : 'New Task'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title || ''}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description || ''}
              onChange={handleChange}
              rows="3"
              placeholder="Add links to Google Docs, Overleaf, GitHub, etc..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />
            {formData.description && (
              <div className="mt-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-700">
                <div className="font-medium mb-1 text-gray-600">Preview:</div>
                <div className="space-y-1">{linkifyText(formData.description)}</div>
              </div>
            )}
          </div>

          {/* Checklist Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Checklist ({checklistItems.filter(i => i.completed).length}/{checklistItems.length} completed)
            </label>
            <div className="space-y-2 mb-3">
              {checklistItems.map((item) => (
                <div key={item.id} className="flex items-start gap-2 bg-gray-50 p-2 rounded">
                  <input
                    type="checkbox"
                    checked={item.completed === 1}
                    onChange={() => toggleChecklistItem(item.id, item.completed)}
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer"
                  />
                  <span className={`flex-1 text-sm ${
                    item.completed ? 'line-through text-gray-400' : 'text-gray-700'
                  }`}>
                    {item.content}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteChecklistItem(item.id)}
                    className="text-red-500 hover:text-red-700 text-xs"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newChecklistItem}
                onChange={(e) => setNewChecklistItem(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addChecklistItem())}
                placeholder="Add a checklist item..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <button
                type="button"
                onClick={addChecklistItem}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm font-medium"
              >
                + Add
              </button>
            </div>
          </div>

          {/* Tags Section */}
          {task?.id ? (
            <div>
              <TagEditor taskId={task.id} />
            </div>
          ) : (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                💡 Save this task first, then you can add tags (the form will reopen automatically)
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Project
            </label>
            <select
              name="projectId"
              value={formData.projectId || currentProjectId || ''}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="">Select a project</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="datetime-local"
                name="due_date"
                value={formData.due_date ? new Date(formData.due_date).toISOString().slice(0, 16) : ''}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority || 'medium'}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                name="status"
                value={formData.status || 'todo'}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="todo">To-Do</option>
                <option value="waiting">Waiting</option>
                <option value="pending">Pending</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Color
              </label>
              <input
                type="color"
                name="color"
                value={formData.color || '#3b82f6'}
                onChange={handleChange}
                className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
