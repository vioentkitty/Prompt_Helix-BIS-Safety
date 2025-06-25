import React from 'react';
import Modal from '../ui/Modal';

interface SavePromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  promptName: string;
  setPromptName: (name: string) => void;
  onSave: () => void;
}

const SavePromptModal: React.FC<SavePromptModalProps> = ({ isOpen, onClose, promptName, setPromptName, onSave }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Save Prompt to Library" size="max-w-md">
      <form onSubmit={handleSubmit} data-tour-id="save-prompt-modal-content">
        <div className="space-y-4">
          <div>
            <label htmlFor="promptNameInput" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Prompt Name
            </label>
            <input
              type="text"
              id="promptNameInput"
              value={promptName}
              onChange={(e) => setPromptName(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 dark:text-gray-200 focus:ring-[#00529B] dark:focus:ring-blue-500 focus:border-[#00529B] dark:focus:border-blue-500 sm:text-sm transition-colors duration-300"
              required
              aria-label="Prompt name"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 bg-gray-100 dark:bg-gray-600 rounded-md hover:bg-gray-200 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 dark:focus:ring-gray-500 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
            >
              Save Prompt
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default SavePromptModal;