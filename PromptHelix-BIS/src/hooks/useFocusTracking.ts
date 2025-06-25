import { useState, useCallback } from 'react';

export const useFocusTracking = () => {
  const [focusedInputName, setFocusedInputName] = useState<string | null>(null);

  const handleInputFocus = useCallback((inputName: string) => {
    setFocusedInputName(inputName);
  }, []);

  const handleInputBlur = useCallback(() => {
    // Small delay to allow for smooth transitions
    setTimeout(() => setFocusedInputName(null), 150);
  }, []);

  return {
    focusedInputName,
    handleInputFocus,
    handleInputBlur,
  };
};
