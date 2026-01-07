import { getDatabase } from './database.js';

export class TaskTag {
  static async addTag(taskId, tagId) {
    const db = getDatabase();
    const query = `
      INSERT OR IGNORE INTO task_tags (task_id, tag_id)
      VALUES (?, ?)
    `;
    await db.run(query, [taskId, tagId]);
  }

  static async removeTag(taskId, tagId) {
    const db = getDatabase();
    const query = 'DELETE FROM task_tags WHERE task_id = ? AND tag_id = ?';
    await db.run(query, [taskId, tagId]);
  }

  static async getByTaskId(taskId) {
    const db = getDatabase();
    const query = `
      SELECT t.* FROM tags t
      JOIN task_tags tt ON t.id = tt.tag_id
      WHERE tt.task_id = ?
      ORDER BY t.name
    `;
    return await db.all(query, [taskId]);
  }

  static async setTags(taskId, tagIds) {
    const db = getDatabase();
    // Remove all existing tags for this task
    await db.run('DELETE FROM task_tags WHERE task_id = ?', [taskId]);
    
    // Add new tags
    if (tagIds && tagIds.length > 0) {
      for (const tagId of tagIds) {
        await db.run('INSERT INTO task_tags (task_id, tag_id) VALUES (?, ?)', [taskId, tagId]);
      }
    }
  }
}
