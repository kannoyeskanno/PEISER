import { Check } from "lucide-react";

export const registrationSteps = [
  "Personal Information",
  "Employment Status",
  "Job Preference",
  "Language Proficiency",
  "Educational Background",
  "Technical / Vocational Training",
  "Eligibility / Professional License",
  "Work Experience",
  "Other Skills",
];

export default function StepIndicator({ currentStep }) {
  return (
    <div className="border-b border-slate-100 px-5 py-5 sm:px-8">
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-[760px] items-start">
          {registrationSteps.map((step, index) => {
            const completed = index < currentStep;
            const active = index === currentStep;

            return (
              <div
                key={step}
                className={`flex min-w-0 items-start ${
                  index !== registrationSteps.length - 1 ? "flex-1" : ""
                }`}
              >
                <div className="flex w-20 shrink-0 flex-col items-center sm:w-24">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold transition sm:h-9 sm:w-9 ${
                      completed
                        ? "border-peso-700 bg-peso-700 text-white"
                        : active
                          ? "border-peso-700 bg-peso-50 text-peso-700"
                          : "border-slate-200 bg-white text-slate-400"
                    }`}
                  >
                    {completed ? <Check size={16} /> : index + 1}
                  </div>

                  <span
                    className={`mt-2 w-full text-center text-[9px] font-semibold leading-tight sm:text-[10px] ${
                      active || completed ? "text-peso-700" : "text-slate-400"
                    }`}
                  >
                    {step}
                  </span>
                </div>

                {index !== registrationSteps.length - 1 && (
                  <div
                    className={`mt-4 h-0.5 min-w-3 flex-1 ${
                      completed ? "bg-peso-700" : "bg-slate-200"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
