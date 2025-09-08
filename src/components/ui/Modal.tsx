'use client';

import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Project } from '@/data/projects';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-sm max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-light text-gray-800 tracking-wider">
                  {project.title}
                </h2>
                <button 
                  onClick={onClose} 
                  className="text-gray-400 hover:text-gray-800 transition-colors p-2 hover:bg-gray-100 rounded-full ml-4"
                >
                  <X className="h-5 w-5 stroke-1" />
                </button>
              </div>
              <div className="flex items-center mt-2 space-x-4">
                <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">
                  {project.category}
                </p>
                <p className="text-xs text-gray-400 font-normal">
                  {project.year}
                </p>
                {project.externalLink && (
                  <a
                    href={project.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-800 font-medium tracking-widest uppercase transition-colors border-b border-gray-300 hover:border-gray-600"
                  >
                    <ExternalLink className="h-3 w-3 stroke-1" />
                    <span>{project.externalLinkText || "View Online"}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
          
          <p className="text-gray-500 mb-8 text-sm leading-relaxed font-light">
            {project.description}
          </p>
          
          <div className="grid gap-6">
            {project.images.map((image: string, index: number) => (
              <img 
                key={index}
                src={image} 
                alt={`${project.title} ${index + 1}`}
                className="w-full rounded-sm"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}