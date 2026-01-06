import express from 'express';
import { Task } from '../models/Task.js';
import { Project } from '../models/Project.js';
import { Attachment } from '../models/Attachment.js';

const router = express.Router();

// Get tasks for a project
router.get('/project/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const { status, categoryId, priority } = req.query;

    const filters = {};
    if (status) filters.status = status;
    if (categoryId) filters.categoryId = categoryId;
    if (priority) filters.priority = priority;

    const tasks = await Task.getByProject(projectId, filters);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single task with attachments
router.get('/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const task = await Task.getById(taskId);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const attachments = await Attachment.getByTask(taskId);

    res.json({
      ...task,
      attachments
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create task
router.post('/', async (req, res) => {
  try {
    const { projectId, title, description, categoryId, status, dueDate, color, priority } = req.body;

    if (!projectId || !title) {
      return res.status(400).json({ error: 'Project ID and title are required' });
    }

    const project = await Project.getById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const task = await Task.create(projectId, {
      title,
      description,
      categoryId,
      status,
      dueDate,
      color,
      priority
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update task
router.put('/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const task = await Task.getById(taskId);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const updated = await Task.update(taskId, req.body);
    const attachments = await Attachment.getByTask(taskId);

    res.json({
      ...updated,
      attachments
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update task status (move between columns)
router.patch('/:taskId/status', async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const task = await Task.getById(taskId);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const updated = await Task.updateStatus(taskId, status);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Archive task
router.patch('/:taskId/archive', async (req, res) => {
  try {
    const { taskId } = req.params;
    const task = await Task.getById(taskId);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await Task.archive(taskId);
    res.json({ message: 'Task archived' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Unarchive task
router.patch('/:taskId/unarchive', async (req, res) => {
  try {
    const { taskId } = req.params;
    await Task.unarchive(taskId);
    const task = await Task.getById(taskId);
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete task
router.delete('/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const task = await Task.getById(taskId);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Delete attachments first
    await Attachment.deleteByTask(taskId);
    await Task.delete(taskId);

    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
