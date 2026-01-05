import express from 'express';
import { Conference } from '../models/Conference.js';

const router = express.Router();

// Get all conferences
router.get('/', async (req, res) => {
  try {
    const conferences = await Conference.getAll();
    res.json(conferences);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get upcoming conferences
router.get('/upcoming', async (req, res) => {
  try {
    const { daysAhead = 90 } = req.query;
    const conferences = await Conference.getUpcoming(parseInt(daysAhead));
    res.json(conferences);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single conference
router.get('/:conferenceId', async (req, res) => {
  try {
    const { conferenceId } = req.params;
    const conference = await Conference.getById(conferenceId);

    if (!conference) {
      return res.status(404).json({ error: 'Conference not found' });
    }

    res.json(conference);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create conference
router.post('/', async (req, res) => {
  try {
    const {
      name,
      url,
      abstractDeadline,
      paperDeadline,
      notificationDate,
      location,
      website
    } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Conference name is required' });
    }

    const conference = await Conference.create({
      name,
      url,
      abstractDeadline,
      paperDeadline,
      notificationDate,
      location,
      website
    });

    res.status(201).json(conference);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update conference
router.put('/:conferenceId', async (req, res) => {
  try {
    const { conferenceId } = req.params;
    const conference = await Conference.getById(conferenceId);

    if (!conference) {
      return res.status(404).json({ error: 'Conference not found' });
    }

    const updated = await Conference.update(conferenceId, req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete conference
router.delete('/:conferenceId', async (req, res) => {
  try {
    const { conferenceId } = req.params;
    const conference = await Conference.getById(conferenceId);

    if (!conference) {
      return res.status(404).json({ error: 'Conference not found' });
    }

    await Conference.delete(conferenceId);
    res.json({ message: 'Conference deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
