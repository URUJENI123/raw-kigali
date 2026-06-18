// RAW KIGALI - Checkout Steps Component
// Multi-step checkout progress indicator

import { CheckCircle2, Circle } from 'lucide-react';

interface CheckoutStepsProps {
  currentStep: number;
  totalSteps?: number;
  steps?: string[];
}

export function CheckoutSteps({
  currentStep,
  totalSteps = 3,
  steps = ['Contact', 'Delivery', 'Payment'],
}: CheckoutStepsProps) {
  return (
    <div className="w-full">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isComplete = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;

            return (
              <div key={step} className="flex-1 flex items-center">
                {/* Step Circle */}
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      isComplete
                        ? 'bg-[#2B2D5E] text-[#F7F4EF]'
                        : isCurrent
                          ? 'bg-[#F7E8C0] text-[#0F0E0D] ring-2 ring-[#2B2D5E]'
                          : 'bg-[#1C1C1C] text-[#C9BFA8] border-2 border-[#2B2D5E]/30'
                    }`}
                  >
                    {isComplete ? (
                      <CheckCircle2 size={20} />
                    ) : (
                      <span>{stepNumber}</span>
                    )}
                  </div>

                  {/* Step Label */}
                  <p
                    className={`mt-2 text-sm font-light tracking-widest ${
                      isCurrent
                        ? 'text-[#F7F4EF]'
                        : 'text-[#C9BFA8]'
                    }`}
                  >
                    {step}
                  </p>
                </div>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 transition-all ${
                      isComplete ? 'bg-[#2B2D5E]' : 'bg-[#1C1C1C]'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Description */}
      <div className="text-center">
        <p className="text-[#C9BFA8] text-sm font-light">
          Step {currentStep} of {totalSteps}
        </p>
      </div>
    </div>
  );
}

export default CheckoutSteps;
