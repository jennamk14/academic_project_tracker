import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from './database.js';
import { normalizeDate } from '../utils/date.js';

export class Task {
  static async create(projectId, taskData) {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    const {
      title,
      description = '',
      categoryId = null,
      status = 'todo',
      dueDate = null,
      color = null,
      priority = 'medium'
    } = taskData;

    const due_date = normalizeDate(dueDate);

    await db.run(
      `INSERT INTO tasks (
        id, project_id, title, description, category_id,
        status, due_date, color, priority, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, projectId, title, description, categoryId,
        status, due_date, color, priority, now, now
      ]
    );

    return this.getById(id);
  }

  static async getById(taskId) {
    const db = getDatabase();
    const task = await db.get(`
      SELECT
        t.*,
        c.id as category_id,
        c.name as category_name,
        c.color as category_color
      FROM tasks t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.id = ?
    `, [taskId]);

    if (!task) return null;

    // Transform to include category object
    return this._transformTask(task);
  }

  static async getByProject(projectId, filters = {}) {
    const db = getDatabase();
    let query = `
      SELECT
        t.*,
        c.id as category_id,
        c.name as category_name,
        c.color as category_color
      FROM tasks t
      LEFT JOIN categories c ON t.category_id = c.id
      WHERE t.project_id = ? AND t.archived = 0
    `;
    const params = [projectId];

    if (filters.status) {
      query += ' AND t.status = ?';
      params.push(filters.status);
    }

    if (filters.categoryId) {
      query += ' AND t.category_id = ?';
      params.push(filters.categoryId);
    }

    if (filters.priority) {
      query += ' AND t.priority = ?';
      params.push(filters.priority);
    }

    query += ' ORDER BY t.due_date ASC, t.created_at DESC';

    const tasks = await db.all(query, params);
    return (tasks || []).map(task => this._transformTask(task));
  }

  static _transformTask(task) {
    if (!task) return null;

    const transformed = {
      id: task.id,
      project_id: task.project_id,
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      due_date: task.due_date,
      color: task.color,
      created_at: task.created_at,
      updated_at: task.updated_at
    };

    // Add category object if exists
    if (task.category_name) {
      transformed.category = {
        id: task.category_id,
        name: task.category_name,
        color: task.category_color
      };
    }

    return transformed;
  }

  static async update(taskId, updates) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const allowedFields = ['title', 'description', 'category_id', 'status', 'due_date', 'color', 'priority', 'project_id'];

    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(updates)) {
      const dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
      if (allowedFields.includes(dbKey)) {
        const normalizedValue = dbKey === 'due_date' ? normalizeDate(value) : value;
        fields.push(`${dbKey} = ?`);
        values.push(normalizedValue);
      }
    }

    if (fields.length === 0) return this.getById(taskId);

    fields.push('updated_at = ?');
    values.push(now);
    values.push(taskId);

    const query = `UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`;
    await db.run(query, values);

    return this.getById(taskId);
  }

  static async archive(taskId) {
    const db = getDatabase();
    const now = new Date().toISOString();
    await db.run('UPDATE tasks SET archived = 1, updated_at = ? WHERE id = ?', [now, taskId]);
    return true;
  }

  static async unarchive(taskId) {
    const db = getDatabase();
    const now = new Date().toISOString();
    await db.run('UPDATE tasks SET archived = 0, updated_at = ? WHERE id = ?', [now, taskId]);
    return this.getById(taskId);
  }

  static async delete(taskId) {
    const db = getDatabase();
    await db.run('DELETE FROM tasks WHERE id = ?', [taskId]);
    return true;
  }

  static async updateStatus(taskId, newStatus) {
    return this.update(taskId, { status: newStatus });
  }

  static async getStats(projectId) {
    const db = getDatabase();
    const stats = await db.get(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status = 'todo' THEN 1 ELSE 0 END) as todo,
        SUM(CASE WHEN status = 'waiting' THEN 1 ELSE 0 END) as waiting,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END) as done
      FROM tasks
      WHERE project_id = ?
    `, [projectId]);

    return stats;
  }
}
