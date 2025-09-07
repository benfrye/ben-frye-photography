'use client';

import React, { useState } from 'react';
import { Camera, Menu, X } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { navigation } = siteContent;

  return (
    <nav className="bg-white/90 backdrop-blur-sm text-gray-700 p-4 fixed w-full top-0 z-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 flex items-center justify-center">
            <Camera className="h-5 w-5 text-gray-600 stroke-1" />
          </div>
          <span className="text-xl font-light tracking-wide text-gray-800">
            {navigation.brand}
          </span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          {navigation.links.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              className="text-sm font-medium hover:text-gray-500 transition-colors tracking-wider"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-5 w-5 stroke-1" /> : <Menu className="h-5 w-5 stroke-1" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="flex flex-col space-y-4 p-4">
            {navigation.links.map((link) => (
              <a 
                key={link.href}
                href={link.href} 
                className="text-sm font-medium hover:text-gray-500 tracking-wider"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}