'use client';

import React from 'react';
import { Eye, Printer } from 'lucide-react';
import { siteContent } from '@/data/content';
import { isFeatureEnabled } from '@/data/featureFlags';

export default function Hero() {
  const { hero } = siteContent;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'eye':
        return <Eye className="h-4 w-4 stroke-1" />;
      case 'printer':
        return <Printer className="h-4 w-4 stroke-1" />;
      default:
        return null;
    }
  };

  return (
    <section id="home" className="min-h-screen bg-white flex items-center">
      <div className="w-full">
        {/* Wide Hero Image - Full container width */}
        <div className="max-w-6xl mx-auto px-4 mb-12">
          <img 
            src="/images/hero/hero-main.jpg" 
            alt="Ben Frye Photography" 
            className="w-full h-auto object-cover rounded-sm shadow-lg"
          />
        </div>
        
        {/* Content Below Image - Only show buttons if prints are enabled */}
        {isFeatureEnabled('enablePrints') && (
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center">
              <div className="flex justify-center space-x-4">
                {hero.ctaButtons.map((button, index) => (
                  <a 
                    key={index}
                    href={button.href} 
                    className={`px-8 py-3 text-sm font-medium tracking-widest transition-colors uppercase group flex items-center space-x-2 ${
                      button.variant === 'primary' 
                        ? 'bg-gray-900 text-white hover:bg-gray-700'
                        : 'border border-gray-300 text-gray-800 hover:border-gray-400'
                    }`}
                  >
                    {getIcon(button.icon)}
                    <span>{button.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}