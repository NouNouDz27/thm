
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Digital Catalogspot. All rights reserved.</p>
          <p className="mt-1">Modern storefront created by a world-class React engineer.</p>
        </div>
      </div>
    </footer>
  );
};
