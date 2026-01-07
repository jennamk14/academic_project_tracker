import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from './database.js';
import { normalizeDate } from '../utils/date.js';

export class Project {
  static async create(name, description = '', color = '#3b82f6', status = 'ideation') {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    await db.run(
      `INSERT INTO projects (id, name, description, color, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, name, description, color, status, now, now]
    );

    return this.getById(id);
  }

  static async getById(projectId) {
    const db = getDatabase();
    const project = await db.get(
      'SELECT * FROM projects WHERE id = ?',
      [projectId]
    );
    return project || null;
  }

  static async getAll() {
    const db = getDatabase();
    const projects = await db.all(
      'SELECT * FROM projects WHERE archived = 0 ORDER BY created_at DESC'
    );
    return projects || [];
  }

  static async update(projectId, updates) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const allowedFields = ['name', 'description', 'color', 'status', 'due_date', 'project_type', 'venue', 'priority', 'next_steps', 'paper_link', 'collaborators', 'archived'];

    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        const normalizedValue = key === 'due_date' ? normalizeDate(value) : value;
        fields.push(`${key} = ?`);
        values.push(normalizedValue);
      }
    }

    if (fields.length === 0) return this.getById(projectId);

    fields.push('updated_at = ?');
    values.push(now);
    values.push(projectId);

    const query = `UPDATE projects SET ${fields.join(', ')} WHERE id = ?`;
    await db.run(query, values);

    return this.getById(projectId);
  }

  static async getWithTaskCount() {
    const db = getDatabase();
    const projects = await db.all(`
      SELECT
        p.*,
        COUNT(DISTINCT tp.task_id) as task_count,
        SUM(CASE WHEN t.status = 'done' AND t.archived = 0 THEN 1 ELSE 0 END) as completed_count
      FROM projects p
      LEFT JOIN task_projects tp ON p.id = tp.project_id
      LEFT JOIN tasks t ON tp.task_id = t.id AND t.archived = 0
      WHERE p.archived = 0
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `);
    return projects || [];
  }

  static async archive(projectId) {
    const db = getDatabase();
    const now = new Date().toISOString();
    await db.run('UPDATE projects SET archived = 1, updated_at = ? WHERE id = ?', [now, projectId]);
    return true;
  }

  static async unarchive(projectId) {
    const db = getDatabase();
    const now = new Date().toISOString();
    await db.run('UPDATE projects SET archived = 0, updated_at = ? WHERE id = ?', [now, projectId]);
    return this.getById(projectId);
  }

  static async delete(projectId) {
    const db = getDatabase();
    await db.run('DELETE FROM projects WHERE id = ?', [projectId]);
    return true;
  }

  static async findByName(name) {
    const db = getDatabase();
    const project = await db.get(
      'SELECT * FROM projects WHERE LOWER(name) = LOWER(?) AND archived = 0',
      [name]
    );
    return project || null;
  }
}
