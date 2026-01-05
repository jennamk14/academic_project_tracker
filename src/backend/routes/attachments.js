import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { Attachment } from '../models/Attachment.js';
import { Task } from '../models/Task.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, '../../../uploads');

// Ensure uploads directory exists
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(7);
    cb(null, `${timestamp}-${random}-${file.originalname}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

const router = express.Router();

// Get attachments for a task
router.get('/task/:taskId', async (req, res) => {
  try {
    const { taskId } = req.params;
    const attachments = await Attachment.getByTask(taskId);
    res.json(attachments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single attachment
router.get('/:attachmentId', async (req, res) => {
  try {
    const { attachmentId } = req.params;
    const attachment = await Attachment.getById(attachmentId);

    if (!attachment) {
      return res.status(404).json({ error: 'Attachment not found' });
    }

    res.json(attachment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Download attachment
router.get('/:attachmentId/download', async (req, res) => {
  try {
    const { attachmentId } = req.params;
    const attachment = await Attachment.getById(attachmentId);

    if (!attachment) {
      return res.status(404).json({ error: 'Attachment not found' });
    }

    const filepath = attachment.filepath;
    if (!fs.existsSync(filepath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    res.download(filepath, attachment.filename);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload attachment to task
router.post('/task/:taskId/upload', upload.single('file'), async (req, res) => {
  try {
    const { taskId } = req.params;

    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const task = await Task.getById(taskId);
    if (!task) {
      // Clean up uploaded file
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ error: 'Task not found' });
    }

    const attachment = await Attachment.create(taskId, {
      filename: req.file.originalname,
      filepath: req.file.path,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      sourceType: 'upload'
    });

    res.status(201).json(attachment);
  } catch (error) {
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: error.message });
  }
});

// Delete attachment
router.delete('/:attachmentId', async (req, res) => {
  try {
    const { attachmentId } = req.params;
    const attachment = await Attachment.getById(attachmentId);

    if (!attachment) {
      return res.status(404).json({ error: 'Attachment not found' });
    }

    // Delete file from disk
    if (fs.existsSync(attachment.filepath)) {
      fs.unlinkSync(attachment.filepath);
    }

    await Attachment.delete(attachmentId);
    res.json({ message: 'Attachment deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
