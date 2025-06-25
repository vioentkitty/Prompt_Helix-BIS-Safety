import React from 'react';

interface StepperProps {
  step1Active: boolean;
  step2Active: boolean;
  step3Active: boolean;
}

const Stepper: React.FC<StepperProps> = ({ step1Active, step2Active, step3Active }) => {
  const steps = [
    { id: 1, name: 'Configure', description: 'Template, Persona, Framework', active: step1Active },
    { id: 2, name: 'Input Data', description: 'Fill in variables', active: step2Active },
    { id: 3, name: 'Assemble', description: 'Review & Generate', active: step3Active },
  ];

  return (
    <div className="mb-6">
      <h2 className="text-lg font-bold text-gray-700 dark:text-gray-200 mb-4 font-['Lato']">Progress</h2>
      <div className="space-y-3">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors duration-200 ${
              step.active 
                ? 'bg-[#00529B] dark:bg-blue-500 text-white' 
                : 'bg-gray-200 dark:bg-gray-600 text-gray-500 dark:text-gray-400'
            }`}>
              {step.active ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                step.id
              )}
            </div>
            <div className="ml-3 flex-1">
              <p className={`text-sm font-medium transition-colors duration-200 ${
                step.active 
                  ? 'text-[#00529B] dark:text-blue-400' 
                  : 'text-gray-500 dark:text-gray-400'
              }`}>
                {step.name}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                {step.description}
              </p>
            </div>
            {index < steps.length - 1 && (
              <div className={`absolute left-4 mt-8 w-0.5 h-6 transition-colors duration-200 ${
                steps[index + 1].active 
                  ? 'bg-[#00529B] dark:bg-blue-500' 
                  : 'bg-gray-200 dark:bg-gray-600'
              }`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stepper;
