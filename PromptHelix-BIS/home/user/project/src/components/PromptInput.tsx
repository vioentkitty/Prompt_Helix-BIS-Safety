import React, { useState } from 'react';
import { templateVariables } from '../constants/variables';

const PromptInput = ({ onFocusChange }: { onFocusChange?: (name: string | null) => void }) => {
    const [focusedInput, setFocusedInput] = useState<string | null>(null);

    const handleFocus = (name: string) => {
        setFocusedInput(name);
        if (onFocusChange) onFocusChange(name);
    };

    const handleBlur = () => {
        setFocusedInput(null);
        if (onFocusChange) onFocusChange(null);
    };

    return (
        <div>
            {templateVariables.map(variable => (
                <input
                    key={variable.name}
                    placeholder={variable.placeholder}
                    onFocus={() => handleFocus(variable.name)}
                    onBlur={handleBlur}
                    className={`border rounded-md p-2 transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-offset-1 ${focusedInput === variable.name ? variable.colorClass + ' ring-opacity-70 ring-offset-gray-100 dark:ring-offset-gray-800' : 'ring-0'}`}
                    aria-label={variable.name}
                />
            ))}
        </div>
    );
};

export default PromptInput;
