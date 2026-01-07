import { useState, useEffect } from 'react';
import { projectsApi, conferencesApi, tasksApi } from '../utils/api.js';

export const Deadlines = ({ onNavigateToProject, onNavigateToTask }) => {
  const [projects, setProjects] = useState([]);
  const [conferences, setConferences] = useState([]);
  const [tasksMap, setTasksMap] = useState({});
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all'); // all, upcoming, overdue, thisWeek, thisMonth
  const [viewMode, setViewMode] = useState('projects'); // projects, conferences, both

  useEffect(() => {
    loadData();
  }, [viewMode]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (viewMode === 'projects' || viewMode === 'both') {
        const projectsResponse = await projectsApi.getAll();
        setProjects(projectsResponse.data);

        // Load all tasks for task name lookup
        const allTasks = {};
        for (const project of projectsResponse.data) {
          const tasksResponse = await tasksApi.getByProject(project.id);
          tasksResponse.data.forEach(task => {
            allTasks[task.id] = task;
          });
        }
        setTasksMap(allTasks);
      }
      if (viewMode === 'conferences' || viewMode === 'both') {
        const conferencesResponse = await conferencesApi.getAll();
        setConferences(conferencesResponse.data);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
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

  const getFilteredConferences = () => {
    const now = new Date();
    const oneWeekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const oneMonthFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    return conferences
      .filter(c => c.paper_deadline || c.abstract_deadline)
      .map(c => {
        const deadline = new Date(c.paper_deadline || c.abstract_deadline);
        return {
          ...c,
          deadline,
          isOverdue: deadline < now,
          isThisWeek: deadline <= oneWeekFromNow && deadline >= now,
          isThisMonth: deadline <= oneMonthFromNow && deadline >= now
        };
      })
      .filter(c => {
        if (filter === 'overdue') return c.isOverdue;
        if (filter === 'upcoming') return !c.isOverdue;
        if (filter === 'thisWeek') return c.isThisWeek;
        if (filter === 'thisMonth') return c.isThisMonth;
        return true;
      })
      .sort((a, b) => a.deadline - b.deadline);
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

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getUrgencyColor = (item) => {
    if (item.isOverdue) return 'bg-red-600/20 text-red-400 border-red-600/30';
    if (item.isThisWeek) return 'bg-orange-600/20 text-orange-400 border-orange-600/30';
    if (item.isThisMonth) return 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30';
    return 'bg-blue-600/20 text-blue-400 border-blue-600/30';
  };

  const filteredProjects = getFilteredProjects();
  const filteredConferences = getFilteredConferences();
  
  const allProjectsWithDeadlines = projects.filter(p => p.due_date);
  const allConferencesWithDeadlines = conferences.filter(c => c.paper_deadline || c.abstract_deadline);
  
  const overdueProjectsCount = allProjectsWithDeadlines.filter(p => new Date(p.due_date) < new Date()).length;
  const overdueConferencesCount = allConferencesWithDeadlines.filter(c => {
    const deadline = new Date(c.paper_deadline || c.abstract_deadline);
    return deadline < new Date();
  }).length;
  
  const thisWeekProjectsCount = allProjectsWithDeadlines.filter(p => {
    const now = new Date();
    const oneWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    return new Date(p.due_date) >= now && new Date(p.due_date) <= oneWeek;
  }).length;
  
  const thisWeekConferencesCount = allConferencesWithDeadlines.filter(c => {
    const now = new Date();
    const oneWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    const deadline = new Date(c.paper_deadline || c.abstract_deadline);
    return deadline >= now && deadline <= oneWeek;
  }).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-dark-text-secondary">Loading deadlines...</div>
      </div>
    );
  }

  const totalCount = viewMode === 'projects' 
    ? allProjectsWithDeadlines.length 
    : viewMode === 'conferences' 
    ? allConferencesWithDeadlines.length 
    : allProjectsWithDeadlines.length + allConferencesWithDeadlines.length;

  const overdueCount = viewMode === 'projects' 
    ? overdueProjectsCount 
    : viewMode === 'conferences' 
    ? overdueConferencesCount 
    : overdueProjectsCount + overdueConferencesCount;

  const thisWeekCount = viewMode === 'projects' 
    ? thisWeekProjectsCount 
    : viewMode === 'conferences' 
    ? thisWeekConferencesCount 
    : thisWeekProjectsCount + thisWeekConferencesCount;

  return (
    <div className="flex flex-col h-full bg-dark-bg">
      {/* Header */}
      <div className="px-8 py-6 bg-dark-surface border-b border-dark-border">
        <h2 className="text-3xl font-bold text-dark-text-primary mb-2">
          ⏰ Deadlines Tracker
        </h2>
        <p className="text-sm text-dark-text-secondary">
          Track all project and conference deadlines
        </p>
      </div>

      {/* View Mode Toggle */}
      <div className="px-8 py-3 bg-dark-surface border-b border-dark-border">
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('projects')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
              viewMode === 'projects'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            📁 Projects ({allProjectsWithDeadlines.length})
          </button>
          <button
            onClick={() => setViewMode('conferences')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
              viewMode === 'conferences'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            📅 Conferences ({allConferencesWithDeadlines.length})
          </button>
          <button
            onClick={() => setViewMode('both')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
              viewMode === 'both'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-dark-elevated text-dark-text-secondary hover:bg-dark-border'
            }`}
          >
            🔄 All ({allProjectsWithDeadlines.length + allConferencesWithDeadlines.length})
          </button>
        </div>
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
            All ({totalCount})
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
        {/* Projects Section */}
        {(viewMode === 'projects' || viewMode === 'both') && (
          <div className="mb-8">
            {viewMode === 'both' && (
              <h3 className="text-xl font-bold text-dark-text-primary mb-4 flex items-center gap-2">
                📁 Project Deadlines
              </h3>
            )}
            {filteredProjects.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-dark-text-muted">
                  {filter === 'all'
                    ? 'No projects have due dates set'
                    : `No projects match the "${filter}" filter`}
                </p>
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
                        <h3
                          className="text-lg font-bold text-dark-text-primary mb-2 hover:text-blue-400 transition-colors cursor-pointer"
                          onClick={() => onNavigateToProject?.(project.id)}
                          title="Click to view project board"
                        >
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

                        {project.next_steps && tasksMap[project.next_steps] && (
                          <p className="text-sm text-dark-text-secondary mb-2">
                            <span className="font-semibold">Next Steps:</span>{' '}
                            <span
                              className="hover:text-blue-400 transition-colors cursor-pointer underline decoration-dotted"
                              onClick={(e) => {
                                e.stopPropagation();
                                onNavigateToTask?.(project.next_steps);
                              }}
                              title="Click to view this task in table"
                            >
                              {tasksMap[project.next_steps].title}
                            </span>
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
                          {formatDate(project.dueDate)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Conferences Section */}
        {(viewMode === 'conferences' || viewMode === 'both') && (
          <div>
            {viewMode === 'both' && (
              <h3 className="text-xl font-bold text-dark-text-primary mb-4 flex items-center gap-2">
                📅 Conference Deadlines
              </h3>
            )}
            {filteredConferences.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-dark-text-muted">
                  {filter === 'all'
                    ? 'No conferences have deadlines set'
                    : `No conferences match the "${filter}" filter`}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredConferences.map(conf => {
                  const days = Math.ceil((conf.deadline - new Date()) / (1000 * 60 * 60 * 24));
                  const isPassed = days < 0;
                  
                  return (
                    <div
                      key={conf.id}
                      className={`bg-dark-surface rounded-lg border border-dark-border p-5 hover:shadow-lg transition-shadow ${
                        isPassed ? 'opacity-50' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-bold text-dark-text-primary">
                              {conf.url ? (
                                <a 
                                  href={conf.url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="hover:text-blue-400 transition-colors"
                                >
                                  {conf.name}
                                </a>
                              ) : (
                                conf.name
                              )}
                            </h3>
                            {!isPassed && days <= 7 && (
                              <span className="text-xs px-2 py-1 bg-red-600 text-white rounded font-semibold uppercase">
                                Due Soon
                              </span>
                            )}
                            {!isPassed && days > 7 && days <= 30 && (
                              <span className="text-xs px-2 py-1 bg-yellow-600 text-white rounded font-semibold uppercase">
                                Upcoming
                              </span>
                            )}
                            {isPassed && (
                              <span className="text-xs px-2 py-1 bg-gray-600 text-white rounded font-semibold uppercase">
                                Passed
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-3 text-sm text-dark-text-secondary">
                            {conf.location && (
                              <span>📍 {conf.location}</span>
                            )}
                            {conf.abstract_deadline && (
                              <span className="text-dark-text-muted">
                                Abstract: {formatDate(new Date(conf.abstract_deadline))}
                              </span>
                            )}
                          </div>

                          {conf.website && conf.website !== conf.url && (
                            <div className="mt-2 text-sm">
                              <a 
                                href={conf.website} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:underline"
                              >
                                Visit Website →
                              </a>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                          <div className={`px-3 py-2 rounded-lg border font-semibold text-sm ${getUrgencyColor(conf)}`}>
                            {getDaysUntil(conf.deadline)}
                          </div>
                          <div className="text-sm text-dark-text-secondary">
                            {formatDate(conf.deadline)}
                          </div>
                          {conf.notification_date && (
                            <div className="text-xs text-dark-text-muted">
                              📬 Notification: {formatDate(new Date(conf.notification_date))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
