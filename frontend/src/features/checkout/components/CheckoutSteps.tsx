import React from 'react';
import { Check, ShoppingBag, Truck, CreditCard } from 'lucide-react';

interface CheckoutStepsProps {
  currentStep: 1 | 2 | 3;
}

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  const steps = [
    { number: 1, label: 'Cart Review', icon: ShoppingBag },
    { number: 2, label: 'Shipping & Billing', icon: Truck },
    { number: 3, label: 'Payment', icon: CreditCard },
  ];

  return (
    <div className="card-automotive p-4 max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, idx) => {
          const isCompleted = step.number < currentStep;
          const isCurrent = step.number === currentStep;
          const Icon = step.icon;

          return (
            <React.Fragment key={step.number}>
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs transition-colors ${
                    isCompleted
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : isCurrent
                      ? 'bg-amber-500 text-slate-950 font-black shadow-lg shadow-amber-500/20'
                      : 'bg-slate-900 text-slate-500 border border-slate-800'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : <Icon className="w-4 h-4" />}
                </div>
                <div className="hidden sm:block">
                  <div className="text-[10px] uppercase font-bold text-slate-400">Step {step.number}</div>
                  <div
                    className={`text-xs font-bold ${
                      isCurrent ? 'text-amber-400' : isCompleted ? 'text-white' : 'text-slate-400'
                    }`}
                  >
                    {step.label}
                  </div>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-4 transition-colors ${
                    step.number < currentStep ? 'bg-emerald-500/40' : 'bg-slate-800'
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default CheckoutSteps;
