// Bright neon color system with WCAG AA compliance
export const VARIABLE_COLORS = {
  template: {
    text: 'text-yellow-400 dark:text-yellow-300',
    bg: 'bg-yellow-400/10 dark:bg-yellow-300/10',
    border: 'border-yellow-400 dark:border-yellow-300',
    ring: 'ring-yellow-400 dark:ring-yellow-300',
    glow: 'shadow-yellow-400/50 dark:shadow-yellow-300/50',
    hover: 'hover:border-yellow-300 dark:hover:border-yellow-200',
    colorClass: 'text-yellow-400 dark:text-yellow-300 font-semibold',
  },
  persona: {
    text: 'text-blue-400 dark:text-blue-300',
    bg: 'bg-blue-400/10 dark:bg-blue-300/10',
    border: 'border-blue-400 dark:border-blue-300',
    ring: 'ring-blue-400 dark:ring-blue-300',
    glow: 'shadow-blue-400/50 dark:shadow-blue-300/50',
    hover: 'hover:border-blue-300 dark:hover:border-blue-200',
    colorClass: 'text-blue-400 dark:text-blue-300 font-semibold',
  },
  framework: {
    text: 'text-lime-400 dark:text-lime-300',
    bg: 'bg-lime-400/10 dark:bg-lime-300/10',
    border: 'border-lime-400 dark:border-lime-300',
    ring: 'ring-lime-400 dark:ring-lime-300',
    glow: 'shadow-lime-400/50 dark:shadow-lime-300/50',
    hover: 'hover:border-lime-300 dark:hover:border-lime-200',
    colorClass: 'text-lime-400 dark:text-lime-300 font-semibold',
  },
  productName: {
    text: 'text-purple-400 dark:text-purple-300',
    bg: 'bg-purple-400/10 dark:bg-purple-300/10',
    border: 'border-purple-400 dark:border-purple-300',
    ring: 'ring-purple-400 dark:ring-purple-300',
    glow: 'shadow-purple-400/50 dark:shadow-purple-300/50',
    hover: 'hover:border-purple-300 dark:hover:border-purple-200',
    colorClass: 'text-purple-400 dark:text-purple-300 font-semibold',
  },
  briefDescription: {
    text: 'text-orange-400 dark:text-orange-300',
    bg: 'bg-orange-400/10 dark:bg-orange-300/10',
    border: 'border-orange-400 dark:border-orange-300',
    ring: 'ring-orange-400 dark:ring-orange-300',
    glow: 'shadow-orange-400/50 dark:shadow-orange-300/50',
    hover: 'hover:border-orange-300 dark:hover:border-orange-200',
    colorClass: 'text-orange-400 dark:text-orange-300 font-semibold',
  },
  keyBenefits: {
    text: 'text-white dark:text-gray-100',
    bg: 'bg-white/10 dark:bg-gray-100/10',
    border: 'border-white dark:border-gray-100',
    ring: 'ring-white dark:ring-gray-100',
    glow: 'shadow-white/50 dark:shadow-gray-100/50',
    hover: 'hover:border-gray-100 dark:hover:border-gray-50',
    colorClass: 'text-white dark:text-gray-100 font-semibold',
  },
  cta: {
    text: 'text-green-400 dark:text-green-300',
    bg: 'bg-green-400/10 dark:bg-green-300/10',
    border: 'border-green-400 dark:border-green-300',
    ring: 'ring-green-400 dark:ring-green-300',
    glow: 'shadow-green-400/50 dark:shadow-green-300/50',
    hover: 'hover:border-green-300 dark:hover:border-green-200',
    colorClass: 'text-green-400 dark:text-green-300 font-semibold',
  },
} as const;

// Helper function to get color classes for a variable
export const getVariableColors = (variableName: keyof typeof VARIABLE_COLORS) => {
  return VARIABLE_COLORS[variableName] || VARIABLE_COLORS.persona;
};
