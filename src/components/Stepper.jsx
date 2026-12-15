import React from 'react';

export function Stepper({ steps, currentStep }) {
  return (
    <nav aria-label="Onboarding steps">
      <ol className="stepper">
        {steps.map((label, idx) => {
          const isCurrent = idx === currentStep;
          const isDone = idx < currentStep;
          return (
            <li
              key={label}
              className="stepper-item"
              aria-current={isCurrent ? 'step' : undefined}
            >
              <span aria-hidden="true">{isDone ? '✓' : idx + 1}.</span>
              <span>{label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
