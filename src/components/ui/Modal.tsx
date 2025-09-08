'use client';

import React from 'react';
import { X } from 'lucide-react';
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
            <h2 className="text-2xl font-light text-gray-800 tracking-wider">
              {project.title}
            </h2>
            <button 
              onClick={onClose} 
              className="text-gray-400 hover:text-gray-800 transition-colors p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5 stroke-1" />
            </button>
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