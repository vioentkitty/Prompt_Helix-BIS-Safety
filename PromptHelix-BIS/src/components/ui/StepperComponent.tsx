import React from 'react';

interface StepperItemProps {
  stepNumber: number;
  label: string;
  isActive: boolean;
}

const StepperItem: React.FC<StepperItemProps> = ({ stepNumber, label, isActive }) => {
  return (
    <div className={`stepper-item flex-1 text-center ${isActive ? 'active' : ''}`}>
      <div 
        className={`stepper-circle mx-auto w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold transition-all duration-300 ease-in-out
                    ${isActive 
                      ? 'bg-[#00529B] dark:bg-blue-500 text-white border-[#00529B] dark:border-blue-500' 
                      : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}
      >
        {stepNumber}
      </div>
      <p 
        className={`stepper-text text-xs mt-1 transition-all duration-300 ease-in-out
                    ${isActive 
                      ? 'text-[#00529B] dark:text-blue-400 font-bold' 
                      : 'text-gray-500 dark:text-gray-400'}`}
      >
        {label}
      </p>
    </div>
  );
};

interface StepperComponentProps {
  step1Active: boolean;
  step2Active: boolean;
  step3Active: boolean;
}

const StepperComponent: React.FC<StepperComponentProps> = ({ step1Active, step2Active, step3Active }) => {
  return (
    <div className="flex justify-between items-center border-b dark:border-gray-700 pb-4 mb-4">
      <StepperItem stepNumber={1} label="Components" isActive={step1Active} />
      <div className="flex-1 border-t-2 border-gray-300 dark:border-gray-600"></div>
      <StepperItem stepNumber={2} label="Data Input" isActive={step2Active} />
      <div className="flex-1 border-t-2 border-gray-300 dark:border-gray-600"></div>
      <StepperItem stepNumber={3} label="Assemble" isActive={step3Active} />
    </div>
  );
};

export default StepperComponent;