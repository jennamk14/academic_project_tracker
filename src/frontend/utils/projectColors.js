// Color palette for projects
export const PROJECT_COLORS = [
  '#F205B3', // Hot pink
  '#730255', // Dark purple
  '#0460D9', // Blue
  '#05AFF2', // Light blue
  '#05C7F2', // Cyan
  '#F1BBF2', // Light pink
  '#628EF1', // Periwinkle
  '#336ACD', // Royal blue
  '#B0CFFF', // Light periwinkle
  '#E486EB', // Orchid
  '#FF41BF', // Bright pink
];

export const getAvailableColors = (usedColors = []) => {
  return PROJECT_COLORS.filter(color => !usedColors.includes(color));
};

export const getNextColor = (usedColors = []) => {
  const available = getAvailableColors(usedColors);
  return available.length > 0 ? available[0] : PROJECT_COLORS[0];
};

export const assignColorToProject = (projectIndex) => {
  return PROJECT_COLORS[projectIndex % PROJECT_COLORS.length];
};
