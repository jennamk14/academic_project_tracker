// Project and priority color scheme
export const projectColors = [
  '#F205B3', // Hot pink
  '#730255', // Dark magenta
  '#0460D9', // Bright blue
  '#05AFF2', // Cyan
  '#05C7F2', // Light cyan
  '#F1BBF2', // Light pink
  '#628EF1', // Periwinkle
  '#336ACD', // Medium blue
  '#B0CFFF', // Light blue
  '#E486EB', // Orchid
  '#FF41BF'  // Pink
];

export const priorityColors = {
  low: {
    bg: '#05C7F2',
    text: '#ffffff',
    badge: 'bg-[#05C7F2]',
    border: 'border-l-[#05C7F2]'
  },
  medium: {
    bg: '#628EF1',
    text: '#ffffff',
    badge: 'bg-[#628EF1]',
    border: 'border-l-[#628EF1]'
  },
  high: {
    bg: '#F205B3',
    text: '#ffffff',
    badge: 'bg-[#F205B3]',
    border: 'border-l-[#F205B3]'
  },
  critical: {
    bg: '#730255',
    text: '#ffffff',
    badge: 'bg-[#730255]',
    border: 'border-l-[#730255]'
  }
};

export const statusColors = {
  todo: {
    bg: '#336ACD',
    text: '#ffffff'
  },
  waiting: {
    bg: '#0460D9',
    text: '#ffffff'
  },
  pending: {
    bg: '#05AFF2',
    text: '#ffffff'
  },
  done: {
    bg: '#05C7F2',
    text: '#ffffff'
  }
};

// Get a project color by index
export const getProjectColor = (index) => {
  return projectColors[index % projectColors.length];
};
