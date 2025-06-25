import React, { useEffect, useState } from 'react';
import { ToastMessage, ToastType } from '../../types';

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ toast, onDismiss, duration = 3000 }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(onDismiss, 300); // Match animation duration
      }, duration);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [toast, duration, onDismiss]);

  if (!toast) return null;

  const typeClasses = {
    [ToastType.Success]: 'bg-green-600 dark:bg-green-500',
    [ToastType.Error]: 'bg-red-600 dark:bg-red-500',
    [ToastType.Info]: 'bg-blue-600 dark:bg-blue-500',
  };

  const iconByType = {
    [ToastType.Success]: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    [ToastType.Error]: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    [ToastType.Info]: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex items-center p-4 rounded-lg shadow-lg text-white transition-all duration-300 ${
        typeClasses[toast.type]
      } ${isExiting ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
      role="alert"
    >
      <div className="mr-3">
        {iconByType[toast.type]}
      </div>
      <p className="font-medium">{toast.message}</p>
      <button
        onClick={() => {
          setIsExiting(true);
          setTimeout(onDismiss, 300);
        }}
        className="ml-4 text-white hover:text-gray-200 transition-colors"
        aria-label="Close notification"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default Toast;
