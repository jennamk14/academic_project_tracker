import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from './database.js';

export class ChecklistItem {
  static async create(itemData) {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    const { taskId, content, completed = 0, position = 0 } = itemData;

    await db.run(
      `INSERT INTO checklist_items (id, task_id, content, completed, position, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, taskId, content, completed, position, now, now]
    );

    return this.getById(id);
  }

  static async getById(itemId) {
    const db = getDatabase();
    const item = await db.get(
      'SELECT * FROM checklist_items WHERE id = ?',
      [itemId]
    );
    return item || null;
  }

  static async getByTaskId(taskId) {
    const db = getDatabase();
    const items = await db.all(
      'SELECT * FROM checklist_items WHERE task_id = ? ORDER BY position ASC, created_at ASC',
      [taskId]
    );
    return items || [];
  }

  static async update(itemId, updates) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const allowedFields = ['content', 'completed', 'position'];

    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    }

    if (fields.length === 0) return this.getById(itemId);

    fields.push('updated_at = ?');
    values.push(now);
    values.push(itemId);

    const query = `UPDATE checklist_items SET ${fields.join(', ')} WHERE id = ?`;
    await db.run(query, values);

    return this.getById(itemId);
  }

  static async delete(itemId) {
    const db = getDatabase();
    await db.run('DELETE FROM checklist_items WHERE id = ?', [itemId]);
    return true;
  }

  static async deleteByTaskId(taskId) {
    const db = getDatabase();
    await db.run('DELETE FROM checklist_items WHERE task_id = ?', [taskId]);
    return true;
  }
}
