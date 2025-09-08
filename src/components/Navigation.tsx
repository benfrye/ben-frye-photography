'use client';

import React, { useState } from 'react';
import { Menu, X, Instagram } from 'lucide-react';
import { siteContent } from '@/data/content';
import { isFeatureEnabled } from '@/data/featureFlags';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { navigation, site } = siteContent;

  // Create Instagram URL from the @benhamine handle
  const instagramUrl = `https://www.instagram.com/${site.instagram.replace('@', '')}`;

  // Filter navigation links based on feature flags
  const visibleLinks = navigation.links.filter(link => {
    if (link.href === '#prints') {
      return isFeatureEnabled('enablePrints');
    }
    return true;
  });

  return (
    <nav className="bg-white text-gray-800 p-4 fixed w-full top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <span className="text-2xl font-medium tracking-tight text-gray-800 leading-tight">
            BEN FRYE
          </span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {visibleLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              className="text-sm font-medium hover:text-gray-500 transition-colors tracking-tight leading-tight"
            >
              {link.label}
            </a>
          ))}
          <a 
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 text-gray-800 hover:text-gray-500 transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5 stroke-1" />
          </a>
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
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col space-y-4 p-4">
            {visibleLinks.map((link) => (
              <a 
                key={link.href}
                href={link.href} 
                className="text-sm font-medium hover:text-gray-500 tracking-tight leading-tight"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a 
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-800 hover:text-gray-500 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <Instagram className="h-4 w-4 stroke-1" />
              <span className="text-sm font-medium tracking-tight leading-tight">INSTAGRAM</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}