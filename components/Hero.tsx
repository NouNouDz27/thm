
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 sm:py-24 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight">
            High-Quality Digital Products
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
            Discover our curated collection of courses, templates, and assets designed to boost your creativity and productivity.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href="#"
              className="inline-block bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105"
            >
              Browse All Products
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
