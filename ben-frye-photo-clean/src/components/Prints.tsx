'use client';

import React from 'react';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { siteContent } from '@/data/content';
import { availablePrints } from '@/data/prints';

export default function Prints() {
  const { prints } = siteContent;

  const handleAddToCart = (printId: number, size: string) => {
    // TODO: Implement cart functionality
    alert(`Added print ${printId} in size ${size} to cart`);
  };

  return (
    <section id="prints" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-800 mb-4 tracking-wider">
            {prints.title}
          </h2>
          <div className="w-12 h-0.5 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed font-light">
            {prints.description}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {availablePrints.map((print) => (
            <div key={print.id} className="bg-white shadow-sm overflow-hidden group">
              <img 
                src={print.image} 
                alt={print.title}
                className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="p-8">
                <h3 className="text-lg font-light mb-6 text-gray-800 tracking-wide">
                  {print.title}
                </h3>
                {print.description && (
                  <p className="text-xs text-gray-500 mb-6 font-light leading-relaxed">
                    {print.description}
                  </p>
                )}
                <div className="space-y-3 mb-8">
                  {print.sizes.map((size) => (
                    <div key={size.size} className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 font-light">{size.description}</span>
                      <span className="font-medium text-gray-800">${size.price}</span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => handleAddToCart(print.id, print.sizes[0].size)}
                  className="w-full bg-gray-900 text-white py-3 text-sm font-medium tracking-widest hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2 uppercase group"
                >
                  <ShoppingCart className="h-4 w-4 stroke-1 group-hover:scale-110 transition-transform" />
                  <span>Add to Cart</span>
                  <ArrowRight className="h-3 w-3 stroke-1 opacity-0 group-hover:opacity-100 transition-all" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-white p-8 max-w-2xl mx-auto shadow-sm">
            <h3 className="text-sm font-medium mb-3 text-gray-800 tracking-widest uppercase">
              {prints.details.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed font-light">
              {prints.details.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}