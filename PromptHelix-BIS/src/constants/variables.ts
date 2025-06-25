import { VARIABLE_COLORS, getVariableColors } from './colorMapping';

export interface TemplateVariable {
  name: keyof typeof VARIABLE_COLORS;
  label: string;
  placeholder: string;
  colorClass: string;
  colors: typeof VARIABLE_COLORS[keyof typeof VARIABLE_COLORS];
  description?: string;
  required?: boolean;
  formatType?: 'date' | 'time' | 'datetime' | 'none';
}

export const templateVariables: TemplateVariable[] = [
  {
    name: 'template',
    label: 'Template',
    placeholder: 'Select a template',
    colorClass: 'text-yellow-400 dark:text-yellow-300 font-semibold',
    colors: getVariableColors('template'),
    description: 'The template structure to use',
    required: true,
  },
  {
    name: 'persona',
    label: 'Persona',
    placeholder: 'Enter the persona or role',
    colorClass: 'text-blue-400 dark:text-blue-300 font-semibold',
    colors: getVariableColors('persona'),
    description: 'The role or character the AI should embody',
    required: true,
  },
  {
    name: 'framework',
    label: 'Framework',
    placeholder: 'Enter the framework or methodology',
    colorClass: 'text-lime-400 dark:text-lime-300 font-semibold',
    colors: getVariableColors('framework'),
    description: 'The structured approach or methodology to use',
    required: true,
  },
  {
    name: 'productName',
    label: 'Product/Feature Name',
    placeholder: 'Enter the product or feature name',
    colorClass: 'text-purple-400 dark:text-purple-300 font-semibold',
    colors: getVariableColors('productName'),
    description: 'The specific product or feature being launched',
    required: true,
  },
  {
    name: 'briefDescription',
    label: 'Brief Description',
    placeholder: 'Enter a brief description',
    colorClass: 'text-orange-400 dark:text-orange-300 font-semibold',
    colors: getVariableColors('briefDescription'),
    description: 'A concise description of the product or feature',
    required: true,
  },
  {
    name: 'keyBenefits',
    label: 'Key Benefits',
    placeholder: 'List the key benefits',
    colorClass: 'text-white dark:text-gray-100 font-semibold',
    colors: getVariableColors('keyBenefits'),
    description: 'The main benefits and value propositions',
    required: true,
  },
  {
    name: 'cta',
    label: 'Call to Action',
    placeholder: 'Enter the desired call to action',
    colorClass: 'text-green-400 dark:text-green-300 font-semibold',
    colors: getVariableColors('cta'),
    description: 'The action you want the audience to take',
    required: true,
  },
];

// Helper function to find variable by name
export const findVariableByName = (name: string): TemplateVariable | undefined => {
  return templateVariables.find(variable => variable.name === name);
};
