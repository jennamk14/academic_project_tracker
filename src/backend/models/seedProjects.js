import { getDatabase } from './database.js';
import { Project } from './Project.js';

const defaultProjects = [
  { name: 'Admin', description: 'Administrative tasks and general organization' },
  { name: 'Research', description: 'Research projects and literature review' },
  { name: 'Grants', description: 'Grant applications and funding opportunities' },
  { name: 'Meetings', description: 'Meeting preparation and follow-ups' },
  { name: 'Job Search', description: 'Job applications and networking' },
  { name: 'WildDrone', description: 'WildDrone project tasks' },
  { name: 'KABR', description: 'KABR project tasks' },
  { name: 'Postdoc', description: 'Postdoc applications and research' },
  { name: 'SmartWilds', description: 'SmartWilds project tasks' },
  { name: 'PhD Thesis', description: 'PhD thesis writing and research' }
];

export async function seedProjects() {
  const db = getDatabase();

  if (!db) {
    console.error('Database not initialized');
    return;
  }

  try {
    // Check if projects already exist
    const existingProjects = await Project.getAll();

    if (existingProjects.length > 0) {
      console.log('✓ Projects already exist, skipping seed');
      return;
    }

    // Create default projects
    console.log('Creating default projects...');
    for (const project of defaultProjects) {
      await Project.create(project.name, project.description);
      console.log(`  ✓ Created project: ${project.name}`);
    }

    console.log('✓ Default projects created successfully');
  } catch (error) {
    console.error('Error seeding projects:', error);
  }
}
