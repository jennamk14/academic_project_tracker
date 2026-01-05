import React, { useState, useEffect } from 'react';
import { projectsApi } from '../utils/api.js';
import { ProjectBoard } from './ProjectBoard.jsx';

export const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [newProjectName, setNewProjectName] = useState('');
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg border-r border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">📋 Project Tracker</h1>
        </div>

        <div className="p-4 space-y-4">
          <form onSubmit={handleCreateProject} className="space-y-2">
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="New project..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <button
              type="submit"
              className="w-full px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-semibold"
            >
              Create Project
            </button>
          </form>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-gray-600 px-3 py-2">PROJECTS</h3>
            {projects.map(project => (
              <div
                key={project.id}
                onClick={() => setSelectedProjectId(project.id)}
                className={`px-3 py-2 rounded-lg cursor-pointer flex justify-between items-center ${
                  selectedProjectId === project.id
                    ? 'bg-blue-100 text-blue-900'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <span>{project.name}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteProject(project.id);
                  }}
                  className="text-gray-400 hover:text-red-500"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {selectedProjectId ? (
            <>
              <h2 className="text-3xl font-bold mb-6">
                {projects.find(p => p.id === selectedProjectId)?.name || 'Project'}
              </h2>
              <ProjectBoard projectId={selectedProjectId} />
            </>
          ) : (
            <div className="text-center text-gray-500">
              <p className="text-lg">No projects yet. Create one to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
