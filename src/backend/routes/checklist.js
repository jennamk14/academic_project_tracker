import express from 'express';
import { ChecklistItem } from '../models/ChecklistItem.js';

const router = express.Router();

// Get checklist items for a task
router.get('/task/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const items = await ChecklistItem.getByTaskId(taskId);
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create checklist item
router.post('/', async (req, res) => {
  try {
    const { taskId, content, position } = req.body;

    if (!taskId || !content) {
      return res.status(400).json({ error: 'Task ID and content are required' });
    }

    const item = await ChecklistItem.create({ taskId, content, position });
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update checklist item
router.put('/:itemId', async (req, res) => {
  try {
    const { itemId } = req.params;
    const item = await ChecklistItem.getById(itemId);

    if (!item) {
      return res.status(404).json({ error: 'Checklist item not found' });
    }

    const updated = await ChecklistItem.update(itemId, req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete checklist item
router.delete('/:itemId', async (req, res) => {
  try {
    const { itemId } = req.params;
    const item = await ChecklistItem.getById(itemId);

    if (!item) {
      return res.status(404).json({ error: 'Checklist item not found' });
    }

    await ChecklistItem.delete(itemId);
    res.json({ message: 'Checklist item deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
