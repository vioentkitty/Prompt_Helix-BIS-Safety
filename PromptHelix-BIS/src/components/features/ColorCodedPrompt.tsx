import React from 'react';
import { templateVariables } from '../../constants/variables';

interface ColorCodedPromptProps {
  assembledPromptString: string;
  focusedInputName?: string | null;
}

const VAR_START_MARKER = '__PROMPT_HELIX_VAR_START__';
const VAR_END_MARKER = '__PROMPT_HELIX_VAR_END__';

const ColorCodedPrompt: React.FC<ColorCodedPromptProps> = ({ assembledPromptString, focusedInputName }) => {
  // Split the prompt string by the markers to identify user input parts
  const parts = assembledPromptString.split(new RegExp(`(${VAR_START_MARKER}[\\s\\S]*?${VAR_END_MARKER})`));

  // Index to track which variable color to assign
  let userInputIndex = 0;

  // Render the prompt with colored spans for user inputs
  const renderedParts = parts.map((part, idx) => {
    if (part.startsWith(VAR_START_MARKER) && part.endsWith(VAR_END_MARKER)) {
      // Extract the user input value inside markers
      const userInput = part.slice(VAR_START_MARKER.length, part.length - VAR_END_MARKER.length);

      // Get the variable for this user input index
      const variable = templateVariables[userInputIndex % templateVariables.length];
      userInputIndex++;

      // Determine if this variable is focused for highlighting
      const isFocused = focusedInputName === variable.name;

      // Enhanced className with neon glow effects and better focus highlighting
      const baseClasses = variable.colorClass;
      const focusClasses = isFocused 
        ? `ring-2 ring-offset-1 ring-opacity-90 ring-current bg-current bg-opacity-15 rounded-sm px-1 shadow-lg transform scale-105 animate-pulse` 
        : '';
      
      const className = `${baseClasses} ${focusClasses} transition-all duration-300`.trim();

      return (
        <span 
          key={idx} 
          className={className} 
          aria-label={`${variable.label}: ${userInput}`}
          title={`${variable.label}: ${variable.description || variable.label}`}
          data-variable={variable.name}
        >
          {userInput}
        </span>
      );
    } else {
      // Check for special sections and apply neon colors
      if (part.includes('PERSONA:')) {
        return (
          <span key={idx} className="text-blue-400 dark:text-blue-300 font-bold">
            {part}
          </span>
        );
      } else if (part.includes('Framework:') || part.includes('----------------------------------------')) {
        return (
          <span key={idx} className="text-lime-400 dark:text-lime-300 font-bold">
            {part}
          </span>
        );
      } else if (part.includes('Product') || part.includes('Feature')) {
        return (
          <span key={idx} className="text-purple-400 dark:text-purple-300 font-bold">
            {part}
          </span>
        );
      } else if (part.includes('Description')) {
        return (
          <span key={idx} className="text-orange-400 dark:text-orange-300 font-bold">
            {part}
          </span>
        );
      } else if (part.includes('Benefits') || part.includes('Key')) {
        return (
          <span key={idx} className="text-white dark:text-gray-100 font-bold">
            {part}
          </span>
        );
      } else if (part.includes('Call to Action') || part.includes('CTA')) {
        return (
          <span key={idx} className="text-green-400 dark:text-green-300 font-bold">
            {part}
          </span>
        );
      } else {
        // Normal text part
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      }
    }
  });

  return (
    <pre
      className="whitespace-pre-wrap break-words p-4 bg-gray-900 dark:bg-black rounded-md border border-gray-600 dark:border-gray-800 font-mono text-gray-100 dark:text-gray-200 shadow-inner transition-colors duration-300"
      aria-label="Assembled prompt with color-coded user inputs"
      data-testid="color-coded-prompt"
    >
      {renderedParts}
    </pre>
  );
};

export default ColorCodedPrompt;