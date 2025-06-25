import React, { useEffect, useRef, useState, useCallback } from 'react';
import { TourStep, TourPlacement } from '../../types';

interface PopupStyle extends React.CSSProperties {
  top?: string;
  left?: string;
  transform?: string;
  opacity: number;
}

interface TourGuideProps {
  step: TourStep | null;
  onNext: () => void;
  onPrev: () => void;
  onEnd: () => void;
  currentStepIndex: number;
  totalSteps: number;
}

// Helper type for highlight box style
interface HighlightStyle extends React.CSSProperties {
  position: 'fixed';
  top: string;
  left: string;
  width: string;
  height: string;
  boxShadow: string;
  border: string;
  borderRadius: string;
  zIndex: number;
  pointerEvents: 'none';
}

const TourGuide: React.FC<TourGuideProps> = ({ 
  step, 
  onNext, 
  onPrev, 
  onEnd, 
  currentStepIndex, 
  totalSteps 
}) => {
  const [highlightedRect, setHighlightedRect] = useState<DOMRect | null>(null);
  const [error, setError] = useState<string | null>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  // Update highlight position
  const updateHighlight = useCallback(() => {
    if (!step?.selector) {
      setHighlightedRect(null);
      return;
    }

    try {
      const element = document.querySelector(step.selector) as HTMLElement;
      if (!element) {
        setError(`Element not found: ${step.selector}`);
        setHighlightedRect(null);
        return;
      }

      setError(null);
      const rect = element.getBoundingClientRect();
      setHighlightedRect(rect);
      element.classList.add('tour-highlighted-element');
    } catch (err) {
      setError(`Failed to highlight element: ${err instanceof Error ? err.message : String(err)}`);
      setHighlightedRect(null);
    }
  }, [step?.selector]);

  // Setup event listeners and cleanup
  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(updateHighlight);
    };

    const handleResize = () => {
      requestAnimationFrame(updateHighlight);
    };

    if (step?.selector) {
      // Initial highlight
      updateHighlight();

      // Setup scroll and resize listeners
      window.addEventListener('scroll', handleScroll, true);
      window.addEventListener('resize', handleResize);

      // Setup ResizeObserver for target element
      const element = document.querySelector(step.selector) as HTMLElement;
      if (element && !resizeObserverRef.current) {
        resizeObserverRef.current = new ResizeObserver(updateHighlight);
        resizeObserverRef.current.observe(element);
      }

      // Smooth scroll to element
      element?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    }

    return () => {
      // Cleanup
      if (step?.selector) {
        const element = document.querySelector(step.selector) as HTMLElement;
        element?.classList.remove('tour-highlighted-element');
        
        window.removeEventListener('scroll', handleScroll, true);
        window.removeEventListener('resize', handleResize);
        
        if (resizeObserverRef.current) {
          resizeObserverRef.current.disconnect();
          resizeObserverRef.current = null;
        }
      }
    };
  }, [step?.selector, updateHighlight]);

  // Early return if no step
  if (!step) return null;

  const calculatePopupPosition = (): React.CSSProperties => {
    const popupStyle: React.CSSProperties = {
      opacity: 1,
      transform: 'scale(1)',
    };

    if (!highlightedRect || !popupRef.current) {
      if (step.placement === 'center') {
        return {
          ...popupStyle,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%) scale(1)',
        };
      }
      return popupStyle;
    }

    const popupRect = popupRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;
    const space = 10;

    let top = 0;
    let left = 0;

    switch (step.placement) {
      case 'top':
        top = highlightedRect.top - popupRect.height - space;
        left = highlightedRect.left + (highlightedRect.width / 2) - (popupRect.width / 2);
        break;
      case 'bottom':
        top = highlightedRect.bottom + space;
        left = highlightedRect.left + (highlightedRect.width / 2) - (popupRect.width / 2);
        break;
      case 'left':
        top = highlightedRect.top + (highlightedRect.height / 2) - (popupRect.height / 2);
        left = highlightedRect.left - popupRect.width - space;
        break;
      case 'right':
        top = highlightedRect.top + (highlightedRect.height / 2) - (popupRect.height / 2);
        left = highlightedRect.right + space;
        break;
      case 'center':
      default:
        return {
          ...popupStyle,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%) scale(1)',
        };
    }

    // Ensure popup stays within viewport
    if (top < space) top = space;
    if (left < space) left = space;
    if (top + popupRect.height > viewportHeight - space) {
      top = viewportHeight - popupRect.height - space;
    }
    if (left + popupRect.width > viewportWidth - space) {
      left = viewportWidth - popupRect.width - space;
    }

    return {
      ...popupStyle,
      top: `${top}px`,
      left: `${left}px`,
    };
  };

  const calculateHighlightStyle = (): React.CSSProperties => {
    if (!highlightedRect) return {};

    const padding = step.highlightPadding ?? 5;
    return {
      position: 'fixed',
      top: `${highlightedRect.top - padding}px`,
      left: `${highlightedRect.left - padding}px`,
      width: `${highlightedRect.width + padding * 2}px`,
      height: `${highlightedRect.height + padding * 2}px`,
      boxShadow: document.documentElement.classList.contains('dark')
        ? '0 0 0 9999px rgba(0, 0, 0, 0.7)'
        : '0 0 0 9999px rgba(0, 0, 0, 0.5)',
      border: document.documentElement.classList.contains('dark')
        ? '2px solid #3b82f6'
        : '2px solid #00529B',
      borderRadius: '6px',
      zIndex: 9998,
      pointerEvents: 'none',
    };
  };

  const renderContent = (content: string) => {
    return content.split('\\n').map((paragraph, index) => (
      <p key={index} className={index > 0 ? "mt-2" : ""}>
        {paragraph}
      </p>
    ));
  };

  return (
    <>
      {(step.placement !== 'center' || (step.selector && !error)) && (
        <div className="tour-overlay"></div>
      )}
      
      {step.selector && !error && highlightedRect && (
        <div ref={highlightRef} style={calculateHighlightStyle()}></div>
      )}

      <div
        ref={popupRef}
        className="tour-popup bg-white dark:bg-gray-800 p-5 rounded-lg shadow-2xl w-80 md:w-96 border border-gray-200 dark:border-gray-700"
        style={calculatePopupPosition()}
      >
        <h3 className="text-lg font-bold text-[#00529B] dark:text-blue-400 mb-2 font-['Lato']">
          {step.title}
        </h3>
        
        <div className="text-sm text-gray-700 dark:text-gray-300 mb-4 prose prose-sm dark:prose-invert max-w-none">
          {error ? (
            <p className="text-red-500">
              {error}
              <br />
              <span className="text-gray-500">
                The tour will continue, but this step might not be visible.
              </span>
            </p>
          ) : (
            renderContent(step.content)
          )}
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Step {currentStepIndex + 1} of {totalSteps}
          </span>
          <div>
            {currentStepIndex > 0 && (
              <button
                onClick={onPrev}
                className="px-3 py-1.5 text-sm bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 mr-2 transition-colors"
              >
                Previous
              </button>
            )}
            {currentStepIndex < totalSteps - 1 ? (
              <button
                onClick={onNext}
                className="px-3 py-1.5 text-sm bg-[#00529B] dark:bg-blue-600 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                onClick={onEnd}
                className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Finish Tour
              </button>
            )}
          </div>
        </div>

        <button
          onClick={onEnd}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
          aria-label="End tour"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </>
  );
};

export default TourGuide;
