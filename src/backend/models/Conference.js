import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from './database.js';

export class Conference {
  static async create(conferenceData) {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    const {
      name,
      url = null,
      abstractDeadline = null,
      paperDeadline = null,
      notificationDate = null,
      location = null,
      website = null
    } = conferenceData;

    const stmt = await db.prepare(`
      INSERT INTO conferences (
        id, name, url, abstract_deadline, paper_deadline, 
        notification_date, location, website, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    await stmt.run(
      id, name, url, abstractDeadline, paperDeadline,
      notificationDate, location, website, now, now
    );

    return this.getById(id);
  }

  static async getById(conferenceId) {
    const db = getDatabase();
    const conference = await db.get(
      'SELECT * FROM conferences WHERE id = ?',
      [conferenceId]
    );
    return conference || null;
  }

  static async getAll() {
    const db = getDatabase();
    const conferences = await db.all(
      'SELECT * FROM conferences ORDER BY abstract_deadline ASC, paper_deadline ASC'
    );
    return conferences || [];
  }

  static async getUpcoming(daysAhead = 90) {
    const db = getDatabase();
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysAhead);

    const conferences = await db.all(`
      SELECT * FROM conferences
      WHERE (abstract_deadline > datetime('now') AND abstract_deadline < ?)
         OR (paper_deadline > datetime('now') AND paper_deadline < ?)
      ORDER BY 
        CASE 
          WHEN abstract_deadline IS NOT NULL THEN abstract_deadline
          ELSE paper_deadline
        END ASC
    `, [futureDate.toISOString(), futureDate.toISOString()]);

    return conferences || [];
  }

  static async update(conferenceId, updates) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const allowedFields = [
      'name', 'url', 'abstract_deadline', 'paper_deadline',
      'notification_date', 'location', 'website'
    ];

    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(updates)) {
      const dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
      if (allowedFields.includes(dbKey)) {
        fields.push(`${dbKey} = ?`);
        values.push(value);
      }
    }

    if (fields.length === 0) return this.getById(conferenceId);

    fields.push('updated_at = ?');
    values.push(now);
    values.push(conferenceId);

    const query = `UPDATE conferences SET ${fields.join(', ')} WHERE id = ?`;
    await db.run(query, values);

    return this.getById(conferenceId);
  }

  static async delete(conferenceId) {
    const db = getDatabase();
    await db.run('DELETE FROM conferences WHERE id = ?', [conferenceId]);
    return true;
  }
}
