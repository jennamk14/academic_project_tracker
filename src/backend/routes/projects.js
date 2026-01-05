import express from 'express';
import { Project } from '../models/Project.js';
import { Task } from '../models/Task.js';

const router = express.Router();

// Get all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.getAll();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single project with tasks and stats
router.get('/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.getById(projectId);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const tasks = await Task.getByProject(projectId);
    const stats = await Task.getStats(projectId);

    res.json({
      ...project,
      tasks,
      stats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create project
router.post('/', async (req, res) => {
  try {
    const { name, description = '', color = '#3b82f6' } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({ error: 'Project name is required' });
    }

    const project = await Project.create(name, description, color);
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update project
router.put('/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.getById(projectId);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const updated = await Project.update(projectId, req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete project
router.delete('/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.getById(projectId);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await Project.delete(projectId);
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
