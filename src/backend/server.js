import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeDatabase } from './models/database.js';
import { seedProjects } from './models/seedProjects.js';
import { seedConferences } from './models/seedConferences.js';
import { assignColorsToProjects } from './models/assignProjectColors.js';

// Import routes
import projectRoutes from './routes/projects.js';
import taskRoutes from './routes/tasks.js';
import conferenceRoutes from './routes/conferences.js';
import attachmentRoutes from './routes/attachments.js';
import checklistRoutes from './routes/checklist.js';
import { tagRoutes } from './routes/tags.js';
import goalRoutes from './routes/goals.js';
import { integrationRoutes } from './routes/integrations.js';

// Load environment variables
dotenv.config();

// Setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Initialize database and seed data
await initializeDatabase();
await seedProjects();
await seedConferences();
await assignColorsToProjects();

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// API Routes
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/conferences', conferenceRoutes);
app.use('/api/attachments', attachmentRoutes);
app.use('/api/checklist', checklistRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/integrations', integrationRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Project Tracker server running on http://localhost:${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;
