import React from 'react';
import Modal from '../ui/Modal';
// Note: Types import will be updated in App.tsx to use GenerateModal from its new path

interface GenerateModalProps {
  isOpen: boolean;
  onClose: () => void;
  outputText: string;
  isLoading: boolean;
}

const GenerateModal: React.FC<GenerateModalProps> = ({ isOpen, onClose, outputText, isLoading }) => {
  let title = "AI Output";
  if (isLoading) {
    title = "Generating AI Output...";
  } else if (outputText.startsWith("Error")) {
    title = "Error Generating Output";
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="whitespace-pre-wrap max-h-96 overflow-y-auto">
        {isLoading && !outputText ? (
          <div className="flex items-center justify-center h-20">
            <svg className="animate-spin h-8 w-8 text-[#00529B] dark:text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span className="ml-3 text-gray-700 dark:text-gray-300">Generating... please wait.</span>
          </div>
        ) : (
          <span className="text-gray-700 dark:text-gray-300">{outputText}</span>
        )}
      </div>
    </Modal>
  );
};

export default GenerateModal;