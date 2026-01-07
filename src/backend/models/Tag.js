import { getDatabase } from './database.js';
import { v4 as uuidv4 } from 'uuid';

export class Tag {
  static async create(tagData) {
    const db = getDatabase();
    const query = `
      INSERT INTO tags (id, name, color)
      VALUES (?, ?, ?)
    `;
    const id = uuidv4();
    await db.run(query, [id, tagData.name, tagData.color || '#628EF1']);
    return { id, ...tagData };
  }

  static async getAll() {
    const db = getDatabase();
    const query = 'SELECT * FROM tags ORDER BY name';
    return await db.all(query);
  }

  static async getById(id) {
    const db = getDatabase();
    const query = 'SELECT * FROM tags WHERE id = ?';
    return await db.get(query, [id]);
  }

  static async update(id, tagData) {
    const db = getDatabase();
    const allowedFields = ['name', 'color'];
    const updates = [];
    const values = [];

    for (const [key, value] of Object.entries(tagData)) {
      if (allowedFields.includes(key)) {
        updates.push(`${key} = ?`);
        values.push(value);
      }
    }

    if (updates.length === 0) return null;

    values.push(id);
    const query = `UPDATE tags SET ${updates.join(', ')} WHERE id = ?`;
    await db.run(query, values);
    return await this.getById(id);
  }

  static async delete(id) {
    const db = getDatabase();
    const query = 'DELETE FROM tags WHERE id = ?';
    await db.run(query, [id]);
  }

  static async findByName(name) {
    const db = getDatabase();
    const query = 'SELECT * FROM tags WHERE LOWER(name) = LOWER(?)';
    return await db.get(query, [name]);
  }

  static async findOrCreate(name, color = '#628EF1') {
    const existing = await this.findByName(name);
    if (existing) {
      return existing;
    }
    return await this.create({ name, color });
  }
}
