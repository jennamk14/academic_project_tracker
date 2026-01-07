# Email and Slack Integration Setup

This guide explains how to create tasks in your Project Tracker from email or Slack using webhooks.

## Overview

The integration system allows you to:
- Create tasks by forwarding emails or sending Slack messages
- Automatically parse project names from message format: `ProjectName: Task description`
- Auto-tag tasks using hashtags like `#KABR` or `#SmartWilds`
- Secure webhooks with authentication tokens

## Quick Start

### 1. Configure Webhook Token

First, set a secure webhook token in your `.env` file:

```bash
WEBHOOK_TOKEN=your-random-secure-token-here
```

**Generate a secure token:**
```bash
# On macOS/Linux
openssl rand -hex 32

# Or use Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2. Start Your Server

```bash
npm run dev
```

Your webhook endpoints will be available at:
- Email: `http://localhost:5050/api/integrations/webhook/email`
- Slack: `http://localhost:5050/api/integrations/webhook/slack`
- Generic: `http://localhost:5050/api/integrations/webhook/task`

## Message Format

### Project Name
Use one of these formats to specify the project:

```
ProjectName: Task description
```

Example:
```
KABR: Fix authentication bug
SmartWilds: Update data pipeline
```

### Tags
Add hashtags anywhere in your message:

```
KABR: Fix bug #urgent #backend
```

Tags will be automatically created if they don't exist and applied to the task.

## Email Integration

### Option 1: Using Zapier (Recommended)

