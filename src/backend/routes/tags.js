import express from 'express';
import { Tag } from '../models/Tag.js';
import { TaskTag } from '../models/TaskTag.js';

export const tagRoutes = express.Router();

// Get all tags
tagRoutes.get('/', async (req, res) => {
  try {
    const tags = await Tag.getAll();
    res.json(tags);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new tag
tagRoutes.post('/', async (req, res) => {
  try {
    const { name, color } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Tag name is required' });
    }
    const tag = await Tag.create({ name, color });
    res.json(tag);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get tags for a specific task
tagRoutes.get('/task/:taskId', async (req, res) => {
  try {
    const tags = await TaskTag.getByTaskId(req.params.taskId);
    res.json(tags);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add tag to task
tagRoutes.post('/task/:taskId/add/:tagId', async (req, res) => {
  try {
    await TaskTag.addTag(req.params.taskId, req.params.tagId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove tag from task
tagRoutes.delete('/task/:taskId/remove/:tagId', async (req, res) => {
  try {
    await TaskTag.removeTag(req.params.taskId, req.params.tagId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Set all tags for a task
tagRoutes.post('/task/:taskId', async (req, res) => {
  try {
    const { tagIds } = req.body;
    await TaskTag.setTags(req.params.taskId, tagIds || []);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a tag
tagRoutes.put('/:tagId', async (req, res) => {
  try {
    const tag = await Tag.update(req.params.tagId, req.body);
    res.json(tag);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a tag
tagRoutes.delete('/:tagId', async (req, res) => {
  try {
    await Tag.delete(req.params.tagId);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
