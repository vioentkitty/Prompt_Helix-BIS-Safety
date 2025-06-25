# Prompt Helix: Diagnostic and Repair Plan

---

## Phase 1: API Functionality & AI Generation

### 1. API Key Handling

**Issue:**  
The API key is accessed via `(import.meta as any).env.VITE_API_KEY` instead of `process.env.API_KEY` as mentioned in the task. This may cause confusion or misconfiguration.  
If the API key is missing, an error is thrown with a message `"API_KEY is not configured. Please ensure it is set in your environment variables."` which is clear but references `API_KEY` instead of `VITE_API_KEY`.

**Severity:** Medium

**Reproduction:**  
- Remove or unset the `VITE_API_KEY` environment variable.  
- Attempt to generate AI content.  
- Observe the error message.

**Proposed Fix:**  
- Update error message to reference the correct environment variable name `VITE_API_KEY`.  
- Optionally, unify environment variable usage or document clearly.

```typescript
if (!(import.meta as any).env.VITE_API_KEY) {
  throw new Error("VITE_API_KEY is not configured. Please ensure it is set in your environment variables.");
}
```

---

### 2. Payload Construction and Prompt Assembly

**Issue:**  
The prompt assembly is done inline in `App.tsx` using `assembledPromptForDisplay` and cleaned by `cleanPromptForApi`. There is no separate `getPlainTextPrompt` function as mentioned in the task, which may cause confusion.

**Severity:** Low

**Reproduction:**  
- Review codebase for `getPlainTextPrompt` function (none found).  
- Confirm prompt assembly logic is in `App.tsx`.

**Proposed Fix:**  
- Optionally refactor prompt assembly into a dedicated function named `getPlainTextPrompt` for clarity and reuse.

---

### 3. API Response Handling and User Feedback

**Issue:**  
- The API response text is set directly to `generatedOutput`.  
- Errors are caught and displayed as `"Error generating content:\n{error.message}"`.  
- The `GenerateModal` component displays output or error text plainly without additional user-friendly error parsing or mapping (e.g., for quota exceeded, content blocked).  
- Toast notifications show generic failure messages.

**Severity:** Medium

**Reproduction:**  
- Simulate API errors such as invalid key, quota exceeded, or content safety blocks.  
- Observe error messages in modal and toast.

**Proposed Fix:**  
- Enhance error handling to parse known API error messages and display clearer, user-friendly messages.  
- Map common errors like invalid API key, quota exceeded, content blocked to specific messages.  
- Update `GenerateModal` to display errors with better formatting or guidance.

Example enhancement in catch block:

```typescript
catch (error) {
  console.error("Error generating content:", error);
  let errorMessage = "An unknown error occurred.";
  if (error instanceof Error) {
    if (error.message.includes("quota")) {
      errorMessage = "Quota exceeded. Please try again later.";
    } else if (error.message.includes("API key")) {
      errorMessage = "Invalid API key. Please check your configuration.";
    } else if (error.message.includes("content safety")) {
      errorMessage = "Content blocked due to safety policies.";
    } else {
      errorMessage = error.message;
    }
  }
  setGeneratedOutput(`Error generating content:\n${errorMessage}`);
  showToast('Failed to generate content. ' + errorMessage, ToastType.Error);
}
```

---

### 4. State Management Consistency

**Issue:**  
- State transitions for `isGenerating`, `generatedOutput`, and `isGenerateModalOpen` appear consistent.  
- However, there is a potential edge case where `isGenerating` could be true but the modal is closed if the modal is closed manually during generation.

**Severity:** Low

**Reproduction:**  
- Click generate to start generation.  
- Close the modal before generation completes.  
- Observe if `isGenerating` remains true.

**Proposed Fix:**  
- Add effect to reset `isGenerating` to false if modal is closed during generation.

Example:

```typescript
useEffect(() => {
  if (!isGenerateModalOpen && isGenerating) {
    setIsGenerating(false);
  }
}, [isGenerateModalOpen, isGenerating]);
```

---

## Phase 2: Core Application Logic & State

### 1. useMemo Dependency Arrays

**Issue:**  
- Dependency arrays for `selectedTemplateData`, `availablePersonas`, `assembledPromptForDisplay`, and others appear correct and complete.  
- No stale state issues detected.

**Severity:** None

**Proposed Fix:**  
- No changes needed.

---

### 2. Event Handlers Logic

**Issue:**  
- Event handlers `handleTemplateChange`, `handleSaveToLibrary`, and `handleLoadFromLibrary` correctly update state and prompt library.  
- No unintended side effects detected.

**Severity:** None

**Proposed Fix:**  
- No changes needed.

---

### 3. useLocalStorage Hook Error Handling

**Issue:**  
- The `useLocalStorage` hook catches errors when reading or writing localStorage and logs them to console.  
- No user-facing error handling or fallback UI is provided if localStorage is disabled or data is corrupted.  
- This may cause silent failures without user feedback.

**Severity:** Medium

**Reproduction:**  
- Disable localStorage in browser or corrupt stored JSON data.  
- Observe silent failure and console errors.

**Proposed Fix:**  
- Enhance `useLocalStorage` to provide fallback UI or user notification when localStorage is unavailable or data is corrupted.  
- Optionally clear corrupted data and reset to initial value.

Example enhancement:

```typescript
const [error, setError] = useState<Error | null>(null);

const [storedValue, setStoredValue] = useState<T>(() => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    setError(error);
    window.localStorage.removeItem(key); // Clear corrupted data
    return initialValue;
  }
});
```

- Then expose `error` to the app to show a toast or modal.

---

# Summary

This diagnostic and repair plan identifies key areas for improvement in API key handling, error messaging, state consistency, and localStorage error handling. The core app logic and event handlers are well implemented with no major issues.

Implementing the proposed fixes will improve robustness, user experience, and maintainability of the Prompt Helix application.

---

# Next Steps

- Implement the proposed code fixes starting with Phase 1 critical API and error handling improvements.  
- Test edge cases for state management and localStorage errors.  
- Proceed to Phase 3 UI/UX component audit for visual and interaction bugs.
