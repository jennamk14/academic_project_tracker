import { useState, useEffect, useRef } from 'react';
import { projectsApi, tasksApi } from '../utils/api.js';
import { ProjectEditModal } from '../components/ProjectEditModal.jsx';

export const ProjectsOverview = ({ highlightedProjectId }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortColumn, setSortColumn] = useState('priority');
  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedStatuses, setSelectedStatuses] = useState(['ideation', 'in-progress', 'writing', 'under-review', 'published', 'completed', 'on-hold']);
  const [selectedPriorities, setSelectedPriorities] = useState([0, 1, 2, 3, 4]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [showArchivedProjects, setShowArchivedProjects] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [tasksMap, setTasksMap] = useState({});
  const highlightedRowRef = useRef(null);

  const projectStatuses = ['ideation', 'in-progress', 'writing', 'under-review', 'published', 'completed', 'on-hold'];
  const projectPriorities = [0, 1, 2, 3, 4];

  useEffect(() => {
    loadProjects();
  }, []);

  // Scroll to highlighted row when highlightedProjectId changes
  useEffect(() => {
    if (highlightedProjectId && highlightedRowRef.current) {
      highlightedRowRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [highlightedProjectId, projects]);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const response = await projectsApi.getAll();
      setProjects(response.data);

      // Load tasks for all projects to create a task lookup map
      const allTasks = {};
      for (const project of response.data) {
        try {
          const tasksResponse = await tasksApi.getByProject(project.id);
          tasksResponse.data.forEach(task => {
            allTasks[task.id] = task;
          });
        } catch (error) {
          console.error(`Failed to load tasks for project ${project.id}:`, error);
        }
      }
      setTasksMap(allTasks);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (projectId, newStatus) => {
    try {
      await projectsApi.update(projectId, { status: newStatus });
      loadProjects();
    } catch (error) {
      console.error('Failed to update project status:', error);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    try {
      await projectsApi.create({
        name: newProjectName,
        description: '',
        status: 'ideation'
      });
      setNewProjectName('');
      setShowCreateForm(false);
      loadProjects();
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Delete this project? This cannot be undone.')) return;

    try {
      await projectsApi.delete(projectId);
      loadProjects();
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  };

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortOrder('asc');
    }
  };

  const toggleStatusFilter = (status) => {
    if (selectedStatuses.includes(status)) {
      setSelectedStatuses(selectedStatuses.filter(s => s !== status));
    } else {
      setSelectedStatuses([...selectedStatuses, status]);
    }
  };

  const toggleAllStatuses = () => {
    if (selectedStatuses.length === projectStatuses.length) {
      setSelectedStatuses([]);
    } else {
      setSelectedStatuses([...projectStatuses]);
    }
  };

  const togglePriorityFilter = (priority) => {
    if (selectedPriorities.includes(priority)) {
      setSelectedPriorities(selectedPriorities.filter(p => p !== priority));
    } else {
      setSelectedPriorities([...selectedPriorities, priority]);
    }
  };

  const toggleAllPriorities = () => {
    if (selectedPriorities.length === projectPriorities.length) {
      setSelectedPriorities([]);
    } else {
      setSelectedPriorities([...projectPriorities]);
    }
  };

  const handleCellEdit = (projectId, field, currentValue) => {
    setEditingCell({ projectId, field });
    setEditValue(currentValue || '');
  };

  const handleCellSave = async (projectId, field) => {
    try {
      await projectsApi.update(projectId, { [field]: editValue });
      setEditingCell(null);
      setEditValue('');
      loadProjects();
    } catch (error) {
      console.error('Failed to update project:', error);
    }
  };

  const handleCellCancel = () => {
    setEditingCell(null);
    setEditValue('');
  };

  const handleProjectClick = (project) => {
    setEditingProject(project);
    setShowEditModal(true);
  };

  const handleProjectSave = async (updatedProject) => {
    try {
      await projectsApi.update(updatedProject.id, updatedProject);
      loadProjects();
    } catch (error) {
      console.error('Failed to update project:', error);
    }
  };

  let displayProjects = [...projects];

  // Filter out archived projects by default
  if (!showArchivedProjects) {
    displayProjects = displayProjects.filter(p => !p.archived);
  }

  // Filter by selected statuses (only apply to non-archived or when showing archived)
  if (selectedStatuses.length > 0 && selectedStatuses.length < projectStatuses.length) {
    displayProjects = displayProjects.filter(p => {
      // If showing archived and project is archived, include it regardless of status filter
      if (showArchivedProjects && p.archived) {
        return true;
      }
      return selectedStatuses.includes(p.status);
    });
  }

  // Filter by selected priorities (only apply to non-archived or when showing archived)
  if (selectedPriorities.length > 0 && selectedPriorities.length < projectPriorities.length) {
    displayProjects = displayProjects.filter(p => {
      // If showing archived and project is archived, include it regardless of priority filter
      if (showArchivedProjects && p.archived) {
        return true;
      }
      return p.priority !== null && p.priority !== undefined && selectedPriorities.includes(p.priority);
    });
  }

  // Sort
  displayProjects.sort((a, b) => {
    let aVal = a[sortColumn];
    let bVal = b[sortColumn];

    if (sortColumn === 'created_at' || sortColumn === 'due_date') {
      aVal = aVal ? new Date(aVal).getTime() : 0;
      bVal = bVal ? new Date(bVal).getTime() : 0;
    }

    // Handle priority (null/undefined should go to end)
    if (sortColumn === 'priority') {
      aVal = aVal !== null && aVal !== undefined ? aVal : 999;
      bVal = bVal !== null && bVal !== undefined ? bVal : 999;
    }

    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const getStatusColor = (status) => {
    const colors = {
      'ideation': 'bg-purple-600/20 text-purple-400',
      'in-progress': 'bg-blue-600/20 text-blue-400',
      'writing': 'bg-cyan-600/20 text-cyan-400',
      'under-review': 'bg-yellow-600/20 text-yellow-400',
      'published': 'bg-green-600/20 text-green-400',
      'completed': 'bg-green-600/20 text-green-400',
      'on-hold': 'bg-gray-600/20 text-gray-400'
    };
    return colors[status] || 'bg-gray-600/20 text-gray-400';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-dark-text-secondary">Loading projects...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-dark-bg">
      {/* Header */}
      <div className="px-8 py-6 bg-dark-surface border-b border-dark-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-dark-text-primary mb-2">
              Projects Overview
            </h2>
            <p className="text-sm text-dark-text-secondary">
              {displayProjects.length} project{displayProjects.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors shadow-md"
          >
            + New Project
          </button>
        </div>

        {/* Create Project Form */}
        {showCreateForm && (
          <form onSubmit={handleCreateProject} className="mt-4 flex gap-2">
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="Enter project name..."
              className="flex-1 px-4 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary placeholder-dark-text-muted focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
            >
              Create
            </button>
            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false);
                setNewProjectName('');
              }}
              className="px-4 py-2 bg-dark-elevated border border-dark-border text-dark-text-secondary rounded-lg hover:bg-dark-border transition-colors"
            >
              Cancel
            </button>
          </form>
        )}
      </div>

      {/* Filters */}
      <div className="px-8 py-4 bg-dark-surface border-b border-dark-border">
        <div className="flex flex-col gap-4">
          {/* Show Archived Toggle */}
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showArchivedProjects}
                onChange={(e) => setShowArchivedProjects(e.target.checked)}
                className="w-4 h-4 rounded border-dark-border bg-dark-bg text-blue-600 focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-dark-text-primary">
                📦 Show Archived Projects
              </span>
            </label>
            {!showArchivedProjects && projects.filter(p => p.archived).length > 0 && (
              <span className="text-xs text-dark-text-muted">
                ({projects.filter(p => p.archived).length} archived project{projects.filter(p => p.archived).length !== 1 ? 's' : ''} hidden)
              </span>
            )}
          </div>

          {/* Status Filter */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-dark-text-primary">Filter by Status:</span>
              <button
                onClick={toggleAllStatuses}
                className="text-xs px-2 py-1 bg-dark-elevated border border-dark-border rounded text-dark-text-secondary hover:bg-dark-border transition-colors"
              >
                {selectedStatuses.length === projectStatuses.length ? 'Deselect All' : 'Select All'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {projectStatuses.map(status => (
                <label
                  key={status}
                  className="flex items-center gap-2 px-3 py-2 bg-dark-elevated border border-dark-border rounded-lg cursor-pointer hover:bg-dark-border transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedStatuses.includes(status)}
                    onChange={() => toggleStatusFilter(status)}
                    className="w-4 h-4 rounded border-dark-border bg-dark-bg text-blue-600 focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-sm text-dark-text-primary capitalize">
                    {status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Priority Filter */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-dark-text-primary">Filter by Priority:</span>
              <button
                onClick={toggleAllPriorities}
                className="text-xs px-2 py-1 bg-dark-elevated border border-dark-border rounded text-dark-text-secondary hover:bg-dark-border transition-colors"
              >
                {selectedPriorities.length === projectPriorities.length ? 'Deselect All' : 'Select All'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {projectPriorities.map(priority => {
                const getPriorityLabel = (p) => {
                  const labels = { 0: 'P0 (Deprecated)', 1: 'P1 (Highest)', 2: 'P2 (High)', 3: 'P3 (Medium)', 4: 'P4 (Low)' };
                  return labels[p];
                };
                const getPriorityColor = (p) => {
                  const colors = {
                    0: 'bg-gray-600/20 text-gray-400 border-gray-600/30',
                    1: 'bg-red-600/20 text-red-400 border-red-600/30',
                    2: 'bg-orange-600/20 text-orange-400 border-orange-600/30',
                    3: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
                    4: 'bg-blue-600/20 text-blue-400 border-blue-600/30'
                  };
                  return colors[p] || 'bg-gray-600/20 text-gray-400 border-gray-600/30';
                };

                return (
                  <label
                    key={priority}
                    className={`flex items-center gap-2 px-3 py-2 border rounded-lg cursor-pointer hover:opacity-80 transition-colors ${
                      selectedPriorities.includes(priority) ? getPriorityColor(priority) : 'bg-dark-elevated border-dark-border text-dark-text-secondary'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedPriorities.includes(priority)}
                      onChange={() => togglePriorityFilter(priority)}
                      className="w-4 h-4 rounded border-dark-border bg-dark-bg text-blue-600 focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium">
                      {getPriorityLabel(priority)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto p-8">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-dark-elevated border-b border-dark-border">
                <th
                  className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold"
                  onClick={() => handleSort('name')}
                >
                  Title/Topic {sortColumn === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th
                  className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold w-16"
                  onClick={() => handleSort('priority')}
                >
                  P {sortColumn === 'priority' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th
                  className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold"
                  onClick={() => handleSort('status')}
                >
                  Status {sortColumn === 'status' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th
                  className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold"
                  onClick={() => handleSort('project_type')}
                >
                  Type {sortColumn === 'project_type' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th
                  className="px-4 py-3 text-left text-dark-text-primary font-semibold"
                >
                  Venue
                </th>
                <th
                  className="px-4 py-3 text-left cursor-pointer hover:bg-dark-border text-dark-text-primary font-semibold"
                  onClick={() => handleSort('due_date')}
                >
                  Next Due Date {sortColumn === 'due_date' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th
                  className="px-4 py-3 text-left text-dark-text-primary font-semibold"
                >
                  Next Steps
                </th>
                <th
                  className="px-4 py-3 text-left text-dark-text-primary font-semibold"
                >
                  Paper Link
                </th>
                <th
                  className="px-4 py-3 text-left text-dark-text-primary font-semibold"
                >
                  Collaborators
                </th>
                <th
                  className="px-4 py-3 text-center text-dark-text-primary font-semibold w-20"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {displayProjects.length === 0 ? (
                <tr>
                  <td colSpan="10" className="px-4 py-8 text-center text-dark-text-muted">
                    No projects found
                  </td>
                </tr>
              ) : (
                displayProjects.map(project => {
                  const dueDate = project.due_date ? new Date(project.due_date) : null;

                  const getPriorityColor = (priority) => {
                    const colors = {
                      0: 'bg-gray-600/20 text-gray-400',
                      1: 'bg-red-600/20 text-red-400',
                      2: 'bg-orange-600/20 text-orange-400',
                      3: 'bg-yellow-600/20 text-yellow-400',
                      4: 'bg-blue-600/20 text-blue-400'
                    };
                    return colors[priority] || 'bg-gray-600/20 text-gray-400';
                  };

                  const isHighlighted = project.id === highlightedProjectId;

                  return (
                    <tr
                      key={project.id}
                      ref={isHighlighted ? highlightedRowRef : null}
                      className={`border-b border-dark-border hover:bg-dark-elevated transition-all cursor-pointer ${
                        isHighlighted ? 'bg-blue-600/20 ring-2 ring-blue-500/50' : ''
                      }`}
                      onClick={() => handleProjectClick(project)}
                    >
                      {/* Title/Topic */}
                      <td className="px-4 py-3">
                        {editingCell?.projectId === project.id && editingCell?.field === 'name' ? (
                          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onBlur={() => handleCellSave(project.id, 'name')}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleCellSave(project.id, 'name');
                                if (e.key === 'Escape') handleCellCancel();
                              }}
                              className="flex-1 px-2 py-1 bg-dark-elevated border border-blue-500 rounded text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
                              autoFocus
                            />
                          </div>
                        ) : (
                          <div
                            className="flex items-center gap-2 hover:bg-dark-elevated rounded px-2 py-1"
                            onDoubleClick={(e) => {
                              e.stopPropagation();
                              handleCellEdit(project.id, 'name', project.name);
                            }}
                            title="Click to view details, double-click to quick edit name"
                          >
                            <span className="font-semibold text-dark-text-primary">{project.name}</span>
                            {project.archived && (
                              <span className="text-xs px-2 py-0.5 bg-gray-600/20 text-gray-400 rounded">📦 Archived</span>
                            )}
                          </div>
                        )}
                      </td>

                      {/* Priority */}
                      <td className="px-4 py-3">
                        {project.priority !== null && project.priority !== undefined ? (
                          <span className={`text-xs font-semibold px-2 py-1 rounded ${getPriorityColor(project.priority)}`}>
                            {project.priority}
                          </span>
                        ) : (
                          <span className="text-sm text-dark-text-muted">-</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <select
                          value={project.status || 'ideation'}
                          onChange={(e) => handleStatusChange(project.id, e.target.value)}
                          className={`text-xs font-semibold px-2 py-1 rounded ${getStatusColor(project.status)} bg-transparent border-none cursor-pointer`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {projectStatuses.map(status => (
                            <option key={status} value={status}>
                              {status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Type */}
                      <td className="px-4 py-3 text-sm text-dark-text-secondary capitalize">
                        {project.project_type || '-'}
                      </td>

                      {/* Venue */}
                      <td className="px-4 py-3 text-sm text-dark-text-secondary">
                        {editingCell?.projectId === project.id && editingCell?.field === 'venue' ? (
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => handleCellSave(project.id, 'venue')}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleCellSave(project.id, 'venue');
                              if (e.key === 'Escape') handleCellCancel();
                            }}
                            className="w-full px-2 py-1 bg-dark-elevated border border-blue-500 rounded text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                          />
                        ) : (
                          <div
                            className="cursor-pointer hover:bg-dark-elevated rounded px-2 py-1"
                            onDoubleClick={() => handleCellEdit(project.id, 'venue', project.venue)}
                            title="Double-click to edit"
                          >
                            {project.venue || '-'}
                          </div>
                        )}
                      </td>

                      {/* Next Due Date */}
                      <td className="px-4 py-3 text-sm text-dark-text-secondary">
                        {dueDate ? dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '-'}
                      </td>

                      {/* Next Steps */}
                      <td className="px-4 py-3 text-sm text-dark-text-secondary max-w-xs">
                        {editingCell?.projectId === project.id && editingCell?.field === 'next_steps' ? (
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => handleCellSave(project.id, 'next_steps')}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleCellSave(project.id, 'next_steps');
                              if (e.key === 'Escape') handleCellCancel();
                            }}
                            className="w-full px-2 py-1 bg-dark-elevated border border-blue-500 rounded text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                          />
                        ) : (
                          <div
                            className="truncate cursor-pointer hover:bg-dark-elevated rounded px-2 py-1"
                            onDoubleClick={() => handleCellEdit(project.id, 'next_steps', project.next_steps)}
                            title={project.next_steps ? (tasksMap[project.next_steps]?.title || project.next_steps) + ' (double-click to edit)' : 'Double-click to edit'}
                          >
                            {project.next_steps ? (tasksMap[project.next_steps]?.title || project.next_steps) : '-'}
                          </div>
                        )}
                      </td>

                      {/* Paper Link */}
                      <td className="px-4 py-3 text-sm">
                        {editingCell?.projectId === project.id && editingCell?.field === 'paper_link' ? (
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => handleCellSave(project.id, 'paper_link')}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleCellSave(project.id, 'paper_link');
                              if (e.key === 'Escape') handleCellCancel();
                            }}
                            className="w-full px-2 py-1 bg-dark-elevated border border-blue-500 rounded text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                            placeholder="https://..."
                          />
                        ) : (
                          <div
                            className="cursor-pointer hover:bg-dark-elevated rounded px-2 py-1"
                            onDoubleClick={() => handleCellEdit(project.id, 'paper_link', project.paper_link)}
                            title="Double-click to edit"
                          >
                            {project.paper_link ? (
                              <a
                                href={project.paper_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:text-blue-300 underline"
                                onClick={(e) => e.stopPropagation()}
                              >
                                Link
                              </a>
                            ) : (
                              <span className="text-dark-text-muted">-</span>
                            )}
                          </div>
                        )}
                      </td>

                      {/* Collaborators */}
                      <td className="px-4 py-3 text-sm text-dark-text-secondary max-w-xs">
                        {editingCell?.projectId === project.id && editingCell?.field === 'collaborators' ? (
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onBlur={() => handleCellSave(project.id, 'collaborators')}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleCellSave(project.id, 'collaborators');
                              if (e.key === 'Escape') handleCellCancel();
                            }}
                            className="w-full px-2 py-1 bg-dark-elevated border border-blue-500 rounded text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                          />
                        ) : (
                          <div
                            className="truncate cursor-pointer hover:bg-dark-elevated rounded px-2 py-1"
                            onDoubleClick={() => handleCellEdit(project.id, 'collaborators', project.collaborators)}
                            title={project.collaborators ? `${project.collaborators} (double-click to edit)` : 'Double-click to edit'}
                          >
                            {project.collaborators || '-'}
                          </div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleDeleteProject(project.id)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                          title="Delete project"
                        >
                          🗑️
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

      {/* Project Edit Modal */}
      <ProjectEditModal
        project={editingProject}
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setEditingProject(null);
        }}
        onSave={handleProjectSave}
      />
    </div>
  );
};
