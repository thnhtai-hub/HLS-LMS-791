
import React, { useState } from 'react';
import type { Step } from '../types';
import { InfoIcon, WarningIcon, ArrowRightIcon } from './Icons';

interface StepCardProps {
  step: Step;
  onShowSample: (context: string) => void;
}

export const StepCard: React.FC<StepCardProps> = ({ step, onShowSample }) => {
  const [selectedSubStepIndex, setSelectedSubStepIndex] = useState<number | null>(0);

  const subSteps = step.detailedSubSteps;
  const hasSubSteps = subSteps && subSteps.length > 0;

  const activeDetails =
    hasSubSteps && selectedSubStepIndex !== null
      ? subSteps[selectedSubStepIndex]
      : step;

  const handleSubStepClick = (index: number) => {
    setSelectedSubStepIndex(prevIndex => (prevIndex === index ? null : index));
  };

  const noteLines = activeDetails.note.split('\n').filter(line => line.trim() !== '');
  const hasMultipleNotes = noteLines.length > 1;

  const descriptionLines = step.description.split('\n').filter(line => line.trim() !== '');
  const hasMultipleDescriptionLines = descriptionLines.length > 1;

  const whyLines = activeDetails.why.split('\n').filter(line => line.trim() !== '');
  const hasMultipleWhyLines = whyLines.length > 1;

  const isSpecialLayoutStep = step.id.startsWith('4.') || step.id.startsWith('5.');

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/80">
      <div className="grid md:grid-cols-12 gap-6">
        {/* Left Side: Action */}
        <div className={isSpecialLayoutStep ? "md:col-span-12" : "md:col-span-5"}>
          {step.title && <h3 className="text-xl font-bold text-[#0057B8] mb-2">{step.title}</h3>}
          
          {hasMultipleDescriptionLines ? (
            <div className="text-gray-600 leading-relaxed">
              <p className="font-bold text-[#0057B8] text-lg mb-2">{descriptionLines[0]}</p>
              <ol className="list-decimal list-inside mt-2 space-y-1">
                {descriptionLines.slice(1).map((line, index) => (
                  <li key={index}>{line.replace(/^\d+\.\s*/, '')}</li>
                ))}
              </ol>
            </div>
          ) : (
            <p className="text-gray-600 leading-relaxed">{step.description}</p>
          )}

          {(step.actionButton || (step.additionalButtons && step.additionalButtons.length > 0)) && (
            <div className="mt-4 flex flex-col gap-3">
              {step.actionButton && (
                <a
                  href={step.actionButton.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#0057B8] text-base font-semibold rounded-lg shadow-sm text-[#0057B8] bg-white hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0057B8] transition-colors"
                >
                  {step.actionButton.text}
                  <ArrowRightIcon className="h-5 w-5" />
                </a>
              )}
              {step.additionalButtons?.map((btn, index) => (
                <a
                  key={index}
                  href={btn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#0057B8] text-base font-semibold rounded-lg shadow-sm text-[#0057B8] bg-white hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0057B8] transition-colors"
                >
                  {btn.text}
                  <ArrowRightIcon className="h-5 w-5" />
                </a>
              ))}
            </div>
          )}
          
          {hasSubSteps && (
            <div className="mt-4 flex flex-col">
              {subSteps.map((subStep, index) => (
                <React.Fragment key={index}>
                  <div
                    className={`w-full flex items-center p-4 rounded-xl cursor-pointer transition-all duration-300 ease-in-out group ${selectedSubStepIndex === index ? 'bg-gradient-to-r from-[#0065D1] to-[#0057B8] border-transparent shadow-xl transform scale-[1.02]' : 'bg-white border border-gray-200 hover:shadow-lg hover:border-[#0057B8] hover:-translate-y-1'}`}
                    onClick={() => handleSubStepClick(index)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={selectedSubStepIndex === index}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleSubStepClick(index)}
                  >
                    <span className={`flex-shrink-0 font-bold rounded-full w-12 h-12 flex items-center justify-center mr-5 text-xl transition-all duration-300 ease-in-out ${selectedSubStepIndex === index ? 'bg-white text-[#0057B8]' : 'bg-gray-100 text-gray-700 group-hover:bg-[#0057B8] group-hover:text-white'}`}>
                      {index + 1}
                    </span>
                    <p className={`leading-relaxed flex-1 transition-colors duration-300 ease-in-out text-base ${selectedSubStepIndex === index ? 'font-bold text-white' : 'font-medium text-gray-700 group-hover:text-[#0057B8]'}`}>{subStep.title}</p>
                    {isSpecialLayoutStep && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (subStep.demoUrl) {
                            window.open(subStep.demoUrl, '_blank');
                          } else {
                            onShowSample(`${step.id}-${index}`);
                          }
                        }}
                        className={`ml-4 flex-shrink-0 px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0057B8] ${
                          selectedSubStepIndex === index
                          ? 'bg-white text-[#0057B8] shadow hover:bg-gray-100'
                          : 'bg-white text-gray-700 border border-gray-300 group-hover:border-[#0057B8] group-hover:text-[#0057B8]'
                        }`}
                      >
                        Xem thao tác mẫu
                      </button>
                    )}
                  </div>
                  {index < subSteps.length - 1 && (
                     <div className="h-10 flex items-center pl-4">
                       <div className="w-12 flex justify-center h-full">
                         <div className="border-l-2 border-dashed border-gray-300 h-full"></div>
                       </div>
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
        
        {/* Right Side: Details */}
        {!isSpecialLayoutStep && (
          <div className="md:col-span-7 bg-[#F4F7FC] p-4 rounded-xl">
            <div className="space-y-4">
              {/* Why */}
              {activeDetails.why && (
                <div className="bg-blue-50 border-l-4 border-[#0057B8] p-3 rounded-r-lg">
                  <div className="flex items-start">
                    <InfoIcon className="h-5 w-5 text-[#0057B8] mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h5 className="font-semibold text-blue-900 mb-1">TẠI SAO CẦN?</h5>
                      {hasMultipleWhyLines ? (
                        <ol className="list-decimal list-inside text-sm text-blue-800 space-y-1">
                          {whyLines.map((line, index) => (
                            <li key={index}>{line}</li>
                          ))}
                        </ol>
                      ) : (
                        <p className="text-sm text-blue-800">{activeDetails.why}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Note */}
              {activeDetails.note && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-r-lg">
                  <div className="flex items-start">
                    <WarningIcon className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <h5 className="font-semibold text-yellow-900 mb-1">CẦN LƯU Ý:</h5>
                      {hasMultipleNotes ? (
                        <ol className="list-decimal list-inside text-sm text-yellow-800 space-y-1">
                          {noteLines.map((line, index) => (
                            <li key={index}>{line}</li>
                          ))}
                        </ol>
                      ) : (
                        <p className="text-sm text-yellow-800">{activeDetails.note}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};