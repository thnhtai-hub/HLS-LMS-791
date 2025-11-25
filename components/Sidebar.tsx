import React, { useState, useEffect, useRef } from 'react';
import type { SectionData } from '../types';
import { ArrowRightIcon } from './Icons';

interface SidebarProps {
  sections: SectionData[];
  activeSectionId: string | null;
  onNavItemClick: (id: string) => void;
}

const HighlightedTask: React.FC<{ text: string; words: string[] | undefined }> = ({ text, words }) => {
  if (!words || words.length === 0) {
    return <>{text}</>;
  }
  const regex = new RegExp(`(${words.join('|')})`, 'g');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, index) =>
        words.includes(part) ? (
          <strong key={index} className="font-bold text-red-600">
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
};


export const Sidebar: React.FC<SidebarProps> = ({ sections, activeSectionId, onNavItemClick }) => {
  const [arrowTop, setArrowTop] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeSectionId && containerRef.current) {
      const activeSidebarItem = document.getElementById(`sidebar-item-${activeSectionId}`);
      const sidebarContainer = containerRef.current;

      if (activeSidebarItem && sidebarContainer) {
        const itemRect = activeSidebarItem.getBoundingClientRect();
        const sidebarRect = sidebarContainer.getBoundingClientRect();
        const itemCenterY = itemRect.top + itemRect.height / 2;
        const topPosition = itemCenterY - sidebarRect.top;
        setArrowTop(topPosition);
      }
    } else {
        setArrowTop(null);
    }
  }, [activeSectionId]);

  return (
    <div className="relative" ref={containerRef}>
      <nav className="max-h-[calc(100vh-8rem)] overflow-y-auto scrollbar-hide pr-2 bg-white p-4 rounded-xl shadow-sm border border-gray-200/80">
        <ul className="space-y-2">
          {sections.map((section, index) => (
            <li key={section.id}>
              <button
                id={`sidebar-item-${section.id}`}
                onClick={() => onNavItemClick(section.id)}
                className={`group flex w-full items-center gap-4 rounded-lg p-3 text-left transition-colors duration-200 ${
                  activeSectionId === section.id
                    ? 'bg-blue-50'
                    : 'hover:bg-gray-100'
                }`}
              >
                <div className={`flex-shrink-0 w-8 text-center text-3xl font-bold transition-colors duration-200 flex items-center justify-center ${
                  activeSectionId === section.id
                    ? 'text-[#0057B8]'
                    : 'text-gray-700'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                    <p className="text-sm leading-tight">
                        {section.phase && (
                            <>
                                <strong className="font-bold text-red-600">{section.phase}</strong>
                                <span className="text-gray-500"> =&gt; </span>
                            </>
                        )}
                        <span className={
                            activeSectionId === section.id
                            ? 'text-[#0057B8] font-bold'
                            : 'text-gray-800 font-medium'
                        }>
                            <HighlightedTask text={section.task} words={section.highlightedTaskWords} />
                        </span>
                    </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Arrow Pointer */}
      <div 
        className="pointer-events-none absolute -right-3 z-10 -translate-y-1/2 transform transition-all duration-300 ease-in-out"
        style={{ 
          top: arrowTop !== null ? `${arrowTop}px` : '-9999px',
          opacity: arrowTop !== null ? 1 : 0 
        }}
      >
        <ArrowRightIcon className="h-6 w-6 text-[#0057B8]" />
      </div>
    </div>
  );
};