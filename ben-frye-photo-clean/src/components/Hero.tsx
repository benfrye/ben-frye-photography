'use client';

import React from 'react';
import { Eye, Printer } from 'lucide-react';
import { siteContent } from '@/data/content';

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
    <section id="home" className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-6xl md:text-7xl font-thin mb-6 text-gray-800 tracking-tight leading-none">
            {hero.title}
          </h1>
          <h2 className="text-lg md:text-xl text-gray-500 mb-8 font-light tracking-widest uppercase">
            {hero.subtitle}
          </h2>
          <p className="text-base mb-10 text-gray-600 leading-relaxed max-w-md font-light">
            {hero.description}
          </p>
          <div className="flex space-x-4">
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
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=800&fit=crop" 
            alt="Ben Frye Photography" 
            className="rounded-sm shadow-lg grayscale hover:grayscale-0 transition-all duration-500"
          />
        </div>
      </div>
    </section>
  );
}