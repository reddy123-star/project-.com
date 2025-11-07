
import React from 'react';
import type { View } from '../App';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
}

const NavButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-3 py-2 text-sm sm:text-base font-medium rounded-md transition-colors duration-200 ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
    }`}
  >
    {label}
  </button>
);

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
            </svg>
            <h1 className="ml-3 text-xl font-bold text-gray-900 dark:text-white">
              Citizen Reporter
            </h1>
          </div>
          <nav className="flex items-center space-x-2 sm:space-x-4">
            <NavButton label="View Issues" isActive={currentView === 'view'} onClick={() => setView('view')} />
            <NavButton label="Submit Issue" isActive={currentView === 'submit'} onClick={() => setView('submit')} />
            <NavButton label="Admin" isActive={currentView === 'admin'} onClick={() => setView('admin')} />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