1. **Create a Zapier Account** at [zapier.com](https://zapier.com)

2. **Create a New Zap:**
   - Trigger: **Email by Zapier** → "Send Inbound Emails"
   - Action: **Webhooks by Zapier** → "POST"

3. **Configure the Email Trigger:**
   - Zapier will give you a custom email address like: `zapier+abc123@zapier.com`
   - Forward emails to this address to create tasks

4. **Configure the Webhook Action:**
   - URL: `http://your-server:5050/api/integrations/webhook/email`
   - Payload Type: `json`
   - Data:
     ```json
     {
       "subject": "{{subject}}",
       "body": "{{body_plain}}",
       "from": "{{from}}"
     }
     ```
   - Headers:
     - `Content-Type`: `application/json`
     - `x-webhook-token`: `your-webhook-token-here`

5. **Test the Zap** and turn it on!

### Option 2: Using SendGrid Inbound Parse

1. **Create SendGrid Account** at [sendgrid.com](https://sendgrid.com)

2. **Configure Inbound Parse:**
   - Go to Settings → Inbound Parse
   - Add your domain or use a SendGrid subdomain
   - Set destination URL: `http://your-server:5050/api/integrations/webhook/email?token=your-webhook-token`

3. **Forward emails** to your configured address

### Email Examples

**Simple task:**
```
To: tasks@yourdomain.com
Subject: KABR: Fix login redirect issue
```

**With tags:**
```
To: tasks@yourdomain.com
Subject: SmartWilds: Update documentation #urgent #docs
```

**With detailed description:**
```
To: tasks@yourdomain.com
Subject: KABR: Implement password reset
Body:
Users need to be able to reset their passwords via email.
Requirements:
- Email verification
- Secure token generation
- 24-hour expiration
```

## Slack Integration

### Using Slack Workflows (Recommended)

1. **Open Slack** and go to your workspace

2. **Create a Workflow:**
   - Click on your workspace name → Tools → Workflow Builder
   - Click "Create" → "Shortcut"
   - Name it "Create Task"

3. **Add a Form Step:**
   - Add a form with fields:
     - `message` (required, short text)
     - `project` (optional, short text)

4. **Add a Send Webhook Step:**
   - URL: `http://your-server:5050/api/integrations/webhook/slack`
   - Method: POST
   - Headers: `x-webhook-token: your-webhook-token`
   - Body:
     ```json
     {
       "text": "{{message}}",
       "user_name": "{{user}}",
       "channel_name": "{{channel}}"
     }
     ```

5. **Publish the Workflow**

### Using Slack Slash Commands (Advanced)

1. **Create a Slack App:**
   - Go to [api.slack.com/apps](https://api.slack.com/apps)
   - Click "Create New App" → "From scratch"
   - Name it "Task Creator" and select your workspace

2. **Create a Slash Command:**
   - Go to "Slash Commands" in your app settings
   - Click "Create New Command"
   - Command: `/task`
   - Request URL: `http://your-server:5050/api/integrations/webhook/slack`
   - Short Description: "Create a new task"
   - Usage Hint: `ProjectName: Task description #tag1 #tag2`

3. **Install App to Workspace**

4. **Configure Request Headers:**
   - Add custom header: `x-webhook-token: your-webhook-token`

### Slack Examples

**Create a task:**
```
/task KABR: Fix authentication bug #urgent
```

**With multiple tags:**
```
/task SmartWilds: Update data pipeline #backend #maintenance #priority
```

## Generic Webhook (for custom integrations)

You can also use the generic webhook endpoint for custom integrations:

**Endpoint:** `POST /api/integrations/webhook/task`

**Headers:**
```
Content-Type: application/json
x-webhook-token: your-webhook-token-here
```

**Body:**
```json
{
  "projectName": "KABR",
  "message": "Fix the authentication bug",
  "description": "Users are experiencing login issues",
  "tags": ["urgent", "backend"],
  "priority": "high",
  "status": "todo"
}
```

**Response:**
```json
{
  "success": true,
  "task": {
    "id": "task-uuid",
    "title": "Fix the authentication bug",
    "project_id": "project-uuid",
    "status": "todo",
    "priority": "high"
  },
  "message": "Task created in project \"KABR\"",
  "tags": ["urgent", "backend"]
}
```

## Testing

### Test with cURL

**Email webhook:**
```bash
curl -X POST http://localhost:5050/api/integrations/webhook/email \
  -H "Content-Type: application/json" \
  -H "x-webhook-token: your-webhook-token-here" \
  -d '{
    "subject": "KABR: Test task #testing",
    "body": "This is a test task from email"
  }'
```

**Slack webhook:**
```bash
curl -X POST http://localhost:5050/api/integrations/webhook/slack \
  -H "Content-Type: application/json" \
  -H "x-webhook-token: your-webhook-token-here" \
  -d '{
    "text": "SmartWilds: Test task from Slack #testing",
    "user_name": "test_user"
  }'
```

**Generic webhook:**
```bash
curl -X POST http://localhost:5050/api/integrations/webhook/task \
  -H "Content-Type: application/json" \
  -H "x-webhook-token: your-webhook-token-here" \
  -d '{
    "projectName": "KABR",
    "message": "Generic test task",
    "tags": ["test"]
  }'
```

### Health Check

Check if webhooks are working:
```bash
curl http://localhost:5050/api/integrations/webhook/health
```

## Troubleshooting

### "Invalid webhook token" error
- Check that `WEBHOOK_TOKEN` is set in your `.env` file
- Ensure the token in your request header matches the `.env` value
- Restart your server after changing `.env`

### "Project not found" error
- Make sure the project exists in your system
- Check that the project name matches exactly (case-insensitive)
- Create the project first, then try creating the task

### "No project specified" error
- Include project name in format: `ProjectName: Task description`
- Or use the generic webhook with `projectName` field

### Tasks not appearing
- Check server logs for errors
- Verify the webhook is receiving requests
- Test with cURL first to isolate integration issues

## Security Notes

1. **Keep your webhook token secret** - treat it like a password
2. **Use HTTPS in production** - never send tokens over HTTP
3. **Consider IP whitelisting** - restrict webhook access to trusted sources
4. **Rotate tokens periodically** - update WEBHOOK_TOKEN regularly
5. **Monitor webhook usage** - watch server logs for suspicious activity

## Advanced: Exposing Local Server for Testing

For testing with external services like Zapier/Slack, expose your local server:

### Using ngrok (Recommended)
```bash
# Install ngrok
brew install ngrok  # macOS
# or download from ngrok.com

# Expose your local server
ngrok http 5050

# Use the provided HTTPS URL in your webhook configurations
```

### Using localtunnel
```bash
# Install localtunnel
npm install -g localtunnel

# Expose your server
lt --port 5050

# Use the provided URL
```

## Production Deployment

When deploying to production:

1. **Set a strong WEBHOOK_TOKEN**
2. **Use HTTPS** (required for Slack, recommended for all)
3. **Set up proper error logging**
4. **Consider rate limiting** to prevent abuse
5. **Monitor webhook endpoints** for performance and errors

## Support

For issues or questions:
- Check the server logs for detailed error messages
- Verify your `.env` configuration
- Test with cURL before setting up external integrations
