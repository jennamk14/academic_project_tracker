import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from './database.js';
import { normalizeDate } from '../utils/date.js';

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

    const abstract_deadline = normalizeDate(abstractDeadline);
    const paper_deadline = normalizeDate(paperDeadline);
    const notification_date = normalizeDate(notificationDate);

    await db.run(
      `INSERT INTO conferences (
        id, name, url, abstract_deadline, paper_deadline,
        notification_date, location, website, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, name, url, abstract_deadline, paper_deadline,
        notification_date, location, website, now, now
      ]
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
      `SELECT * FROM conferences
       ORDER BY 
         CASE WHEN COALESCE(paper_deadline, abstract_deadline) IS NULL THEN 1 ELSE 0 END,
         COALESCE(paper_deadline, abstract_deadline) ASC`
    );
    return conferences || [];
  }

  static async getUpcoming(daysAhead = 90) {
    const db = getDatabase();
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysAhead);
    // Use YYYY-MM-DD for reliable SQLite date() comparisons
    const upperBound = futureDate.toISOString().slice(0, 10);

    const conferences = await db.all(
      `SELECT * FROM conferences
       WHERE (
         abstract_deadline IS NOT NULL
         AND date(abstract_deadline) >= date('now')
         AND date(abstract_deadline) <= date(?)
       ) OR (
         paper_deadline IS NOT NULL
         AND date(paper_deadline) >= date('now')
         AND date(paper_deadline) <= date(?)
       )
       ORDER BY 
         CASE WHEN COALESCE(paper_deadline, abstract_deadline) IS NULL THEN 1 ELSE 0 END,
         COALESCE(paper_deadline, abstract_deadline) ASC`,
      [upperBound, upperBound]
    );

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
        const normalizedValue = ['abstract_deadline', 'paper_deadline', 'notification_date'].includes(dbKey)
          ? normalizeDate(value)
          : value;
        fields.push(`${dbKey} = ?`);
        values.push(normalizedValue);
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
