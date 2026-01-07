import { getDatabase } from './database.js';

const PROJECT_COLORS = [
  '#F205B3', '#730255', '#0460D9', '#05AFF2', '#05C7F2',
  '#F1BBF2', '#628EF1', '#336ACD', '#B0CFFF', '#E486EB', '#FF41BF'
];

export async function assignColorsToProjects() {
  const db = getDatabase();
  
  try {
    const projects = await db.all('SELECT id, color FROM projects ORDER BY created_at');
    
    let colorIndex = 0;
    for (const project of projects) {
      if (!project.color) {
        const color = PROJECT_COLORS[colorIndex % PROJECT_COLORS.length];
        await db.run('UPDATE projects SET color = ? WHERE id = ?', [color, project.id]);
        colorIndex++;
      }
    }
    
    console.log(`✓ Assigned colors to ${colorIndex} projects`);
  } catch (error) {
    console.error('Error assigning colors to projects:', error);
  }
}
