import { useState, useEffect } from 'react';
import { projectsApi } from '../utils/api.js';

export const Goals = () => {
  const [weeklyGoals, setWeeklyGoals] = useState([]);
  const [monthlyGoals, setMonthlyGoals] = useState([]);
  const [yearlyGoals, setYearlyGoals] = useState([]);
  const [projects, setProjects] = useState([]);
  const [newGoalText, setNewGoalText] = useState({ weekly: '', monthly: '', yearly: '' });

  // Load goals from localStorage
  useEffect(() => {
    const savedWeekly = localStorage.getItem('weeklyGoals');
    const savedMonthly = localStorage.getItem('monthlyGoals');
    const savedYearly = localStorage.getItem('yearlyGoals');

    if (savedWeekly) setWeeklyGoals(JSON.parse(savedWeekly));
    if (savedMonthly) setMonthlyGoals(JSON.parse(savedMonthly));
    if (savedYearly) setYearlyGoals(JSON.parse(savedYearly));

    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await projectsApi.getAll();
      setProjects(response.data);
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  // Save goals to localStorage
  useEffect(() => {
    localStorage.setItem('weeklyGoals', JSON.stringify(weeklyGoals));
  }, [weeklyGoals]);

  useEffect(() => {
    localStorage.setItem('monthlyGoals', JSON.stringify(monthlyGoals));
  }, [monthlyGoals]);

  useEffect(() => {
    localStorage.setItem('yearlyGoals', JSON.stringify(yearlyGoals));
  }, [yearlyGoals]);

  const handleAddGoal = (period) => {
    const text = newGoalText[period].trim();
    if (!text) return;

    const goal = {
      id: Date.now(),
      text: text,
      completed: false,
      linkedProjects: [],
      notes: '',
      createdAt: new Date().toISOString()
    };

    if (period === 'weekly') {
      setWeeklyGoals([...weeklyGoals, goal]);
      setNewGoalText({ ...newGoalText, weekly: '' });
    } else if (period === 'monthly') {
      setMonthlyGoals([...monthlyGoals, goal]);
      setNewGoalText({ ...newGoalText, monthly: '' });
    } else {
      setYearlyGoals([...yearlyGoals, goal]);
      setNewGoalText({ ...newGoalText, yearly: '' });
    }
  };

  const toggleGoal = (id, period) => {
    if (period === 'weekly') {
      setWeeklyGoals(weeklyGoals.map(g =>
        g.id === id ? { ...g, completed: !g.completed } : g
      ));
    } else if (period === 'monthly') {
      setMonthlyGoals(monthlyGoals.map(g =>
        g.id === id ? { ...g, completed: !g.completed } : g
      ));
    } else {
      setYearlyGoals(yearlyGoals.map(g =>
        g.id === id ? { ...g, completed: !g.completed } : g
      ));
    }
  };

  const deleteGoal = (id, period) => {
    if (period === 'weekly') {
      setWeeklyGoals(weeklyGoals.filter(g => g.id !== id));
    } else if (period === 'monthly') {
      setMonthlyGoals(monthlyGoals.filter(g => g.id !== id));
    } else {
      setYearlyGoals(yearlyGoals.filter(g => g.id !== id));
    }
  };

  const toggleProjectLink = (goalId, projectId, period) => {
    const updateGoal = (goal) => {
      if (goal.id !== goalId) return goal;
      const linkedProjects = goal.linkedProjects || [];
      const isLinked = linkedProjects.includes(projectId);
      return {
        ...goal,
        linkedProjects: isLinked
          ? linkedProjects.filter(id => id !== projectId)
          : [...linkedProjects, projectId]
      };
    };

    if (period === 'weekly') {
      setWeeklyGoals(weeklyGoals.map(updateGoal));
    } else if (period === 'monthly') {
      setMonthlyGoals(monthlyGoals.map(updateGoal));
    } else {
      setYearlyGoals(yearlyGoals.map(updateGoal));
    }
  };

  const GoalsSection = ({ goals, period, title, emoji }) => (
    <div className="bg-dark-surface rounded-lg border border-dark-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-dark-border">
        <h3 className="text-xl font-bold text-dark-text-primary flex items-center gap-2">
          <span>{emoji}</span>
          {title}
        </h3>
      </div>

      {/* Add Goal Input */}
      <div className="p-4 border-b border-dark-border">
        <div className="flex gap-2">
          <input
            type="text"
            value={newGoalText[period]}
            onChange={(e) => setNewGoalText({ ...newGoalText, [period]: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddGoal(period);
            }}
            placeholder="Add a new goal..."
            className="flex-1 px-3 py-2 bg-dark-elevated border border-dark-border rounded-lg text-dark-text-primary placeholder-dark-text-muted focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <button
            onClick={() => handleAddGoal(period)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors text-sm"
          >
            Add
          </button>
        </div>
      </div>

      {/* Goals List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {goals.length === 0 ? (
          <p className="text-sm text-dark-text-muted text-center py-8">
            No goals yet. Add one above!
          </p>
        ) : (
          goals.map(goal => {
            const linkedProjectsList = (goal.linkedProjects || [])
              .map(projId => projects.find(p => p.id === projId))
              .filter(Boolean);

            return (
              <div
                key={goal.id}
                className="bg-dark-elevated rounded-lg border border-dark-border p-3 space-y-2"
              >
                {/* Goal Text with Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={goal.completed}
                    onChange={() => toggleGoal(goal.id, period)}
                    className="mt-1 w-5 h-5 rounded border-dark-border bg-dark-bg text-green-600 focus:ring-2 focus:ring-green-500 cursor-pointer flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`${
                        goal.completed
                          ? 'line-through text-dark-text-muted'
                          : 'text-dark-text-primary'
                      } break-words`}
                    >
                      {goal.text}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteGoal(goal.id, period)}
                    className="text-red-400 hover:text-red-300 transition-colors flex-shrink-0"
                    title="Delete goal"
                  >
                    🗑️
                  </button>
                </div>

                {/* Linked Projects */}
                {linkedProjectsList.length > 0 && (
                  <div className="flex flex-wrap gap-1 ml-8">
                    {linkedProjectsList.map(project => (
                      <span
                        key={project.id}
                        className="text-xs px-2 py-1 bg-blue-600/20 text-blue-400 rounded border border-blue-600/30"
                      >
                        {project.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* Link Projects Dropdown */}
                <details className="ml-8">
                  <summary className="text-xs text-dark-text-secondary cursor-pointer hover:text-dark-text-primary">
                    Link Projects
                  </summary>
                  <div className="mt-2 p-2 bg-dark-bg rounded border border-dark-border space-y-1 max-h-40 overflow-y-auto">
                    {projects.length === 0 ? (
                      <p className="text-xs text-dark-text-muted">No projects available</p>
                    ) : (
                      projects.map(project => (
                        <label
                          key={project.id}
                          className="flex items-center gap-2 p-1 hover:bg-dark-elevated rounded cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={(goal.linkedProjects || []).includes(project.id)}
                            onChange={() => toggleProjectLink(goal.id, project.id, period)}
                            className="w-4 h-4 rounded border-dark-border bg-dark-bg text-blue-600"
                          />
                          <span className="text-xs text-dark-text-primary">{project.name}</span>
                        </label>
                      ))
                    )}
                  </div>
                </details>
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-dark-bg">
      {/* Header */}
      <div className="px-8 py-6 bg-dark-surface border-b border-dark-border">
        <h2 className="text-3xl font-bold text-dark-text-primary mb-2">
          🎯 Goals Tracker
        </h2>
        <p className="text-sm text-dark-text-secondary">
          Set and track your weekly, monthly, and yearly goals
        </p>
      </div>

      {/* Goals Grid */}
      <div className="flex-1 overflow-hidden p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          <GoalsSection
            goals={weeklyGoals}
            period="weekly"
            title="This Week"
            emoji="📅"
          />
          <GoalsSection
            goals={monthlyGoals}
            period="monthly"
            title="This Month"
            emoji="📆"
          />
          <GoalsSection
            goals={yearlyGoals}
            period="yearly"
            title="This Year"
            emoji="🗓️"
          />
        </div>
      </div>
    </div>
  );
};
