import { useState, useEffect } from 'react';
import { goalsApi, tasksApi, projectsApi } from '../utils/api.js';

export const Goals = () => {
  const [weeklyGoals, setWeeklyGoals] = useState([]);
  const [monthlyGoals, setMonthlyGoals] = useState([]);
  const [yearlyGoals, setYearlyGoals] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [allProjects, setAllProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showNewGoal, setShowNewGoal] = useState(null);
  const [editingGoal, setEditingGoal] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [weekly, monthly, yearly, projects] = await Promise.all([
        goalsApi.getAll({ goalType: 'weekly', status: 'active' }),
        goalsApi.getAll({ goalType: 'monthly', status: 'active' }),
        goalsApi.getAll({ goalType: 'yearly', status: 'active' }),
        projectsApi.getAll()
      ]);

      setWeeklyGoals(weekly.data);
      setMonthlyGoals(monthly.data);
      setYearlyGoals(yearly.data);
      setAllProjects(projects.data.filter(p => !p.archived));

      // Get all tasks from all active projects
      const allTasksList = [];
      const activeProjects = projects.data.filter(p => !p.archived);
      for (const project of activeProjects) {
        try {
          const taskRes = await tasksApi.getByProject(project.id);
          allTasksList.push(...(taskRes.data || []).filter(t => !t.archived));
        } catch (err) {
          // Skip projects with errors loading tasks
          console.debug(`Could not load tasks for project ${project.id}:`, err);
        }
      }
      setAllTasks(allTasksList);
    } catch (error) {
      console.error('Failed to load goals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGoal = async (goalType, data) => {
    try {
      await goalsApi.create({ ...data, goalType });
      await loadData();
      setShowNewGoal(null);
    } catch (error) {
      console.error('Failed to create goal:', error);
    }
  };

  const handleUpdateGoal = async (goalId, data) => {
    try {
      await goalsApi.update(goalId, data);
      await loadData();
      setEditingGoal(null);
    } catch (error) {
      console.error('Failed to update goal:', error);
    }
  };

  const handleDeleteGoal = async (goalId) => {
    if (!window.confirm('Delete this goal?')) return;
    try {
      await goalsApi.delete(goalId);
      await loadData();
    } catch (error) {
      console.error('Failed to delete goal:', error);
    }
  };

  const handleCompleteGoal = async (goalId) => {
    try {
      await goalsApi.update(goalId, { status: 'completed' });
      await loadData();
    } catch (error) {
      console.error('Failed to complete goal:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-dark-text-secondary">Loading goals...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-dark-bg overflow-auto">
      {/* Header */}
      <div className="px-8 py-6 bg-dark-surface border-b border-dark-border sticky top-0 z-10">
        <h2 className="text-3xl font-bold text-dark-text-primary mb-2">
          🎯 Goals Tracker
        </h2>
        <p className="text-sm text-dark-text-secondary">
          Track weekly tasks, monthly projects, and yearly objectives
        </p>
      </div>

      <div className="flex-1 p-8 space-y-8">
        {/* Weekly Goals - Tasks */}
        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-dark-text-primary flex items-center gap-2">
                📅 Weekly Goals
              </h3>
              <p className="text-sm text-dark-text-muted mt-1">
                Track tasks to complete this week
              </p>
            </div>
            <button
              onClick={() => setShowNewGoal('weekly')}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold"
            >
              + New Week
            </button>
          </div>

          {showNewGoal === 'weekly' && (
            <GoalForm
              goalType="weekly"
              allTasks={allTasks}
              onSave={(data) => handleCreateGoal('weekly', data)}
              onCancel={() => setShowNewGoal(null)}
            />
          )}

          <div className="space-y-4">
            {weeklyGoals.length === 0 && !showNewGoal ? (
              <div className="text-center py-8 text-dark-text-muted">
                No weekly goals set. Create one to get started!
              </div>
            ) : (
              weeklyGoals.map(goal => (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  type="weekly"
                  allTasks={allTasks}
                  onEdit={() => setEditingGoal(goal)}
                  onComplete={() => handleCompleteGoal(goal.id)}
                  onDelete={() => handleDeleteGoal(goal.id)}
                  isEditing={editingGoal?.id === goal.id}
                  onSave={(data) => handleUpdateGoal(goal.id, data)}
                  onCancelEdit={() => setEditingGoal(null)}
                />
              ))
            )}
          </div>
        </div>

        {/* Monthly Goals - Projects + Tasks */}
        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-dark-text-primary flex items-center gap-2">
                📆 Monthly Goals
              </h3>
              <p className="text-sm text-dark-text-muted mt-1">
                Projects and tasks to accomplish this month
              </p>
            </div>
            <button
              onClick={() => setShowNewGoal('monthly')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              + New Month
            </button>
          </div>

          {showNewGoal === 'monthly' && (
            <GoalForm
              goalType="monthly"
              allTasks={allTasks}
              allProjects={allProjects}
              onSave={(data) => handleCreateGoal('monthly', data)}
              onCancel={() => setShowNewGoal(null)}
            />
          )}

          <div className="space-y-4">
            {monthlyGoals.length === 0 && !showNewGoal ? (
              <div className="text-center py-8 text-dark-text-muted">
                No monthly goals set. Create one to get started!
              </div>
            ) : (
              monthlyGoals.map(goal => (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  type="monthly"
                  allTasks={allTasks}
                  allProjects={allProjects}
                  onEdit={() => setEditingGoal(goal)}
                  onComplete={() => handleCompleteGoal(goal.id)}
                  onDelete={() => handleDeleteGoal(goal.id)}
                  isEditing={editingGoal?.id === goal.id}
                  onSave={(data) => handleUpdateGoal(goal.id, data)}
                  onCancelEdit={() => setEditingGoal(null)}
                />
              ))
            )}
          </div>
        </div>

        {/* Yearly Goals - Projects + Tasks + Free Text */}
        <div className="bg-dark-surface rounded-lg border border-dark-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-dark-text-primary flex items-center gap-2">
                🌟 Yearly Goals
              </h3>
              <p className="text-sm text-dark-text-muted mt-1">
                Big-picture objectives, projects, and high-level aspirations
              </p>
            </div>
            <button
              onClick={() => setShowNewGoal('yearly')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              + New Year
            </button>
          </div>

          {showNewGoal === 'yearly' && (
            <GoalForm
              goalType="yearly"
              allTasks={allTasks}
              allProjects={allProjects}
              onSave={(data) => handleCreateGoal('yearly', data)}
              onCancel={() => setShowNewGoal(null)}
            />
          )}

          <div className="space-y-4">
            {yearlyGoals.length === 0 && !showNewGoal ? (
              <div className="text-center py-8 text-dark-text-muted">
                No yearly goals set. Create one to get started!
              </div>
            ) : (
              yearlyGoals.map(goal => (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  type="yearly"
                  allTasks={allTasks}
                  allProjects={allProjects}
                  onEdit={() => setEditingGoal(goal)}
                  onComplete={() => handleCompleteGoal(goal.id)}
                  onDelete={() => handleDeleteGoal(goal.id)}
                  isEditing={editingGoal?.id === goal.id}
                  onSave={(data) => handleUpdateGoal(goal.id, data)}
                  onCancelEdit={() => setEditingGoal(null)}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Goal Form Component
const GoalForm = ({ goalType, allTasks = [], allProjects = [], onSave, onCancel, initialData = null }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [startDate, setStartDate] = useState(initialData?.start_date || '');
  const [endDate, setEndDate] = useState(initialData?.end_date || '');
  const [selectedTaskIds, setSelectedTaskIds] = useState(initialData?.tasks?.map(t => t.id) || []);
  const [selectedProjectIds, setSelectedProjectIds] = useState(initialData?.projects?.map(p => p.id) || []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title,
      description,
      startDate,
      endDate,
      taskIds: selectedTaskIds,
      projectIds: selectedProjectIds
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-dark-elevated p-6 rounded-lg mb-4 border border-dark-border">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-dark-text-primary mb-2">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={`e.g., "Week of Jan 6-12" or "Q1 Research Goals"`}
            className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-dark-text-primary mb-2">
            Description {goalType === 'yearly' && '(High-level goals and aspirations)'}
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your goals..."
            rows={goalType === 'yearly' ? 6 : 3}
            className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-dark-text-primary mb-2">
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-dark-text-primary mb-2">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        {goalType !== 'weekly' && allProjects.length > 0 && (
          <div>
            <label className="block text-sm font-semibold text-dark-text-primary mb-2">
              Associated Projects
            </label>
            <div className="max-h-40 overflow-y-auto bg-dark-bg border border-dark-border rounded-lg p-3 space-y-2">
              {allProjects.map(project => (
                <label key={project.id} className="flex items-center gap-2 cursor-pointer hover:bg-dark-elevated p-2 rounded">
                  <input
                    type="checkbox"
                    checked={selectedProjectIds.includes(project.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedProjectIds([...selectedProjectIds, project.id]);
                      } else {
                        setSelectedProjectIds(selectedProjectIds.filter(id => id !== project.id));
                      }
                    }}
                    className="w-4 h-4"
                  />
                  <span className="text-dark-text-primary">{project.name}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {allTasks.length > 0 && (
          <div>
            <label className="block text-sm font-semibold text-dark-text-primary mb-2">
              Associated Tasks
            </label>
            <div className="max-h-40 overflow-y-auto bg-dark-bg border border-dark-border rounded-lg p-3 space-y-2">
              {allTasks.map(task => (
                <label key={task.id} className="flex items-center gap-2 cursor-pointer hover:bg-dark-elevated p-2 rounded">
                  <input
                    type="checkbox"
                    checked={selectedTaskIds.includes(task.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTaskIds([...selectedTaskIds, task.id]);
                      } else {
                        setSelectedTaskIds(selectedTaskIds.filter(id => id !== task.id));
                      }
                    }}
                    className="w-4 h-4"
                  />
                  <span className="text-dark-text-primary">{task.title}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-6">
        <button
          type="submit"
          className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold"
        >
          Save Goal
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-dark-border text-dark-text-primary rounded-lg hover:bg-dark-elevated transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

// Goal Card Component
const GoalCard = ({ goal, type, allTasks, allProjects, onEdit, onComplete, onDelete, isEditing, onSave, onCancelEdit }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const completedTasks = goal.tasks?.filter(t => t.status === 'done').length || 0;
  const totalTasks = goal.tasks?.length || 0;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  if (isEditing) {
    return (
      <GoalForm
        goalType={type}
        allTasks={allTasks}
        allProjects={allProjects}
        initialData={goal}
        onSave={onSave}
        onCancel={onCancelEdit}
      />
    );
  }

  return (
    <div className="bg-dark-elevated border border-dark-border rounded-lg p-5 hover:border-purple-500/50 transition-colors">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1">
          <h4 className="text-lg font-bold text-dark-text-primary mb-1">
            {goal.title || 'Untitled Goal'}
          </h4>
          {goal.description && (
            <p className="text-sm text-dark-text-secondary whitespace-pre-wrap">{goal.description}</p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={onEdit}
            className="p-2 text-dark-text-muted hover:text-blue-400 transition-colors"
            title="Edit"
          >
            ✏️
          </button>
          <button
            onClick={onComplete}
            className="p-2 text-dark-text-muted hover:text-green-400 transition-colors"
            title="Mark Complete"
          >
            ✓
          </button>
          <button
            onClick={onDelete}
            className="p-2 text-dark-text-muted hover:text-red-400 transition-colors"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>

      {(goal.start_date || goal.end_date) && (
        <div className="text-sm text-dark-text-muted mb-3">
          {goal.start_date && formatDate(goal.start_date)}
          {goal.start_date && goal.end_date && ' → '}
          {goal.end_date && formatDate(goal.end_date)}
        </div>
      )}

      {goal.projects && goal.projects.length > 0 && (
        <div className="mb-3">
          <div className="text-xs font-semibold text-dark-text-muted mb-2">PROJECTS</div>
          <div className="flex flex-wrap gap-2">
            {goal.projects.map(project => (
              <span
                key={project.id}
                className="px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: `${project.color}20`,
                  color: project.color,
                  borderColor: `${project.color}40`,
                  borderWidth: '1px'
                }}
              >
                {project.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {goal.tasks && goal.tasks.length > 0 && (
        <div>
          <div className="flex items-center justify-between text-xs font-semibold text-dark-text-muted mb-2">
            <span>TASKS</span>
            <span>
              {completedTasks} / {totalTasks} ({progressPercent}%)
            </span>
          </div>
          <div className="w-full bg-dark-border rounded-full h-2 mb-3">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="space-y-2">
            {goal.tasks.map(task => (
              <div key={task.id} className="flex items-center gap-2 text-sm">
                <span className={task.status === 'done' ? 'text-green-400' : 'text-dark-text-muted'}>
                  {task.status === 'done' ? '✓' : '○'}
                </span>
                <span className={`flex-1 ${task.status === 'done' ? 'line-through text-dark-text-muted' : 'text-dark-text-primary'}`}>
                  {task.title}
                </span>
                {task.due_date && (
                  <span className="text-xs text-dark-text-muted">
                    {formatDate(task.due_date)}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
