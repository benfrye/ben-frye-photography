'use client';

import React from 'react';
import { Eye } from 'lucide-react';
import { siteContent } from '@/data/content';
import { portfolioProjects, Project } from '@/data/projects';

interface PortfolioProps {
  onProjectSelect: (project: Project) => void;
}

export default function Portfolio({ onProjectSelect }: PortfolioProps) {
  const { portfolio } = siteContent;

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-800 mb-4 tracking-wider">
            {portfolio.title}
          </h2>
          <div className="w-12 h-0.5 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed font-light">
            {portfolio.description}
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {portfolioProjects.map((project) => (
            <div 
              key={project.id} 
              className="group cursor-pointer"
              onClick={() => onProjectSelect(project)}
            >
              <div className="relative mb-6 rounded overflow-hidden">
                <img 
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-80 object-cover transition-all duration-300 group-hover:scale-105 group-hover:brightness-75"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-2 text-white bg-black bg-opacity-50 px-4 py-2 rounded pointer-events-auto">
                    <Eye className="h-4 w-4 stroke-1" />
                    <span className="text-sm font-medium tracking-wider">VIEW PROJECT</span>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-normal mb-2 text-gray-800 tracking-wide">
                {project.title}
              </h3>
              <p className="text-xs text-gray-500 mb-1 uppercase tracking-widest font-medium">
                {project.category}
              </p>
              <p className="text-xs text-gray-400 font-normal">
                {project.year}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}