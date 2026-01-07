import { getDatabase } from '../models/database.js';
import { Project } from '../models/Project.js';
import { Task } from '../models/Task.js';
import { Goal } from '../models/Goal.js';
import { Tag } from '../models/Tag.js';
import { v4 as uuidv4 } from 'uuid';

async function initializeStudentTemplate() {
  console.log('📚 Initializing student research tracker...');

  try {
    // Create default tags
    const tags = await Promise.all([
      Tag.create({ name: 'reading', color: '#3b82f6' }),
      Tag.create({ name: 'writing', color: '#8b5cf6' }),
      Tag.create({ name: 'experiment', color: '#10b981' }),
      Tag.create({ name: 'meeting', color: '#f59e0b' }),
      Tag.create({ name: 'coursework', color: '#ef4444' }),
      Tag.create({ name: 'urgent', color: '#dc2626' })
    ]);

    // Create default projects
    const project1 = await Project.create({
      name: 'Research Project 1',
      description: 'Your primary research project',
      status: 'in-progress',
      priority: 2,
      color: '#3b82f6'
    });

    const project2 = await Project.create({
      name: 'Coursework',
      description: 'Course assignments and homework',
      status: 'in-progress',
      priority: 2,
      color: '#8b5cf6'
    });

    const project3 = await Project.create({
      name: 'Reading & Literature Review',
      description: 'Papers to read and review',
      status: 'in-progress',
      priority: 1,
      color: '#10b981'
    });

    // Create sample tasks for each project
    await Task.create(project1.id, {
      title: 'Review project timeline',
      description: 'Check deadlines and milestones',
      status: 'todo',
      priority: 'high'
    });

    await Task.create(project2.id, {
      title: 'Complete Problem Set 1',
      description: '',
      status: 'todo',
      priority: 'medium'
    });

    await Task.create(project3.id, {
      title: 'Read 3 papers on [topic]',
      description: 'Add relevant papers to reading list',
      status: 'todo',
      priority: 'medium'
    });

    // Create Monthly and Semester Goals
    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const endOfSemester = new Date(now.getFullYear(), 11, 31); // Adjust as needed

    await Goal.create({
      title: 'Monthly Goals',
      description: 'Goals to accomplish this month',
      category: 'monthly',
      deadline: endOfMonth.toISOString(),
      status: 'active'
    });

    await Goal.create({
      title: 'Semester Goals',
      description: 'Goals for this semester',
      category: 'semester',
      deadline: endOfSemester.toISOString(),
      status: 'active'
    });

    console.log('✅ Student template initialized successfully!');
    console.log(`   - Created ${tags.length} default tags`);
    console.log('   - Created 3 starter projects');
    console.log('   - Created sample tasks');
    console.log('   - Created Monthly & Semester Goals');

  } catch (error) {
    console.error('❌ Error initializing template:', error);
    throw error;
  }
}

initializeStudentTemplate()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
