import { useState, useEffect } from 'react';
import { projectsApi } from '../utils/api.js';
import { ProjectBoard } from './ProjectBoard.jsx';
import { Whiteboard } from './Whiteboard.jsx';
import { AllTasksView } from './AllTasksView.jsx';
import { ProjectsOverview } from './ProjectsOverview.jsx';
import { Goals } from './Goals.jsx';
import { Deadlines } from './Deadlines.jsx';

export const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [newProjectName, setNewProjectName] = useState('');
  const [currentView, setCurrentView] = useState('projects-overview');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await projectsApi.getAll();
      setProjects(response.data);
      if (response.data.length > 0 && !selectedProjectId) {
        setSelectedProjectId(response.data[0].id);
      }
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;

    try {
      const response = await projectsApi.create({
        name: newProjectName,
        description: ''
      });
      setProjects([...projects, response.data]);
      setNewProjectName('');
      setSelectedProjectId(response.data.id);
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Delete this project? This cannot be undone.')) return;

    try {
      await projectsApi.delete(projectId);
      const remaining = projects.filter(p => p.id !== projectId);
      setProjects(remaining);
      if (selectedProjectId === projectId) {
        setSelectedProjectId(remaining[0]?.id || null);
      }
    } catch (error) {
      console.error('Failed to delete project:', error);
    }
  };

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  return (
    <div className="flex h-full bg-dark-bg">
      {/* Sidebar */}
      <div className={`${isSidebarCollapsed ? 'w-16' : 'w-80'} bg-dark-surface border-r border-dark-border flex flex-col transition-all duration-300`}>
        {/* Header */}
        <div className="p-6 border-b border-dark-border flex items-center justify-between">
          {!isSidebarCollapsed && (
            <div>
              <h1 className="text-2xl font-bold text-dark-text-primary">📋 Project Tracker</h1>
              <p className="text-sm text-dark-text-muted mt-1">Research & Task Management</p>
            </div>
          )}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="text-dark-text-secondary hover:text-dark-text-primary transition-colors"
            title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isSidebarCollapsed ? '▶️' : '◀️'}
          </button>
        </div>

        {/* Navigation Tabs */}
        {!isSidebarCollapsed && (
          <div className="p-4 border-b border-dark-border">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setCurrentView('projects-overview')}
                className={`px-3 py-2.5 rounded-lg font-semibold transition-all text-sm ${
                  currentView === 'projects-overview'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
                }`}
              >
                📊 Projects
              </button>
              <button
                onClick={() => setCurrentView('task-board')}
                className={`px-3 py-2.5 rounded-lg font-semibold transition-all text-sm ${
                  currentView === 'task-board'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
                }`}
              >
                🎯 Board
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                onClick={() => setCurrentView('goals')}
                className={`px-3 py-2.5 rounded-lg font-semibold transition-all text-sm ${
                  currentView === 'goals'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
                }`}
              >
                🎯 Goals
              </button>
              <button
                onClick={() => setCurrentView('deadlines')}
                className={`px-3 py-2.5 rounded-lg font-semibold transition-all text-sm ${
                  currentView === 'deadlines'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
                }`}
              >
                ⏰ Deadlines
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 mt-2">
              <button
                onClick={() => setCurrentView('whiteboard')}
                className={`px-3 py-2.5 rounded-lg font-semibold transition-all text-sm ${
                  currentView === 'whiteboard'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
                }`}
              >
                📌 Notes
              </button>
            </div>
          </div>
        )}

        {/* Project List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {currentView === 'projects' && (
            <>
              <form onSubmit={handleCreateProject} className="space-y-2">
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="New project name..."
                  className="w-full px-4 py-2.5 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary placeholder-dark-text-muted focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors"
                >
                  + Create Project
                </button>
              </form>

              <div className="space-y-2">
                <h3 className="text-xs font-bold text-dark-text-muted uppercase tracking-wider px-2">
                  Research Projects ({projects.length})
                </h3>
                <div className="space-y-1">
                  {projects.map(project => (
                    <div
                      key={project.id}
                      onClick={() => setSelectedProjectId(project.id)}
                      className={`group px-3 py-2.5 rounded-lg cursor-pointer flex justify-between items-center transition-all ${
                        selectedProjectId === project.id
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-dark-text-secondary hover:bg-dark-elevated'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${selectedProjectId === project.id ? 'text-white' : 'text-dark-text-primary'}`}>
                          {project.name}
                        </p>
                        {project.status && (
                          <p className={`text-xs mt-0.5 ${selectedProjectId === project.id ? 'text-blue-100' : 'text-dark-text-muted'}`}>
                            {project.status}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteProject(project.id);
                        }}
                        className={`ml-2 opacity-0 group-hover:opacity-100 transition-opacity ${selectedProjectId === project.id ? 'text-white hover:text-red-200' : 'text-dark-text-muted hover:text-red-500'}`}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {currentView === 'whiteboard' && (
            <div className="text-sm text-dark-text-secondary space-y-3 px-2">
              <p className="font-semibold text-dark-text-primary">Whiteboard Tips:</p>
              <ul className="space-y-2 text-xs text-dark-text-muted">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Drag notes to move them around</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Click red dot to delete a note</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Click anywhere to start typing</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Auto-saves to your browser</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {currentView === 'projects-overview' ? (
          <ProjectsOverview />
        ) : currentView === 'goals' ? (
          <Goals />
        ) : currentView === 'deadlines' ? (
          <Deadlines />
        ) : currentView === 'all-tasks' ? (
          <AllTasksView />
        ) : currentView === 'whiteboard' ? (
          <Whiteboard />
        ) : currentView === 'task-board' && selectedProjectId ? (
          <>
            {/* Project Header */}
            <div className="bg-dark-surface border-b border-dark-border px-8 py-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-dark-text-primary mb-2">
                    {selectedProject?.name}
                  </h2>
                  <div className="flex items-center gap-4 text-sm">
                    {selectedProject?.status && (
                      <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full font-medium">
                        {selectedProject.status}
                      </span>
                    )}
                    {selectedProject?.venue && (
                      <span className="text-dark-text-secondary">
                        📍 {selectedProject.venue}
                      </span>
                    )}
                    {selectedProject?.priority !== undefined && selectedProject?.priority !== null && (
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        selectedProject.priority === 0 ? 'bg-red-600/20 text-red-400' :
                        selectedProject.priority === 1 ? 'bg-orange-600/20 text-orange-400' :
                        selectedProject.priority === 2 ? 'bg-yellow-600/20 text-yellow-400' :
                        'bg-blue-600/20 text-blue-400'
                      }`}>
                        P{selectedProject.priority}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 overflow-hidden">
              <ProjectBoard projectId={selectedProjectId} />
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-dark-text-muted">
              <p className="text-xl mb-2">No project selected</p>
              <p className="text-sm">Select a project from the sidebar to view its tasks</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
