import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from './database.js';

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

    const stmt = await db.prepare(`
      INSERT INTO tasks (
        id, project_id, title, description, category_id, 
        status, due_date, color, priority, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    await stmt.run(
      id, projectId, title, description, categoryId,
      status, dueDate, color, priority, now, now
    );

    return this.getById(id);
  }

  static async getById(taskId) {
    const db = getDatabase();
    const task = await db.get(
      'SELECT * FROM tasks WHERE id = ?',
      [taskId]
    );
    return task || null;
  }

  static async getByProject(projectId, filters = {}) {
    const db = getDatabase();
    let query = 'SELECT * FROM tasks WHERE project_id = ?';
    const params = [projectId];

    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }

    if (filters.categoryId) {
      query += ' AND category_id = ?';
      params.push(filters.categoryId);
    }

    if (filters.priority) {
      query += ' AND priority = ?';
      params.push(filters.priority);
    }

    query += ' ORDER BY due_date ASC, created_at DESC';

    const tasks = await db.all(query, params);
    return tasks || [];
  }

  static async update(taskId, updates) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const allowedFields = ['title', 'description', 'category_id', 'status', 'due_date', 'color', 'priority'];
    
    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(updates)) {
      const dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
      if (allowedFields.includes(dbKey)) {
        fields.push(`${dbKey} = ?`);
        values.push(value);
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
