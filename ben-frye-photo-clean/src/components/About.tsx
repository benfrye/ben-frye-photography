'use client';

import React from 'react';
import { siteContent } from '@/data/content';

export default function About() {
  const { about } = siteContent;

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src={about.image} 
              alt="Ben Frye" 
              className="rounded-sm shadow-lg grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div>
            <h2 className="text-3xl font-light mb-8 text-gray-800 tracking-wider">
              {about.title}
            </h2>
            <div className="prose prose-lg text-gray-600">
              {about.bio.map((paragraph, index) => (
                <p key={index} className="mb-6 text-sm leading-relaxed font-light">
                  {paragraph}
                </p>
              ))}
              
              <h3 className="text-sm font-medium mb-4 text-gray-800 tracking-widest uppercase">
                {about.exhibitions.title}
              </h3>
              <ul className="space-y-2 text-xs text-gray-500 font-light">
                {about.exhibitions.items.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}