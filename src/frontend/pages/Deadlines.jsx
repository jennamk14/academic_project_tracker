import { useState, useEffect } from 'react';
import { projectsApi } from '../utils/api.js';

export const Deadlines = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all'); // all, upcoming, overdue, thisWeek, thisMonth

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const response = await projectsApi.getAll();
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredProjects = () => {
    const now = new Date();
    const oneWeekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const oneMonthFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return projects
      .filter(p => p.due_date) // Only projects with due dates
      .map(p => ({
        ...p,
        dueDate: new Date(p.due_date),
        isOverdue: new Date(p.due_date) < now,
        isThisWeek: new Date(p.due_date) <= oneWeekFromNow && new Date(p.due_date) >= now,
        isThisMonth: new Date(p.due_date) <= oneMonthFromNow && new Date(p.due_date) >= now
      }))
      .filter(p => {
        if (filter === 'overdue') return p.isOverdue;
        if (filter === 'upcoming') return !p.isOverdue;
        if (filter === 'thisWeek') return p.isThisWeek;
        if (filter === 'thisMonth') return p.isThisMonth;
        return true;
      })
      .sort((a, b) => a.dueDate - b.dueDate);
  };

  const getDaysUntil = (date) => {
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `${diffDays} days left`;
  };

  const getUrgencyColor = (project) => {
    if (project.isOverdue) return 'bg-red-600/20 text-red-400 border-red-600/30';
    if (project.isThisWeek) return 'bg-orange-600/20 text-orange-400 border-orange-600/30';
    if (project.isThisMonth) return 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30';
    return 'bg-blue-600/20 text-blue-400 border-blue-600/30';
  };

  const filteredProjects = getFilteredProjects();
  const overdueCount = projects.filter(p => p.due_date && new Date(p.due_date) < new Date()).length;
  const thisWeekCount = projects.filter(p => {
    if (!p.due_date) return false;
    const now = new Date();
    const oneWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return new Date(p.due_date) >= now && new Date(p.due_date) <= oneWeek;
  }).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-dark-text-secondary">Loading deadlines...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-dark-bg">
      {/* Header */}
      <div className="px-8 py-6 bg-dark-surface border-b border-dark-border">
        <h2 className="text-3xl font-bold text-dark-text-primary mb-2">
          ⏰ Deadlines Tracker
        </h2>
        <p className="text-sm text-dark-text-secondary">
          Track all project deadlines and due dates
        </p>
      </div>

      {/* Stats and Filters */}
      <div className="px-8 py-4 bg-dark-surface border-b border-dark-border">
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
              filter === 'all'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            All ({projects.filter(p => p.due_date).length})
          </button>
          <button
            onClick={() => setFilter('overdue')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
              filter === 'overdue'
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            Overdue ({overdueCount})
          </button>
          <button
            onClick={() => setFilter('thisWeek')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
              filter === 'thisWeek'
                ? 'bg-orange-600 text-white shadow-lg'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            This Week ({thisWeekCount})
          </button>
          <button
            onClick={() => setFilter('thisMonth')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
              filter === 'thisMonth'
                ? 'bg-yellow-600 text-white shadow-lg'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            This Month
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
              filter === 'upcoming'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            Upcoming
          </button>
        </div>
      </div>

      {/* Deadlines List */}
      <div className="flex-1 overflow-auto p-8">
        {filteredProjects.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <p className="text-xl text-dark-text-muted mb-2">No deadlines found</p>
              <p className="text-sm text-dark-text-secondary">
                {filter === 'all'
                  ? 'No projects have due dates set'
                  : `No projects match the "${filter}" filter`}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                className="bg-dark-surface rounded-lg border border-dark-border p-5 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-dark-text-primary mb-2">
                      {project.name}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.status && (
                        <span className="text-xs px-2 py-1 bg-purple-600/20 text-purple-400 rounded border border-purple-600/30">
                          {project.status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                        </span>
                      )}
                      {project.project_type && (
                        <span className="text-xs px-2 py-1 bg-cyan-600/20 text-cyan-400 rounded border border-cyan-600/30 capitalize">
                          {project.project_type}
                        </span>
                      )}
                      {project.venue && (
                        <span className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded border border-blue-600/30">
                          📍 {project.venue}
                        </span>
                      )}
                    </div>

                    {project.next_steps && (
                      <p className="text-sm text-dark-text-secondary mb-2">
                        <span className="font-semibold">Next Steps:</span> {project.next_steps}
                      </p>
                    )}

                    {project.collaborators && (
                      <p className="text-sm text-dark-text-muted">
                        <span className="font-semibold">Collaborators:</span> {project.collaborators}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <div className={`px-3 py-2 rounded-lg border font-semibold text-sm ${getUrgencyColor(project)}`}>
                      {getDaysUntil(project.dueDate)}
                    </div>
                    <div className="text-sm text-dark-text-secondary">
                      {project.dueDate.toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
