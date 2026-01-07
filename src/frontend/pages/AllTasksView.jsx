import { useState, useEffect } from 'react';
import { projectsApi, tasksApi } from '../utils/api.js';
import { TableView } from '../components/TableView.jsx';
import { TaskModal } from '../components/TaskModal.jsx';

export const AllTasksView = ({ highlightedTaskId }) => {
  const [allTasks, setAllTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    loadAllTasks();
  }, []);

  const loadAllTasks = async () => {
    setLoading(true);
    try {
      // Load all projects first
      const projectsResponse = await projectsApi.getAll();
      setProjects(projectsResponse.data);

      // Load tasks from all projects
      const tasksPromises = projectsResponse.data.map(project =>
        tasksApi.getByProject(project.id)
      );
      const tasksResponses = await Promise.all(tasksPromises);

      // Flatten and combine all tasks with project info
      const combinedTasks = tasksResponses.flatMap((response, index) =>
        response.data.map(task => ({
          ...task,
          project_name: projectsResponse.data[index].name,
          project_id: projectsResponse.data[index].id
        }))
      );

      setAllTasks(combinedTasks);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTask = async (taskData) => {
    try {
      if (selectedTask?.id) {
        await tasksApi.update(selectedTask.id, taskData);
      } else {
        await tasksApi.create(taskData);
      }
      loadAllTasks();
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  const handleArchiveTask = async (taskId) => {
    try {
      await tasksApi.archive(taskId);
      setAllTasks(allTasks.filter(t => t.id !== taskId));
    } catch (error) {
      console.error('Failed to archive task:', error);
    }
  };

  const handleCreateTask = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-dark-text-secondary">Loading all tasks...</div>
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
              All Tasks
            </h2>
            <p className="text-sm text-dark-text-secondary">
              {allTasks.length} task{allTasks.length !== 1 ? 's' : ''} across {projects.length} project{projects.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={handleCreateTask}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-colors shadow-md"
          >
            + New Task
          </button>
        </div>
      </div>

      {/* Table View */}
      <div className="flex-1 overflow-auto p-6">
        <TableView
          tasks={allTasks}
          onTaskClick={(task) => {
            setSelectedTask(task);
            setIsModalOpen(true);
          }}
          onTaskDelete={handleArchiveTask}
          filters={filters}
          onFilterChange={setFilters}
          highlightedTaskId={highlightedTaskId}
        />
      </div>

      <TaskModal
        task={selectedTask}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        currentProjectId={selectedTask?.project_id}
      />
    </div>
  );
};
