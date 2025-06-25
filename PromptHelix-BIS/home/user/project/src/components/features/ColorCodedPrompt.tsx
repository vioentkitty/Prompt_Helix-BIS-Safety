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

  // Helper to find variable by matching user input value to appState variables is not possible here,
  // so we will try to match by order or by variable names in the prompt string.
  // Instead, we will map variables by their colorClass and highlight all user inputs with their colors.

  // To robustly assign colors, we will try to find the variable name in the surrounding text for each user input part.
  // Since the assembledPromptString replaces variable names with user input wrapped in markers,
  // we can try to find the variable name by scanning the original prompt template or by matching variable names in the prompt string.

  // For simplicity, we will assign colors in order of templateVariables to the user input parts in order.

  // Extract user input parts (inside markers)
  const userInputParts = parts.filter(part => part.startsWith(VAR_START_MARKER) && part.endsWith(VAR_END_MARKER));

  // Map user input parts to variables by index
  const variableCount = templateVariables.length;

  // Index to track which variable color to assign
  let userInputIndex = 0;

  // Render the prompt with colored spans for user inputs
  const renderedParts = parts.map((part, idx) => {
    if (part.startsWith(VAR_START_MARKER) && part.endsWith(VAR_END_MARKER)) {
      // Extract the user input value inside markers
      const userInput = part.slice(VAR_START_MARKER.length, part.length - VAR_END_MARKER.length);

      // Get the variable for this user input index
      const variable = templateVariables[userInputIndex % variableCount];
      userInputIndex++;

      // Determine if this variable is focused for highlighting
      const isFocused = focusedInputName === variable.name;

      // Compose className with colorClass and optional highlight styles
      const className = `${variable.colorClass} ${isFocused ? 'ring-2 ring-offset-1 ring-opacity-70 ring-current' : ''}`;

      return (
        <span key={idx} className={className} aria-label={variable.name} title={variable.name}>
          {userInput}
        </span>
      );
    } else {
      // Normal text part
      return <React.Fragment key={idx}>{part}</React.Fragment>;
    }
  });

  return (
    <pre
      className="whitespace-pre-wrap break-words p-4 bg-gray-50 dark:bg-gray-800 rounded-md border border-gray-300 dark:border-gray-700 font-mono text-gray-900 dark:text-gray-100"
      aria-label="Assembled prompt with color-coded user inputs"
      data-testid="color-coded-prompt"
    >
      {renderedParts}
    </pre>
  );
};

export default ColorCodedPrompt;
