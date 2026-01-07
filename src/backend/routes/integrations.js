import express from 'express';
import { Task } from '../models/Task.js';
import { Project } from '../models/Project.js';
import { Tag } from '../models/Tag.js';
import { TaskTag } from '../models/TaskTag.js';
import { parseEmailMessage, parseSlackMessage } from '../utils/messageParser.js';

export const integrationRoutes = express.Router();

// Authentication middleware for webhook endpoints
function authenticateWebhook(req, res, next) {
  const token = req.headers['x-webhook-token'] || req.query.token;
  const expectedToken = process.env.WEBHOOK_TOKEN;

  if (!expectedToken) {
    return res.status(500).json({ error: 'Webhook token not configured on server' });
  }

  if (token !== expectedToken) {
    return res.status(401).json({ error: 'Invalid webhook token' });
  }

  next();
}

// Helper function to create task with tags
async function createTaskWithTags(projectId, title, description, tags) {
  // Create the task
  const task = await Task.create(projectId, {
    title,
    description,
    status: 'todo',
    priority: 'medium'
  });

  // Add tags to the task
  if (tags && tags.length > 0) {
    for (const tagName of tags) {
      // Find or create the tag
      const tag = await Tag.findOrCreate(tagName);
      // Associate tag with task
      await TaskTag.addTag(task.id, tag.id);
    }
  }

  return task;
}

// Email webhook endpoint
// Expected payload: { subject: string, body?: string, from?: string }
integrationRoutes.post('/webhook/email', authenticateWebhook, async (req, res) => {
  try {
    const { subject, body, from } = req.body;

    if (!subject) {
      return res.status(400).json({ error: 'Email subject is required' });
    }

    // Parse the email content
    const parsed = parseEmailMessage(subject, body);

    // Find the project if specified
    let projectId = null;
    if (parsed.projectName) {
      const project = await Project.findByName(parsed.projectName);
      if (project) {
        projectId = project.id;
      } else {
        // Project not found - you could create it or use a default
        return res.status(400).json({
          error: `Project "${parsed.projectName}" not found`,
          suggestion: 'Create the project first or omit the project name to use a default'
        });
      }
    }

    if (!projectId) {
      return res.status(400).json({
        error: 'No project specified or found',
        hint: 'Use format "ProjectName: Task description" in subject line'
      });
    }

    // Add notes from body if present
    const description = parsed.notes || '';

    // Create task with tags
    const task = await createTaskWithTags(
      projectId,
      parsed.taskDescription,
      description,
      parsed.tags
    );

    res.json({
      success: true,
      task,
      message: `Task created in project "${parsed.projectName}"`,
      tags: parsed.tags
    });

  } catch (error) {
    console.error('Email webhook error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Slack webhook endpoint
// Expected payload: { text: string, user_name?: string, channel_name?: string }
integrationRoutes.post('/webhook/slack', authenticateWebhook, async (req, res) => {
  try {
    const { text, user_name, channel_name } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Message text is required' });
    }

    // Parse the Slack message
    const parsed = parseSlackMessage(text, channel_name);

    // Find the project if specified
    let projectId = null;
    if (parsed.projectName) {
      const project = await Project.findByName(parsed.projectName);
      if (project) {
        projectId = project.id;
      } else {
        return res.status(400).json({
          error: `Project "${parsed.projectName}" not found`,
          suggestion: 'Create the project first or omit the project name'
        });
      }
    }

    if (!projectId) {
      return res.status(400).json({
        error: 'No project specified or found',
        hint: 'Use format "ProjectName: Task description" or include project name as hashtag'
      });
    }

    // Create task with tags
    const task = await createTaskWithTags(
      projectId,
      parsed.taskDescription,
      '',
      parsed.tags
    );

    res.json({
      success: true,
      task,
      message: `Task created in project "${parsed.projectName}" by ${user_name || 'unknown'}`,
      tags: parsed.tags
    });

  } catch (error) {
    console.error('Slack webhook error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Generic webhook endpoint (can be used for any integration)
integrationRoutes.post('/webhook/task', authenticateWebhook, async (req, res) => {
  try {
    const {
      message,
      projectName,
      tags = [],
      description = '',
      priority = 'medium',
      status = 'todo'
    } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Find the project
    let projectId = null;
    if (projectName) {
      const project = await Project.findByName(projectName);
      if (project) {
        projectId = project.id;
      } else {
        return res.status(400).json({
          error: `Project "${projectName}" not found`
        });
      }
    }

    if (!projectId) {
      return res.status(400).json({
        error: 'Project name is required'
      });
    }

    // Create task with tags
    const task = await Task.create(projectId, {
      title: message,
      description,
      status,
      priority
    });

    // Add tags
    if (tags && tags.length > 0) {
      for (const tagName of tags) {
        const tag = await Tag.findOrCreate(tagName);
        await TaskTag.addTag(task.id, tag.id);
      }
    }

    res.json({
      success: true,
      task,
      message: `Task created in project "${projectName}"`,
      tags
    });

  } catch (error) {
    console.error('Generic webhook error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint for webhooks
integrationRoutes.get('/webhook/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Webhook endpoints are operational',
    endpoints: {
      email: '/api/integrations/webhook/email',
      slack: '/api/integrations/webhook/slack',
      generic: '/api/integrations/webhook/task'
    }
  });
});
