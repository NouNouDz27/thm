import React from 'react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ShoppingBagIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
    </svg>
);


export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={product.imageUrl} alt={product.name} />
        <div className="absolute top-3 right-3 bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-1 rounded-full">
            {product.category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-800 truncate">{product.name}</h3>
        <p className="mt-2 text-slate-600 text-sm h-10">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-2xl font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </p>
          <a
            href={product.payhipUrl}
            className="payhip-buy-button flex items-center justify-center bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 transition-all duration-300 transform group-hover:scale-105"
          >
            <ShoppingBagIcon className="h-5 w-5 mr-2" />
            Buy Now
          </a>
        </div>
      </div>
    </div>
  );
};