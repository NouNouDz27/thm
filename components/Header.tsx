
import React from 'react';

const LogoIcon: React.FC = () => (
  <svg className="h-8 w-auto text-indigo-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM8.267 6.352a.75.75 0 0 0-1.06 1.06l3.352 3.353-3.352 3.352a.75.75 0 1 0 1.06 1.06L12 11.889l3.352 3.352a.75.75 0 1 0 1.06-1.06L13.111 10.83l3.352-3.353a.75.75 0 1 0-1.06-1.06L12 9.77 8.648 6.417a.75.75 0 0 0-.38-.065Z" clipRule="evenodd" />
  </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
             <LogoIcon />
            <span className="ml-2 text-xl font-bold text-slate-800">Digital Catalogspot</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Home</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Products</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">About</a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
};
