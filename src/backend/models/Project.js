import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from './database.js';

export class Project {
  static async create(name, description = '', color = '#3b82f6') {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    const stmt = await db.prepare(`
      INSERT INTO projects (id, name, description, color, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    await stmt.run(id, name, description, color, now, now);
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
      'SELECT * FROM projects ORDER BY created_at DESC'
    );
    return projects || [];
  }

  static async update(projectId, updates) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const allowedFields = ['name', 'description', 'color'];

    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        values.push(value);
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

  static async delete(projectId) {
    const db = getDatabase();
    await db.run('DELETE FROM projects WHERE id = ?', [projectId]);
    return true;
  }
}
