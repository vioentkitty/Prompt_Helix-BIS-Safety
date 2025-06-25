import React, { useState, useMemo } from 'react';
import Modal from '../ui/Modal';
import { PromptLibrary, PromptLibraryItem } from '../../types';

interface LibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  library: PromptLibrary;
  onLoadPrompt: (key: string) => void;
  onDeletePrompt: (key: string) => void;
}

const LibraryModal: React.FC<LibraryModalProps> = ({ isOpen, onClose, library, onLoadPrompt, onDeletePrompt }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLibraryKeys = useMemo(() => {
    return Object.keys(library).filter(key => {
      const item = library[key];
      if (!item || !item.name) return false;
      return item.name.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [library, searchTerm]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Prompt Library">
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search library..."
          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-[#00529B] dark:focus:ring-blue-500 focus:border-[#00529B] dark:focus:border-blue-500 transition-colors duration-300"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search prompt library"
          data-tour-id="library-modal-search-input" 
        />
      </div>
      <div data-tour-id="library-modal-content" className="space-y-2 max-h-80 overflow-y-auto">
        {filteredLibraryKeys.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center">
            {Object.keys(library).length === 0 ? "Your library is empty." : "No prompts match your search."}
          </p>
        ) : (
          filteredLibraryKeys.map(key => {
            const item: PromptLibraryItem | undefined = library[key];
            if (!item) return null;
            return (
              <div key={key} className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700/50 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600/50 transition-colors">
                <span className="font-medium text-gray-700 dark:text-gray-200 text-sm">{item.name}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => { onLoadPrompt(key); setSearchTerm(''); }}
                    className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 dark:hover:bg-blue-400 transition-colors"
                    aria-label={`Load prompt ${item.name}`}
                  >
                    Load
                  </button>
                  <button
                    onClick={() => onDeletePrompt(key)}
                    className="px-3 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600 dark:hover:bg-red-400 transition-colors"
                    aria-label={`Delete prompt ${item.name}`}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </Modal>
  );
};

export default LibraryModal;