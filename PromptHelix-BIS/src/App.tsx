
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { AppState, Persona, PromptTemplate, PromptLibrary, ToastMessage, ToastType, PromptLibraryItem, Framework, TourStep, PreActionType } from './types/index';
// Corrected import path for constants
import { APP_DATA, INITIAL_STATE, LOCAL_STORAGE_KEY_PROMPT_LIBRARY, TOUR_STEPS, DEFAULT_TOUR_TEMPLATE_KEY } from './constants/index'; 
import StepperComponent from './components/ui/StepperComponent';
import Tooltip from './components/ui/Tooltip';
import ConfirmDeleteModal from './components/features/ConfirmDeleteModal';
import GenerateModal from './components/features/GenerateModal';
import LibraryModal from './components/features/LibraryModal';
import Toast from './components/ui/Toast';
import SavePromptModal from './components/features/SavePromptModal';
import TourGuide from './components/features/TourGuide';
import ColorCodedPrompt from './components/features/ColorCodedPrompt';
import { useLocalStorage } from './hooks/useLocalStorage';
import MoonIcon from './components/ui/icons/MoonIcon';
import SunIcon from './components/ui/icons/SunIcon';
import HelpIcon from './components/ui/icons/HelpIcon';

// Markers for color-coding filled variables. Using unlikely strings to avoid user input collision.
const VAR_START_MARKER = '__PROMPT_HELIX_VAR_START__';
const VAR_END_MARKER = '__PROMPT_HELIX_VAR_END__';
const VAR_REGEX = new RegExp(`${VAR_START_MARKER}([\\s\\S]*?)${VAR_END_MARKER}`, 'g');

