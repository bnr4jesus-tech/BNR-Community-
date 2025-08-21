import React from 'react';
import { Page } from '../types';

interface TopBarProps {
  currentPage: Page;
}

const TopBar: React.FC<TopBarProps> = ({ currentPage }) => {
  return (
    <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-40 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-center relative">
        <h1 className="text-lg font-bold text-primary-dark tracking-wide">{currentPage}</h1>
      </div>
    </header>
  );
};

export default TopBar;
