
import React from 'react';
import { CpuChipIcon } from './icons/CpuChipIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm shadow-lg sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <CpuChipIcon className="h-8 w-8 text-cyan-400" />
            <h1 className="ml-3 text-2xl font-bold text-gray-100 tracking-wider">
              PC AI Guardian
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};
