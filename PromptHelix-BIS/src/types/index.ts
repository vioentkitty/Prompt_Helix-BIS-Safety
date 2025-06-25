
export interface Persona {
  name: string;
  description: string; // Could be used as a brief title or summary
  P_ROLE_DESC: string; // Detailed role description for the prompt
  core_traits: string[];
  comm_style: string;
}

export interface Variable {
  name:string;
  label: string;
  type: "text" | "textarea";
}

export interface Framework {
  name: string;
  description: string;
  promptText: string;
  category: string; // To link frameworks to template categories e.g., "Safety", "MarketingSales"
}

export interface PromptTemplate {
  name: string;
  category?: string; // e.g., "Safety", "MarketingSales", "CustomerSuccess"
  requiredPersonas: string[]; // Keys of Persona
  variables: Variable[];
  template: string; // Main prompt structure
  defaultFrameworkKey?: string; // Optional key of a default Framework
}

export interface AppData {
  personas: Record<string, Persona>;
  prompts: Record<string, PromptTemplate>;
  frameworks: Record<string, Framework>;
}

export interface AppState {
  template: string; // Key of PromptTemplate
  persona: string;  // Key of Persona
  framework: string; // Key of Framework
  variables: Record<string, string>; // Variable name -> value
}

export interface PromptLibraryItem {
  name: string;
  state: AppState; // Includes framework selection now
}

export interface PromptLibrary {
  [key: string]: PromptLibraryItem;
}

export enum ToastType {
  Success = 'success',
  Error = 'error',
  Info = 'info',
}

export interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}

// Tour Guide Types
export type TourPlacement = 'top' | 'bottom' | 'left' | 'right' | 'center';

export type PreActionType = 
  | 'SELECT_DEFAULT_TEMPLATE' 
  | 'OPEN_LIBRARY_MODAL' 
  | 'CLOSE_LIBRARY_MODAL'
  | 'OPEN_SAVE_MODAL'
  | 'CLOSE_SAVE_MODAL'
  | 'OPEN_GENERATE_MODAL_WITH_SIMULATION'
  | 'CLOSE_GENERATE_MODAL'
  | 'RESET_APP_STATE'
  | 'SCROLL_TO_TOP';

export interface TourStep {
  id: string;
  selector?: string; // CSS selector for the element to highlight
  title: string;
  content: string; // Changed from React.ReactNode to string
  placement?: TourPlacement;
  preAction?: PreActionType;
  highlightPadding?: number; // Optional padding around the highlighted element
  isModalStep?: boolean; // True if the element is inside a modal that might need opening
}
