'use client';

import React from 'react';
import { siteContent } from '@/data/content';

export default function About() {
  const { about } = siteContent;

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Portrait */}
          <div>
            <div className="relative">
              <img 
                src={about.image} 
                alt="Ben Frye"
                className="w-full max-w-md mx-auto rounded-sm shadow-sm"
              />
              {/* Photo Credit */}
              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500 font-light tracking-wide">
                  {about.imageCredit}
                </p>
              </div>
            </div>
          </div>
          
          {/* Bio Content with Header */}
          <div>
            {/* About Header - now inline with content */}
            <h2 className="text-3xl font-normal text-gray-800 mb-8 tracking-wide">
              {about.title}
            </h2>
            
            <div className="space-y-6">
              {about.bio.map((paragraph, index) => (
                <p key={index} className="text-gray-600 leading-relaxed font-normal">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}