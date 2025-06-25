You are a Senior UI/UX Engineer. Proceed with the following steps to implement color template alignment between text and input fields in the "Prompt Helix" application:

1. **Analyze the Codebase:**  
   - Review all template and variable definitions.
   - Identify all elements (input fields, labels, output text) that require color alignment.

2. **Design a Global Color Mapping:**  
   - Create a `VARIABLE_COLORS` object mapping each template element (e.g., persona, framework, product name, CTA) to a unique, high-contrast Tailwind CSS color class.
   - Ensure colors meet accessibility (WCAG AA) standards in both light and dark modes.

3. **Update Data Structures:**  
   - Add a `colorClass` property to each variable definition.
   - Ensure each input field and its corresponding output placeholder reference the same color.

4. **Refactor Rendering Logic:**  
   - Update the prompt rendering component to wrap each user-provided value in a `<span>` with the correct color class.
   - Ensure robust parsing so user input cannot break placeholder matching.

5. **Implement Dynamic Input Styling:**  
   - Add state to track the currently focused input.
   - On focus, apply a "glow" effect (colored border/ring) to the input and label using the assigned color.
   - Optionally, highlight the corresponding output text in the same color.

6. **Test for Accessibility and Robustness:**  
   - Verify all color choices meet accessibility standards.
   - Test in both light and dark modes.
   - Ensure the system is robust and visually clear for all templates and variables.

**Goal:**  
Users must be able to clearly see which parts of their input affect which parts of the generated prompt, with all elements consistently color-aligned and accessible.

Proceed with implementation.