import React from 'react';
import { ModuleData } from '../types';
import { LockIcon, PlayCircleIcon } from './Icons';
import { CoverCard } from './CoverCard';

interface ModuleCardProps {
  module: ModuleData;
  onClick?: (module: ModuleData) => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ module, onClick }) => {
  const { title, isLocked, description, buttonText, imageUrl, coverType } = module;

  return (
    <div
      className={`
        flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group
        ${!isLocked ? 'ring-1 ring-blue-100 transform hover:-translate-y-1 cursor-pointer' : 'opacity-90'}
      `}
      onClick={() => !isLocked && onClick && onClick(module)}
    >
      {/* Cover Section */}
      <div className="relative w-full">
        {coverType ? (
          <CoverCard
            type={coverType}
            title={title}
            subtitle={description}
            isLocked={isLocked}
          />
        ) : (
          // Fallback for legacy items without coverType
          <div className="relative h-56 w-full overflow-hidden bg-gray-100">
            <img
              src={imageUrl}
              alt={title}
              className={`w-full h-full object-cover transition-transform duration-700 ${!isLocked ? 'group-hover:scale-110' : 'grayscale filter'}`}
            />
            {/* Legacy Title Overlay */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
              <h3 className="text-white font-bold text-lg leading-tight shadow-black drop-shadow-md">{title}</h3>
            </div>
          </div>
        )}
      </div>

      {/* Action Footer (Simplified body since cover has most details) */}
      <div className="p-3 sm:p-4 pt-3 sm:pt-4 flex flex-col items-center flex-grow justify-end">
        <button
          disabled={isLocked}
          onClick={(e) => {
            e.stopPropagation(); // prevent double trigger if parent has onClick
            if (!isLocked && onClick) onClick(module);
          }}
          className={`
            w-full py-2 sm:py-3 px-3 sm:px-4 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center space-x-1.5 sm:space-x-2
            ${!isLocked
              ? `bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 active:scale-95`
              : 'bg-gray-50 text-gray-400 cursor-not-allowed border border-gray-200'
            }
          `}
        >
          {!isLocked ? (
            <>
              <PlayCircleIcon className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{buttonText}</span>
            </>
          ) : (
            <span className="flex items-center gap-1.5 sm:gap-2">
              <LockIcon className="w-3 h-3" /> {buttonText}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
