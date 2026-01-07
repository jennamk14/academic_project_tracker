import express from 'express';
import { Goal } from '../models/Goal.js';

const router = express.Router();

// Get all goals with optional filters
router.get('/', async (req, res) => {
  try {
    const { goalType, status } = req.query;
    const goals = await Goal.getAll({ goalType, status });
    res.json(goals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single goal
router.get('/:goalId', async (req, res) => {
  try {
    const { goalId } = req.params;
    const goal = await Goal.getById(goalId);

    if (!goal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    res.json(goal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create goal
router.post('/', async (req, res) => {
  try {
    const {
      goalType,
      title,
      description,
      startDate,
      endDate,
      status,
      taskIds = [],
      projectIds = []
    } = req.body;

    if (!goalType || !['weekly', 'monthly', 'yearly'].includes(goalType)) {
      return res.status(400).json({ error: 'Valid goal type (weekly, monthly, yearly) is required' });
    }

    const goal = await Goal.create({
      goalType,
      title,
      description,
      startDate,
      endDate,
      status
    });

    // Associate tasks and projects
    if (taskIds.length > 0) {
      await Goal.setTasks(goal.id, taskIds);
    }
    if (projectIds.length > 0) {
      await Goal.setProjects(goal.id, projectIds);
    }

    // Fetch complete goal with associations
    const completeGoal = await Goal.getById(goal.id);
    res.status(201).json(completeGoal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update goal
router.put('/:goalId', async (req, res) => {
  try {
    const { goalId } = req.params;
    const goal = await Goal.getById(goalId);

    if (!goal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    const { taskIds, projectIds, ...updates } = req.body;

    // Update goal fields
    const updated = await Goal.update(goalId, updates);

    // Update associations if provided
    if (taskIds !== undefined) {
      await Goal.setTasks(goalId, taskIds);
    }
    if (projectIds !== undefined) {
      await Goal.setProjects(goalId, projectIds);
    }

    // Fetch complete goal with associations
    const completeGoal = await Goal.getById(goalId);
    res.json(completeGoal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete goal
router.delete('/:goalId', async (req, res) => {
  try {
    const { goalId } = req.params;
    const goal = await Goal.getById(goalId);

    if (!goal) {
      return res.status(404).json({ error: 'Goal not found' });
    }

    await Goal.delete(goalId);
    res.json({ message: 'Goal deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add task to goal
router.post('/:goalId/tasks/:taskId', async (req, res) => {
  try {
    const { goalId, taskId } = req.params;
    await Goal.addTask(goalId, taskId);
    const goal = await Goal.getById(goalId);
    res.json(goal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove task from goal
router.delete('/:goalId/tasks/:taskId', async (req, res) => {
  try {
    const { goalId, taskId } = req.params;
    await Goal.removeTask(goalId, taskId);
    const goal = await Goal.getById(goalId);
    res.json(goal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add project to goal
router.post('/:goalId/projects/:projectId', async (req, res) => {
  try {
    const { goalId, projectId } = req.params;
    await Goal.addProject(goalId, projectId);
    const goal = await Goal.getById(goalId);
    res.json(goal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove project from goal
router.delete('/:goalId/projects/:projectId', async (req, res) => {
  try {
    const { goalId, projectId } = req.params;
    await Goal.removeProject(goalId, projectId);
    const goal = await Goal.getById(goalId);
    res.json(goal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