// Helper to clean the prompt for API/clipboard by removing color-coding markers.
const cleanPromptForApi = (prompt: string): string => {
  return prompt.replace(VAR_REGEX, '$1');
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(INITIAL_STATE);
  const [promptLibrary, setPromptLibrary] = useLocalStorage<PromptLibrary>(LOCAL_STORAGE_KEY_PROMPT_LIBRARY, {});
  
  const [currentToast, setCurrentToast] = useState<ToastMessage | null>(null);
  const [isLibraryModalOpen, setIsLibraryModalOpen] = useState(false);
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [generatedOutput, setGeneratedOutput] = useState<string>('');
  const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] = useState(false);
  const [keyToDelete, setKeyToDelete] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isSavePromptModalOpen, setIsSavePromptModalOpen] = useState(false);
  const [promptSaveName, setPromptSaveName] = useState('');

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode !== null) {
      return savedMode === 'true';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Tour State
  const [isTourActive, setIsTourActive] = useState(false);
  const [currentTourStepIndex, setCurrentTourStepIndex] = useState(0);

  const currentTourStep = useMemo(() => {
    return isTourActive ? TOUR_STEPS[currentTourStepIndex] : null;
  }, [isTourActive, currentTourStepIndex]);


  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };

  const showToast = (message: string, type: ToastType = ToastType.Success) => {
    setCurrentToast({ id: Date.now(), message, type });
  };

  // --- Derived State & Computations ---
  const selectedTemplateData = useMemo((): PromptTemplate | undefined => {
    return APP_DATA.prompts[appState.template];
  }, [appState.template]);

  const selectedPersonaData = useMemo((): Persona | undefined => {
    return APP_DATA.personas[appState.persona];
  }, [appState.persona]);

  const selectedFrameworkData = useMemo((): Framework | undefined => {
    return APP_DATA.frameworks[appState.framework];
  }, [appState.framework]);

  const availablePersonas = useMemo(() => {
    if (!selectedTemplateData) return {};
    return Object.entries(APP_DATA.personas)
      .filter(([key]) => selectedTemplateData.requiredPersonas.includes(key))
      .reduce((obj, [key, value]) => {
        obj[key] = value;
        return obj;
      }, {} as Record<string, Persona>);
  }, [selectedTemplateData]);

  const availableFrameworks = useMemo(() => {
    if (selectedTemplateData?.category) {
      return Object.entries(APP_DATA.frameworks)
        .filter(([_, framework]) => framework.category === selectedTemplateData.category)
        .reduce((obj, [key, value]) => {
          obj[key] = value;
          return obj;
        }, {} as Record<string, Framework>);
    }
    return APP_DATA.frameworks; 
  }, [selectedTemplateData]);

  const assembledPromptForDisplay = useMemo(() => {
    if (!selectedTemplateData) {
      return 'Select a template to begin.';
    }
    let assembled = selectedTemplateData.template;

    const personaPlaceholderRegex = /PERSONA:\s*(§persona_[a-zA-Z0-9_]+)/;
    const personaPlaceholderMatch = assembled.match(personaPlaceholderRegex);

    if (appState.persona && selectedPersonaData && personaPlaceholderMatch) {
        assembled = assembled.replace(personaPlaceholderMatch[0], `PERSONA: ${selectedPersonaData.name}\n${selectedPersonaData.P_ROLE_DESC}`);
    } else if (personaPlaceholderMatch && !selectedPersonaData && appState.template) {
        assembled = assembled.replace(personaPlaceholderMatch[0], "PERSONA: [SELECT PERSONA TO INSERT DESCRIPTION]");
    }
    
    selectedTemplateData.variables.forEach(variable => {
      const userValue = appState.variables[variable.name];
      // Wrap filled variables with markers for color-coding, otherwise use placeholder.
      const value = userValue
        ? `${VAR_START_MARKER}${userValue}${VAR_END_MARKER}`
        : `[${variable.label.toUpperCase()}]`;
      const regex = new RegExp(variable.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      assembled = assembled.replace(regex, value);
    });

    if (appState.framework && selectedFrameworkData) {
      assembled += `\n\n----------------------------------------\n\n${selectedFrameworkData.promptText}`;
    }

    return assembled;
  }, [appState, selectedTemplateData, selectedPersonaData, selectedFrameworkData]);

  // This will be the clean prompt for logic, copying, and generating.
  const assembledPrompt = useMemo(() => {
    return cleanPromptForApi(assembledPromptForDisplay);
  }, [assembledPromptForDisplay]);

  const { step1Active, step2Active, step3Active } = useMemo(() => {
    const s1 = !!(appState.template && appState.persona && (selectedTemplateData?.defaultFrameworkKey ? appState.framework : true));
    const s2 = !!(selectedTemplateData && selectedTemplateData.variables.every(v => appState.variables[v.name]?.trim()));
    return { step1Active: s1, step2Active: s2, step3Active: s1 && s2 };
  }, [appState, selectedTemplateData]);


  // --- Event Handlers ---
  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const templateKey = e.target.value;
    const newTemplateData = APP_DATA.prompts[templateKey];
    updateAppStateForTemplate(templateKey, newTemplateData);
  };

  const updateAppStateForTemplate = (templateKey: string, newTemplateData?: PromptTemplate) => {
    let autoSelectedPersona = '';
    if (newTemplateData && newTemplateData.requiredPersonas.length === 1) {
      autoSelectedPersona = newTemplateData.requiredPersonas[0];
    } else if (newTemplateData && newTemplateData.requiredPersonas.length > 0 && !newTemplateData.requiredPersonas.includes(appState.persona)) {
         autoSelectedPersona = ''; 
    } else {
        autoSelectedPersona = appState.persona; 
    }


    let autoSelectedFramework = '';
    if (newTemplateData) {
      if (newTemplateData.defaultFrameworkKey) {
        autoSelectedFramework = newTemplateData.defaultFrameworkKey;
      } else if (newTemplateData.category) {
        if(appState.framework && APP_DATA.frameworks[appState.framework]?.category !== newTemplateData.category){
            autoSelectedFramework = '';
        } else {
            autoSelectedFramework = appState.framework; 
        }
        
        const frameworksInCategory = Object.entries(APP_DATA.frameworks)
          .filter(([_, fw]) => fw.category === newTemplateData.category);
        if (frameworksInCategory.length === 1 && !autoSelectedFramework) { 
          autoSelectedFramework = frameworksInCategory[0][0];
        }
      } else {
         autoSelectedFramework = appState.framework; 
      }
    } else {
        autoSelectedFramework = appState.framework; 
    }
  
    setAppState({ 
      template: templateKey,
      persona: autoSelectedPersona,
      framework: autoSelectedFramework, 
      variables: newTemplateData?.variables.reduce((acc, v) => ({...acc, [v.name]: ''}), {}) || {}
    });
  };

  const handlePersonaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setAppState(prev => ({ ...prev, persona: e.target.value }));
  };
  
  const handleFrameworkChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setAppState(prev => ({ ...prev, framework: e.target.value }));
  };

  const handleVariableInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAppState(prev => ({
      ...prev,
      variables: { ...prev.variables, [name]: value }
    }));
  };

  const handleClear = () => {
    setAppState(INITIAL_STATE);
    showToast('Form cleared.', ToastType.Success);
  };

  const handleCopyToClipboard = () => {
    if (!assembledPrompt || assembledPrompt === 'Select a template to begin.' || !step3Active) {
        showToast('Please complete the prompt before copying.', ToastType.Error);
        return;
    }
    navigator.clipboard.writeText(assembledPrompt)
      .then(() => showToast('Copied to clipboard!'))
      .catch(() => showToast('Failed to copy.', ToastType.Error));
  };

  const handleGenerateClick = async () => {
    if (!step3Active) {
        let errorMsg = "Please complete all steps to generate content.";
        if (!selectedTemplateData) errorMsg = "Please select a template first.";
        else if (!selectedPersonaData) errorMsg = "Please select a persona.";
        else if (!step2Active) errorMsg = "Please fill in all required data inputs.";
        
        setGeneratedOutput(errorMsg);
        setIsGenerateModalOpen(true);
        showToast(errorMsg, ToastType.Error);
        return;
    }

    setIsGenerating(true);
    setGeneratedOutput(''); 
    setIsGenerateModalOpen(true);

    try {
        if (!(import.meta as any).env.VITE_API_KEY) {
            throw new Error("API_KEY is not configured. Please ensure it is set in your environment variables.");
        }
        const ai = new GoogleGenAI({ apiKey: (import.meta as any).env.VITE_API_KEY });
        
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash-preview-04-17',
            contents: assembledPrompt,
        });
        
        setGeneratedOutput(response.text);
    } catch (error) {
        console.error("Error generating content:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        setGeneratedOutput(`Error generating content:\n${errorMessage}`);
        showToast('Failed to generate content. ' + errorMessage, ToastType.Error);
    } finally {
        setIsGenerating(false);
    }
  };
  
  const handleOpenLibrary = () => setIsLibraryModalOpen(true);

  const handleOpenSavePromptModal = () => {
    if (!selectedTemplateData || !appState.persona) { 
        showToast('Please select a template and persona first.', ToastType.Error);
        return;
    }
    const defaultName = selectedTemplateData.name + 
                        (selectedPersonaData ? ` (${selectedPersonaData.name.split(' ')[0]})` : '') +
                        (selectedFrameworkData ? ` - ${selectedFrameworkData.name.split('(')[0].trim()}` : '');
    setPromptSaveName(defaultName);
    setIsSavePromptModalOpen(true);
  };

  const handleConfirmSaveToLibrary = () => {
    if (!promptSaveName.trim()) {
        showToast('Prompt name cannot be empty.', ToastType.Error);
        return;
    }
    const newLibraryEntry: PromptLibraryItem = {
        name: promptSaveName.trim(),
        state: JSON.parse(JSON.stringify(appState)) 
    };
    const newKey = `prompt_${Date.now()}`;
    setPromptLibrary(prev => ({ ...prev, [newKey]: newLibraryEntry }));
    showToast(`Prompt "${promptSaveName.trim()}" saved to library.`, ToastType.Success);
    setIsSavePromptModalOpen(false);
    setPromptSaveName(''); 
  };


  const handleLoadPromptFromLibrary = (key: string) => {
    const item = promptLibrary[key];
    if (item) {
      setAppState(item.state);
      setIsLibraryModalOpen(false);
      showToast(`Prompt "${item.name}" loaded.`);
    } else {
      showToast('Failed to load prompt.', ToastType.Error);
    }
  };

  const handleDeletePromptRequest = (key: string) => {
    setKeyToDelete(key);
    setIsConfirmDeleteModalOpen(true);
  };

  const handleConfirmDeletePrompt = () => {
    if (keyToDelete) {
      const itemToDelete = promptLibrary[keyToDelete];
      const newLibrary = { ...promptLibrary };
      delete newLibrary[keyToDelete];
      setPromptLibrary(newLibrary);
      showToast(`Prompt "${itemToDelete?.name || 'Item'}" deleted.`);
      setKeyToDelete(null);
    }
    setIsConfirmDeleteModalOpen(false);
  };

  // --- Effects ---
  useEffect(() => {
    if (selectedTemplateData && appState.persona && !selectedTemplateData.requiredPersonas.includes(appState.persona)) {
      setAppState(prev => ({ 
        ...prev, 
        persona: '', 
      }));
    }
    if (selectedTemplateData?.category && appState.framework && APP_DATA.frameworks[appState.framework]?.category !== selectedTemplateData.category) {
        if(appState.framework !== selectedTemplateData.defaultFrameworkKey) {
            setAppState(prev => ({ ...prev, framework: selectedTemplateData.defaultFrameworkKey || '' }));
        }
    }
  }, [appState.persona, appState.framework, selectedTemplateData]);


  // --- Tour Logic ---
  const [modalTransitionComplete, setModalTransitionComplete] = useState(true);
  const modalTransitionTimeout = useRef<NodeJS.Timeout | null>(null);

  const startTour = () => {
    setCurrentTourStepIndex(0);
    setIsTourActive(true);
    setModalTransitionComplete(true);
  };

  const endTour = useCallback(() => {
    setIsTourActive(false);
    setIsLibraryModalOpen(false);
    setIsSavePromptModalOpen(false);
    setIsGenerateModalOpen(false);
    setModalTransitionComplete(true);
    if (modalTransitionTimeout.current) {
      clearTimeout(modalTransitionTimeout.current);
    }
  }, []);

  const goToNextTourStep = useCallback(() => {
    setModalTransitionComplete(false);
    setCurrentTourStepIndex(prev => Math.min(prev + 1, TOUR_STEPS.length - 1));
  }, [TOUR_STEPS.length]);

  const goToPrevTourStep = useCallback(() => {
    setModalTransitionComplete(false);
    setCurrentTourStepIndex(prev => Math.max(prev - 1, 0));
  }, []);

  const waitForModalTransition = useCallback((callback: () => void) => {
    if (modalTransitionTimeout.current) {
      clearTimeout(modalTransitionTimeout.current);
    }
    
    // Wait for modal animations (300ms is typical for transitions)
    modalTransitionTimeout.current = setTimeout(() => {
      setModalTransitionComplete(true);
      callback();
    }, 300);
  }, []);
  
  const executeTourPreAction = useCallback((action?: PreActionType) => {
    if (!action || !modalTransitionComplete) return;

    // Close all modals first unless explicitly opening one
    if (action !== 'OPEN_LIBRARY_MODAL' && action !== 'OPEN_SAVE_MODAL' && action !== 'OPEN_GENERATE_MODAL_WITH_SIMULATION') {
      setIsLibraryModalOpen(false);
      setIsSavePromptModalOpen(false);
      setIsGenerateModalOpen(false);
    }

    const executeAction = () => {
      switch (action) {
        case 'RESET_APP_STATE':
          setAppState(INITIAL_STATE);
          break;
        case 'SELECT_DEFAULT_TEMPLATE':
          updateAppStateForTemplate(DEFAULT_TOUR_TEMPLATE_KEY, APP_DATA.prompts[DEFAULT_TOUR_TEMPLATE_KEY]);
          break;
        case 'OPEN_LIBRARY_MODAL':
          setIsLibraryModalOpen(true);
          break;
        case 'CLOSE_LIBRARY_MODAL':
          setIsLibraryModalOpen(false);
          break;
        case 'OPEN_SAVE_MODAL':
          if (appState.template && APP_DATA.prompts[appState.template] && appState.persona && APP_DATA.personas[appState.persona]) {
            handleOpenSavePromptModal();
          } else {
            const defaultTemplate = DEFAULT_TOUR_TEMPLATE_KEY;
            const templateData = APP_DATA.prompts[defaultTemplate];
            const defaultPersona = templateData?.requiredPersonas[0] || '';
            
            setAppState(prev => ({
              ...prev,
              template: defaultTemplate,
              persona: defaultPersona,
              framework: templateData?.defaultFrameworkKey || '',
              variables: templateData?.variables.reduce((acc, v) => ({...acc, [v.name]: ''}), {}) || {}
            }));
            setPromptSaveName("My Sample Prompt");
            setIsSavePromptModalOpen(true);
          }
          break;
        case 'CLOSE_SAVE_MODAL':
          setIsSavePromptModalOpen(false);
          break;
        case 'OPEN_GENERATE_MODAL_WITH_SIMULATION':
          setGeneratedOutput("This is a simulated AI output for the tour, demonstrating where the actual generation result would appear.");
          setIsGenerating(false);
          setIsGenerateModalOpen(true);
          break;
        case 'CLOSE_GENERATE_MODAL':
          setIsGenerateModalOpen(false);
          break;
        case 'SCROLL_TO_TOP':
          window.scrollTo({ top: 0, behavior: 'smooth' });
          break;
        default:
          const _exhaustiveCheck: never = action;
          console.warn("Unknown tour pre-action:", action);
      }
    };

    // Execute the action after modal transitions
    waitForModalTransition(executeAction);
  }, [appState.template, appState.persona, modalTransitionComplete, waitForModalTransition]);

  // Handle tour step changes and modal states
  useEffect(() => {
    if (!isTourActive || !currentTourStep || !modalTransitionComplete) return;

    const handleTourStep = () => {
      if (currentTourStep.preAction) {
        executeTourPreAction(currentTourStep.preAction);
      }

      if (currentTourStep.isModalStep) {
        const selector = currentTourStep.selector || '';
        if (selector.includes('library-modal') && !isLibraryModalOpen) {
          setIsLibraryModalOpen(true);
        }
        if (selector.includes('save-prompt-modal') && !isSavePromptModalOpen) {
          if (appState.template && APP_DATA.prompts[appState.template] && appState.persona) {
            handleOpenSavePromptModal();
          } else {
            const defaultTemplate = DEFAULT_TOUR_TEMPLATE_KEY;
            const templateData = APP_DATA.prompts[defaultTemplate];
            const defaultPersona = templateData?.requiredPersonas[0] || '';
            
            setAppState(prev => ({
              ...prev,
              template: defaultTemplate,
              persona: defaultPersona,
              framework: templateData?.defaultFrameworkKey || '',
              variables: templateData?.variables.reduce((acc, v) => ({...acc, [v.name]: ''}), {}) || {}
            }));
            setPromptSaveName("My Sample Prompt");
            setIsSavePromptModalOpen(true);
          }
        }
      }
    };

    handleTourStep();
  }, [
    isTourActive,
    currentTourStep,
    modalTransitionComplete,
    executeTourPreAction,
    isLibraryModalOpen,
    isSavePromptModalOpen,
    appState.template,
    appState.persona
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (modalTransitionTimeout.current) {
        clearTimeout(modalTransitionTimeout.current);
      }
    };
  }, []);


  return (
    <div id="app" className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 ">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl transition-colors duration-300">
        <header className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black text-[#00529B] dark:text-blue-400 font-['Lato']">Prompt Helix</h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 mt-1">Intuitive Editor for API-First AI</p>
          </div>
          <div className="flex items-center gap-2">
            <button
                onClick={startTour}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
                aria-label="Start interactive tour"
                title="Help / Start Tour"
                data-tour-id="start-tour-button"
            >
                <HelpIcon />
            </button>
            <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                data-tour-id="dark-mode-toggle"
            >
                {darkMode ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
          {/* Left Panel: Configuration */}
          <aside className="lg:col-span-4 bg-gray-50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700 space-y-6 transition-colors duration-300">
            <StepperComponent step1Active={step1Active} step2Active={step2Active} step3Active={step3Active} />
            
            <div>
              <label htmlFor="template-select" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 font-['Lato']">Template</label>
              <select 
                id="template-select"
                data-tour-id="template-select"
                value={appState.template} 
                onChange={handleTemplateChange}
                className="w-full p-3 border border-[#00529B] dark:border-blue-500 rounded-lg shadow-sm bg-white dark:bg-gray-700 dark:text-[#00529B] dark:focus:ring-blue-500 focus:ring-2 focus:ring-[#00529B] focus:border-[#00529B] dark:focus:border-blue-500 transition-colors duration-300 font-semibold ring-2 ring-[#00ffea] ring-opacity-70"
                aria-label="Select a prompt template"
              >
                <option value="">-- Select a Template --</option>
                {Object.entries(APP_DATA.prompts).map(([key, prompt]) => (
                  <option key={key} value={key}>{prompt.name}</option>
                ))}
              </select>

              {selectedTemplateData && (
                <div data-tour-id="template-associations" className="mt-3 p-3 bg-indigo-50 dark:bg-indigo-900/30 rounded-md border border-indigo-200 dark:border-indigo-700 transition-colors duration-300">
                  <h4 className="text-xs font-semibold text-indigo-800 dark:text-indigo-300 mb-2 tracking-wide">TEMPLATE ASSOCIATIONS</h4>
                  
                  {selectedTemplateData.requiredPersonas.length > 0 && (
                    <div className="mb-2">
                      <span className="text-xs text-gray-700 dark:text-gray-400 font-medium">Required Personas:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {selectedTemplateData.requiredPersonas.map(personaKey => {
                          const persona = APP_DATA.personas[personaKey];
                          if (!persona) return null;
                          return (
                            <button
                              key={personaKey}
                              onClick={() => setAppState(prev => ({ ...prev, persona: personaKey }))}
                              title={`Select Persona: ${persona.name}`}
                              className={`px-2.5 py-1 text-xs rounded-full transition-all duration-150 ease-in-out border
                                          ${appState.persona === personaKey 
                                            ? 'bg-[#00529B] dark:bg-blue-500 text-white font-semibold border-[#00529B] dark:border-blue-500 ring-2 ring-offset-1 ring-[#00529B] dark:ring-blue-500' 
                                            : 'bg-indigo-100 dark:bg-indigo-700 dark:hover:bg-indigo-600 text-indigo-700 dark:text-indigo-200 hover:bg-indigo-200 border-indigo-200 dark:border-indigo-600'}`}
                            >
                              {persona.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {selectedTemplateData.defaultFrameworkKey && APP_DATA.frameworks[selectedTemplateData.defaultFrameworkKey] && (
                    <div>
                      <span className="text-xs text-gray-700 dark:text-gray-400 font-medium">Default Framework:</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {(() => {
                          const frameworkKey = selectedTemplateData.defaultFrameworkKey!;
                          const framework = APP_DATA.frameworks[frameworkKey];
                          return (
                            <button
                              onClick={() => setAppState(prev => ({ ...prev, framework: frameworkKey }))}
                              title={`Select Framework: ${framework.name}`}
                              className={`px-2.5 py-1 text-xs rounded-full transition-all duration-150 ease-in-out border
                                          ${appState.framework === frameworkKey 
                                            ? 'bg-[#00529B] dark:bg-blue-500 text-white font-semibold border-[#00529B] dark:border-blue-500 ring-2 ring-offset-1 ring-[#00529B] dark:ring-blue-500' 
                                            : 'bg-indigo-100 dark:bg-indigo-700 dark:hover:bg-indigo-600 text-indigo-700 dark:text-indigo-200 hover:bg-indigo-200 border-indigo-200 dark:border-indigo-600'}`}
                            >
                              {framework.name}
                            </button>
                          );
                        })()}
                      </div>
                    </div>
                  )}
                  {selectedTemplateData.requiredPersonas.length === 0 && !selectedTemplateData.defaultFrameworkKey && (
                     <p className="text-xs text-gray-500 dark:text-gray-400 italic">No specific personas or default framework pre-associated. Configure manually.</p>
                  )}
                </div>
              )}
            </div>

            {appState.template && (
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-4 transition-colors duration-300">
                <h3 className="text-lg font-bold text-gray-600 dark:text-gray-300 font-['Lato']">Configure Components</h3>
                <div>
                  <label htmlFor="persona-select" className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Persona
                    <Tooltip text={selectedPersonaData ? `Role: ${selectedPersonaData.description}. Traits: ${selectedPersonaData.core_traits.join(', ')}; Style: ${selectedPersonaData.comm_style}` : "A Persona gives the AI a role, expertise, and communication style."} />
                  </label>
                  <select 
                    id="persona-select"
                    data-tour-id="persona-select"
                    value={appState.persona} 
                    onChange={handlePersonaChange}
                    disabled={!appState.template || Object.keys(availablePersonas).length === 0}
                    className="w-full p-2 border border-[#00529B] dark:border-blue-500 rounded-md bg-white dark:bg-gray-700 dark:text-[#00529B] dark:focus:ring-blue-500 focus:ring-2 focus:ring-[#00529B] focus:border-[#00529B] dark:focus:border-blue-500 transition-colors duration-300 font-semibold ring-2 ring-[#00ffea] ring-opacity-70 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed"
                    aria-label="Select a persona"
                  >
                    <option value="">-- Select Persona --</option>
                    {Object.entries(availablePersonas).map(([key, persona]) => (
                      <option key={key} value={key}>{persona.name}</option>
                    ))}
                  </select>
                  <div data-tour-id="persona-details" className="mt-2 p-2 bg-gray-100 dark:bg-gray-700/50 rounded-md text-xs text-gray-600 dark:text-gray-400 min-h-[70px] overflow-y-auto max-h-[120px] transition-colors duration-300">
                    {selectedPersonaData ? 
                     (<>
                        <p className="font-semibold text-gray-700 dark:text-gray-200">{selectedPersonaData.description}</p>
                        <p className="mt-1 text-gray-600 dark:text-gray-300">{selectedPersonaData.P_ROLE_DESC}</p>
                        {selectedPersonaData.core_traits && selectedPersonaData.core_traits.length > 0 && (
                          <p className="mt-1"><strong className="text-gray-700 dark:text-gray-200">Core Traits:</strong> {selectedPersonaData.core_traits.join(', ')}</p>
                        )}
                        {selectedPersonaData.comm_style && (
                          <p className="mt-1"><strong className="text-gray-700 dark:text-gray-200">Comm Style:</strong> {selectedPersonaData.comm_style}</p>
                        )}
                      </>) : 
                     (appState.template && Object.keys(availablePersonas).length > 0 ? 'Select a persona to see details.' : appState.template ? 'No personas defined for this template.' : 'Select a template first.')}
                  </div>
                </div>

                <div>
                  <label htmlFor="framework-select" className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Framework
                    <Tooltip text={selectedFrameworkData ? selectedFrameworkData.description : "Frameworks provide a structured approach or output format for the AI."} />
                  </label>
                  <select 
                    id="framework-select"
                    data-tour-id="framework-select"
                    value={appState.framework} 
                    onChange={handleFrameworkChange}
                    disabled={!appState.template}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 dark:text-gray-200 disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed focus:ring-2 focus:ring-[#00529B] dark:focus:ring-blue-500 focus:border-[#00529B] dark:focus:border-blue-500 transition-colors duration-300"
                    aria-label="Select a framework"
                  >
                    <option value="">-- Select Framework (Optional) --</option>
                    {Object.entries(availableFrameworks).map(([key, framework]) => (
                      <option key={key} value={key}>{framework.name}</option>
                    ))}
                  </select>
                   <div data-tour-id="framework-details" className="mt-2 p-2 bg-gray-100 dark:bg-gray-700/50 rounded-md text-xs text-gray-600 dark:text-gray-400 min-h-[40px] overflow-y-auto max-h-[70px] transition-colors duration-300">
                        {selectedFrameworkData?.description || (appState.template ? 'Select a framework or use template default.' : 'Select a template first.')}
                   </div>
                </div>

              </div>
            )}
          </aside>

          {/* Center Panel: Editor & Variables */}
          <main className="lg:col-span-8">
            {selectedTemplateData && (
              <div id="variables-container" data-tour-id="variables-container" className="space-y-4 mb-6">
                <h3 className="text-lg font-bold text-gray-700 dark:text-gray-200 mb-2 font-['Lato']">Data Input</h3>
                {selectedTemplateData.variables.map(variable => {
                  // Define neon colors for variables by name (add more as needed)
                  const neonColors: Record<string, string> = {
                    var1: '#ff00ff', // magenta
                    var2: '#00ff00', // lime
                    var3: '#ff4500', // orange red
                    var4: '#00ffff', // cyan
                    var5: '#ffff00', // yellow
                  };
                  // Default neon color if variable name not in map
                  const neonColor = neonColors[variable.name] || '#ff00ff';

                  const baseClass = "w-full p-2 border rounded-md bg-white dark:bg-gray-700 dark:text-gray-200 transition-colors duration-300";
                  const focusClass = `focus:ring-2 focus:ring-[${neonColor}] focus:border-[${neonColor}] dark:focus:ring-[${neonColor}] dark:focus:border-[${neonColor}] ring-2 ring-[${neonColor}] ring-opacity-70`;

                  const combinedClass = `${baseClass} border-gray-300 dark:border-gray-600 ${focusClass}`;

                  return (
                    <div key={variable.name}>
                      <label htmlFor={variable.name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{variable.label}</label>
                      {variable.type === 'textarea' ? (
                        <textarea 
                          id={variable.name}
                          name={variable.name}
                          value={appState.variables[variable.name] || ''}
                          onChange={handleVariableInputChange}
                          className={combinedClass + " h-24"}
                          aria-label={variable.label}
                          placeholder={`Enter ${variable.label}`}
                        />
                      ) : (
                        <input 
                          type="text"
                          id={variable.name}
                          name={variable.name}
                          value={appState.variables[variable.name] || ''}
                          onChange={handleVariableInputChange}
                          className={combinedClass}
                          aria-label={variable.label}
                          placeholder={`Enter ${variable.label}`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            
            <ColorCodedPrompt assembledPromptString={assembledPromptForDisplay} />

            <div data-tour-id="action-buttons" className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
              <div className="flex gap-2">
                <button 
                    onClick={handleOpenLibrary}
                    data-tour-id="library-button"
                    className="px-4 py-2 bg-gray-500 hover:bg-gray-600 dark:bg-gray-600 dark:hover:bg-gray-500 text-white font-bold rounded-md transition text-sm sm:text-base"
                    aria-label="Open prompt library"
                >
                    Library
                </button>
                <button 
                    onClick={handleOpenSavePromptModal}
                    data-tour-id="save-library-button"
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white font-bold rounded-md transition text-sm sm:text-base"
                    disabled={!step3Active}
                    aria-label="Save current prompt to library"
                    title={!step3Active ? "Complete all steps to save" : "Save to Library"}
                >
                    Save to Library
                </button>
              </div>
              <div className="flex gap-2 sm:gap-4">
                <button 
                    onClick={handleClear} 
                    data-tour-id="clear-button"
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-700 dark:bg-gray-500 dark:hover:bg-gray-400 text-white font-bold rounded-md transition text-sm sm:text-base"
                    aria-label="Clear all inputs"
                >
                    Clear
                </button>
                <button 
                    onClick={handleCopyToClipboard} 
                    data-tour-id="copy-button"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white font-bold rounded-md transition text-sm sm:text-base"
                    disabled={!step3Active || isGenerating}
                    aria-label="Copy assembled prompt to clipboard"
                    title={!step3Active ? "Complete prompt to copy" : "Copy to Clipboard"}
                >
                    Copy
                </button>
                <button 
                    onClick={handleGenerateClick} 
                    data-tour-id="generate-button"
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-600 text-white font-bold rounded-md transition text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    disabled={!step3Active || isGenerating}
                    aria-label="Generate AI output"
                    title={!step3Active ? "Complete all steps to generate" : (isGenerating ? "Generating..." : "Generate with AI")}
                >
                  {isGenerating ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating...
                    </>
                  ) : "Generate"}
                </button>
              </div>
            </div>
          </main>
        </main>
      </div>
      
      <LibraryModal 
        isOpen={isLibraryModalOpen}
        onClose={() => setIsLibraryModalOpen(false)}
        library={promptLibrary}
        onLoadPrompt={handleLoadPromptFromLibrary}
        onDeletePrompt={handleDeletePromptRequest}
      />
      <GenerateModal 
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        outputText={generatedOutput}
        isLoading={isGenerating}
      />
      <ConfirmDeleteModal 
        isOpen={isConfirmDeleteModalOpen}
        onClose={() => setIsConfirmDeleteModalOpen(false)}
        onConfirm={handleConfirmDeletePrompt}
      />
      <SavePromptModal
        isOpen={isSavePromptModalOpen}
        onClose={() => setIsSavePromptModalOpen(false)}
        promptName={promptSaveName}
        setPromptName={setPromptSaveName}
        onSave={handleConfirmSaveToLibrary}
      />
      <Toast toast={currentToast} onDismiss={() => setCurrentToast(null)} />
      {isTourActive && currentTourStep && (
        <TourGuide
            step={currentTourStep}
            onNext={goToNextTourStep}
            onPrev={goToPrevTourStep}
            onEnd={endTour}
            currentStepIndex={currentTourStepIndex}
            totalSteps={TOUR_STEPS.length}
        />
      )}
    </div>
  );
};

export default App;
