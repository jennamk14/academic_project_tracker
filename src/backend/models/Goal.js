import { v4 as uuidv4 } from 'uuid';
import { getDatabase } from './database.js';
import { normalizeDate } from '../utils/date.js';

export class Goal {
  static async create(goalData) {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    const {
      goalType,
      title = '',
      description = '',
      startDate = null,
      endDate = null,
      status = 'active'
    } = goalData;

    const start_date = normalizeDate(startDate);
    const end_date = normalizeDate(endDate);

    await db.run(
      `INSERT INTO goals (
        id, goal_type, title, description, start_date, end_date, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, goalType, title, description, start_date, end_date, status, now, now]
    );

    return this.getById(id);
  }

  static async getById(goalId) {
    const db = getDatabase();
    const goal = await db.get('SELECT * FROM goals WHERE id = ?', [goalId]);
    
    if (!goal) return null;

    // Fetch associated tasks and projects
    const tasks = await db.all(
      `SELECT t.* FROM tasks t
       INNER JOIN goal_tasks gt ON t.id = gt.task_id
       WHERE gt.goal_id = ? AND t.archived = 0
       ORDER BY t.due_date ASC`,
      [goalId]
    );

    const projects = await db.all(
      `SELECT p.* FROM projects p
       INNER JOIN goal_projects gp ON p.id = gp.project_id
       WHERE gp.goal_id = ? AND p.archived = 0
       ORDER BY p.due_date ASC`,
      [goalId]
    );

    return {
      ...goal,
      tasks: tasks || [],
      projects: projects || []
    };
  }

  static async getAll(filters = {}) {
    const db = getDatabase();
    let query = 'SELECT * FROM goals WHERE 1=1';
    const params = [];

    if (filters.goalType) {
      query += ' AND goal_type = ?';
      params.push(filters.goalType);
    }

    if (filters.status) {
      query += ' AND status = ?';
      params.push(filters.status);
    }

    query += ' ORDER BY start_date DESC, created_at DESC';

    const goals = await db.all(query, params);
    
    // Fetch associated data for each goal
    const goalsWithData = await Promise.all(
      (goals || []).map(async (goal) => {
        const tasks = await db.all(
          `SELECT t.* FROM tasks t
           INNER JOIN goal_tasks gt ON t.id = gt.task_id
           WHERE gt.goal_id = ? AND t.archived = 0`,
          [goal.id]
        );

        const projects = await db.all(
          `SELECT p.* FROM projects p
           INNER JOIN goal_projects gp ON p.id = gp.project_id
           WHERE gp.goal_id = ? AND p.archived = 0`,
          [goal.id]
        );

        return {
          ...goal,
          tasks: tasks || [],
          projects: projects || []
        };
      })
    );

    return goalsWithData;
  }

  static async update(goalId, updates) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const allowedFields = ['goal_type', 'title', 'description', 'start_date', 'end_date', 'status'];

    const fields = [];
    const values = [];

    for (const [key, value] of Object.entries(updates)) {
      const dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
      if (allowedFields.includes(dbKey)) {
        const normalizedValue = ['start_date', 'end_date'].includes(dbKey)
          ? normalizeDate(value)
          : value;
        fields.push(`${dbKey} = ?`);
        values.push(normalizedValue);
      }
    }

    if (fields.length === 0) return this.getById(goalId);

    fields.push('updated_at = ?');
    values.push(now);
    values.push(goalId);

    const query = `UPDATE goals SET ${fields.join(', ')} WHERE id = ?`;
    await db.run(query, values);

    return this.getById(goalId);
  }

  static async delete(goalId) {
    const db = getDatabase();
    await db.run('DELETE FROM goals WHERE id = ?', [goalId]);
    return true;
  }

  static async addTask(goalId, taskId) {
    const db = getDatabase();
    const now = new Date().toISOString();
    
    await db.run(
      'INSERT OR IGNORE INTO goal_tasks (goal_id, task_id, created_at) VALUES (?, ?, ?)',
      [goalId, taskId, now]
    );

    return true;
  }

  static async removeTask(goalId, taskId) {
    const db = getDatabase();
    await db.run(
      'DELETE FROM goal_tasks WHERE goal_id = ? AND task_id = ?',
      [goalId, taskId]
    );
    return true;
  }

  static async addProject(goalId, projectId) {
    const db = getDatabase();
    const now = new Date().toISOString();
    
    await db.run(
      'INSERT OR IGNORE INTO goal_projects (goal_id, project_id, created_at) VALUES (?, ?, ?)',
      [goalId, projectId, now]
    );

    return true;
  }

  static async removeProject(goalId, projectId) {
    const db = getDatabase();
    await db.run(
      'DELETE FROM goal_projects WHERE goal_id = ? AND project_id = ?',
      [goalId, projectId]
    );
    return true;
  }

  static async setTasks(goalId, taskIds) {
    const db = getDatabase();
    const now = new Date().toISOString();

    // Remove existing associations
    await db.run('DELETE FROM goal_tasks WHERE goal_id = ?', [goalId]);

    // Add new associations
    for (const taskId of taskIds) {
      await db.run(
        'INSERT INTO goal_tasks (goal_id, task_id, created_at) VALUES (?, ?, ?)',
        [goalId, taskId, now]
      );
    }

    return true;
  }

  static async setProjects(goalId, projectIds) {
    const db = getDatabase();
    const now = new Date().toISOString();

    // Remove existing associations
    await db.run('DELETE FROM goal_projects WHERE goal_id = ?', [goalId]);

    // Add new associations
    for (const projectId of projectIds) {
      await db.run(
        'INSERT INTO goal_projects (goal_id, project_id, created_at) VALUES (?, ?, ?)',
        [goalId, projectId, now]
      );
    }

    return true;
  }
}
