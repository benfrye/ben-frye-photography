'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Portfolio from '@/components/Portfolio';
import Prints from '@/components/Prints';
import About from '@/components/About';
import Contact from '@/components/Contact';
import ProjectModal from '@/components/ui/Modal';
import { Project } from '@/data/projects';
import { isFeatureEnabled } from '@/data/featureFlags';

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleProjectSelect = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <Hero />
        <Portfolio onProjectSelect={handleProjectSelect} />
        
        {/* Prints section - only show if feature is enabled */}
        {isFeatureEnabled('enablePrints') && <Prints />}
        
        <About />
        <Contact />
      </div>
      
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}