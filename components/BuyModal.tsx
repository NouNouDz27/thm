
import React from 'react';
import type { Product } from '../types';

interface BuyModalProps {
  product: Product;
  onClose: () => void;
}

const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);


export const BuyModal: React.FC<BuyModalProps> = ({ product, onClose }) => {
  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-auto transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
        style={{ animationFillMode: 'forwards' }}
      >
        <div className="relative p-6 sm:p-8">
            <button 
                onClick={onClose} 
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
            >
                <CloseIcon className="h-6 w-6" />
            </button>
            
            <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                <img src={product.imageUrl} alt={product.name} className="w-full sm:w-32 h-32 object-cover rounded-lg shadow-sm flex-shrink-0" />
                <div className="flex-grow">
                    <h2 className="text-2xl font-bold text-slate-900">{product.name}</h2>
                    <p className="mt-2 text-slate-600">{product.description}</p>
                    <p className="mt-4 text-3xl font-extrabold text-slate-800">${product.price.toFixed(2)}</p>
                </div>
            </div>
            
            <div className="mt-8">
                <p className="text-sm text-center text-slate-500 mb-4">
                    Clicking "Confirm Purchase" would typically open a secure payment popup from a provider like Payhip or Stripe.
                </p>
                <button 
                    className="w-full bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    onClick={onClose}
                >
                    Confirm Purchase
                </button>
            </div>
        </div>
      </div>
      <style>{`
        @keyframes fade-in-scale {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
      `}</style>
    </div>
  );
};
