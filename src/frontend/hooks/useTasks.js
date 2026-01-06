import { useState, useCallback } from 'react';
import { tasksApi } from '../utils/api.js';

export const useTasks = (projectId) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadTasks = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await tasksApi.getByProject(projectId, filters);
      setTasks(response.data);
    } catch (err) {
      setError(err.message);
      console.error('Failed to load tasks:', err);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  const createTask = useCallback(async (taskData) => {
    try {
      const response = await tasksApi.create({
        ...taskData,
        projectId
      });
      setTasks([...tasks, response.data]);
      return response.data;
    } catch (err) {
      setError(err.message);
      console.error('Failed to create task:', err);
    }
  }, [projectId, tasks]);

  const updateTask = useCallback(async (taskId, updates) => {
    try {
      const response = await tasksApi.update(taskId, updates);
      setTasks(tasks.map(t => t.id === taskId ? response.data : t));
      return response.data;
    } catch (err) {
      setError(err.message);
      console.error('Failed to update task:', err);
    }
  }, [tasks]);

  const deleteTask = useCallback(async (taskId) => {
    try {
      await tasksApi.archive(taskId);
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch (err) {
      setError(err.message);
      console.error('Failed to archive task:', err);
    }
  }, [tasks]);

  const moveTask = useCallback(async (taskId, newStatus) => {
    try {
      const response = await tasksApi.updateStatus(taskId, newStatus);
      setTasks(tasks.map(t => t.id === taskId ? response.data : t));
      return response.data;
    } catch (err) {
      setError(err.message);
      console.error('Failed to move task:', err);
    }
  }, [tasks]);

  return {
    tasks,
    loading,
    error,
    loadTasks,
    createTask,
    updateTask,
    deleteTask,
    moveTask
  };
};
