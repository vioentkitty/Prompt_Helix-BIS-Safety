import React from 'react';

interface ColorCodedPromptProps {
  assembledPromptString: string;
}

const ColorCodedPrompt: React.FC<ColorCodedPromptProps> = ({ assembledPromptString }) => {
  const colorizePrompt = (text: string) => {
    // Replace persona placeholders with colored spans
    let colorized = text.replace(
      /PERSONA:([^]*?)(?=\n[A-Z]+:|$)/g,
      '<span class="text-blue-400">PERSONA:$1</span>'
    );

    // Replace framework content with colored spans
    colorized = colorized.replace(
      /Framework:([^]*?)(?=\n[A-Z]+:|$)/g,
      '<span class="text-green-400">Framework:$1</span>'
    );

    // Replace variables with colored spans
    colorized = colorized.replace(
      /\[([^\]]+)\]/g,
      '<span class="text-red-400">[$1]</span>'
    );

    // Replace filled variables with colored spans
    colorized = colorized.replace(
      /§VAR_[A-Z_]+/g,
      '<span class="text-orange-400">$&</span>'
    );

    // Replace persona keys with colored spans
    colorized = colorized.replace(
      /§persona_[a-z_]+/g,
      '<span class="text-blue-400">$&</span>'
    );

    return colorized;
  };

  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 dark:text-gray-200 mb-1">
        Final Assembled Prompt (API Ready)
      </label>
      <div 
        data-tour-id="prompt-editor-area" 
        className="relative bg-gray-800 dark:bg-gray-900 text-white dark:text-gray-100 rounded-lg p-4 h-[20rem] sm:h-[24rem] md:h-[28rem] overflow-auto font-mono text-sm transition-colors duration-300"
      >
        <pre>
          <code 
            className="w-full h-full whitespace-pre-wrap break-words"
            dangerouslySetInnerHTML={{ __html: colorizePrompt(assembledPromptString) }}
          />
        </pre>
      </div>
    </div>
  );
};

export default ColorCodedPrompt;
