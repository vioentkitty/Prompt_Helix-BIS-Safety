import { useState, useCallback } from 'react';

export const useInputFormatting = () => {
  const formatDateInput = useCallback((value: string): string => {
    // Remove non-numeric characters
    const numbers = value.replace(/\D/g, '');
    
    // Format as YYYY-MM-DD
    if (numbers.length <= 4) {
      return numbers;
    } else if (numbers.length <= 6) {
      return `${numbers.slice(0, 4)}-${numbers.slice(4)}`;
    } else {
      return `${numbers.slice(0, 4)}-${numbers.slice(4, 6)}-${numbers.slice(6, 8)}`;
    }
  }, []);

  const formatTimeInput = useCallback((value: string): string => {
    // Remove non-numeric characters
    const numbers = value.replace(/\D/g, '');
    
    // Format as HH:MM
    if (numbers.length <= 2) {
      return numbers;
    } else {
      return `${numbers.slice(0, 2)}:${numbers.slice(2, 4)}`;
    }
  }, []);

  const formatInput = useCallback((value: string, formatType?: 'date' | 'time' | 'datetime' | 'none'): string => {
    if (!formatType || formatType === 'none') return value;
    
    if (formatType === 'date') {
      return formatDateInput(value);
    } else if (formatType === 'time') {
      return formatTimeInput(value);
    } else if (formatType === 'datetime') {
      const parts = value.split(' ');
      if (parts.length === 1) {
        return formatDateInput(parts[0]);
      } else {
        return `${formatDateInput(parts[0])} ${formatTimeInput(parts[1] || '')}`;
      }
    }
    
    return value;
  }, [formatDateInput, formatTimeInput]);

  return { formatInput };
};
