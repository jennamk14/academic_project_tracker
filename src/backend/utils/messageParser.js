/**
 * Parses a message to extract project name, tags, and task description
 * Supports formats like:
 * - "KABR: Fix the bug #urgent #backend"
 * - "Fix the bug #KABR #urgent"
 */
export function parseTaskMessage(message) {
  if (!message || typeof message !== 'string') {
    return { projectName: null, taskDescription: message, tags: [] };
  }

  let projectName = null;
  let taskDescription = message.trim();
  const tags = [];

  // Extract hashtags (e.g., #KABR, #urgent, #SmartWilds)
  const hashtagRegex = /#(\w+)/g;
  let match;
  while ((match = hashtagRegex.exec(message)) !== null) {
    tags.push(match[1]);
  }

  // Remove hashtags from the description
  taskDescription = taskDescription.replace(hashtagRegex, '').trim();

  // Check for "ProjectName: Description" format
  const colonMatch = taskDescription.match(/^([^:]+):\s*(.+)$/);
  if (colonMatch) {
    projectName = colonMatch[1].trim();
    taskDescription = colonMatch[2].trim();
  }

  // Clean up extra whitespace
  taskDescription = taskDescription.replace(/\s+/g, ' ').trim();

  return {
    projectName,
    taskDescription,
    tags
  };
}

/**
 * Parses email content to extract task information
 * Subject line becomes the task, body can contain additional details
 */
export function parseEmailMessage(subject, body = '') {
  const parsed = parseTaskMessage(subject);

  // If body exists and has content, append it as notes
  if (body && body.trim()) {
    parsed.notes = body.trim();
  }

  return parsed;
}

/**
 * Parses Slack message format
 * Handles both slash commands and regular messages
 */
export function parseSlackMessage(text, channel = null) {
  const parsed = parseTaskMessage(text);

  // Add channel as metadata if provided
  if (channel) {
    parsed.source = { type: 'slack', channel };
  }

  return parsed;
}
