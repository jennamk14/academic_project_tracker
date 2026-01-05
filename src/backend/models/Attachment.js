import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from './database.js';

export class Attachment {
  static async create(taskId, fileData) {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    const {
      filename,
      filepath,
      fileType = null,
      fileSize = 0,
      sourceType = 'upload'
    } = fileData;

    const stmt = await db.prepare(`
      INSERT INTO attachments (
        id, task_id, filename, filepath, file_type, file_size, source_type, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    await stmt.run(
      id, taskId, filename, filepath, fileType, fileSize, sourceType, now
    );

    return this.getById(id);
  }

  static async getById(attachmentId) {
    const db = getDatabase();
    const attachment = await db.get(
      'SELECT * FROM attachments WHERE id = ?',
      [attachmentId]
    );
    return attachment || null;
  }

  static async getByTask(taskId) {
    const db = getDatabase();
    const attachments = await db.all(
      'SELECT * FROM attachments WHERE task_id = ? ORDER BY created_at DESC',
      [taskId]
    );
    return attachments || [];
  }

  static async delete(attachmentId) {
    const db = getDatabase();
    const attachment = await this.getById(attachmentId);
    if (!attachment) return false;

    await db.run('DELETE FROM attachments WHERE id = ?', [attachmentId]);
    return true;
  }

  static async deleteByTask(taskId) {
    const db = getDatabase();
    await db.run('DELETE FROM attachments WHERE task_id = ?', [taskId]);
    return true;
  }
}
