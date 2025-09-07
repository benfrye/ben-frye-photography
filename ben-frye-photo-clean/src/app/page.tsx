'use client';

import React, { useState } from 'react';
import { Camera, Menu, X, Mail, Instagram, ShoppingCart, ArrowRight, Eye, Printer } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  // Sample portfolio data - you'll replace with your actual images
  const portfolioProjects = [
    {
      id: 1,
      title: "Street Life",
      category: "Street Photography",
      description: "Capturing the raw energy and authentic moments of urban life",
      images: [
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&h=600&fit=crop"
      ],
      year: "2024"
    },
    {
      id: 2,
      title: "Live Music Series",
      category: "Music Shows",
      description: "Behind the scenes and on stage at local venues",
      images: [
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800&h=600&fit=crop"
      ],
      year: "2023-2024"
    },
    {
      id: 3,
      title: "Public Gatherings",
      category: "Events",
      description: "Community events, festivals, and public celebrations",
      images: [
        "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop"
      ],
      year: "2024"
    }
  ];

  // Sample prints for sale
  const availablePrints = [
    {
      id: 1,
      title: "Downtown Energy",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=900&fit=crop",
      prices: {
        "3x4.5": 25,
        "9x13.5": 75,
        "15x22.5": 150
      },
      inStock: true
    },
    {
      id: 2,
      title: "Concert Moment",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=900&fit=crop",
      prices: {
        "3x4.5": 25,
        "9x13.5": 75,
        "15x22.5": 150
      },
      inStock: true
    }
  ];

  const Navigation = () => (
    <nav className="bg-white/90 backdrop-blur-sm text-gray-700 p-4 fixed w-full top-0 z-50 border-b border-gray-200">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 flex items-center justify-center">
            <Camera className="h-5 w-5 text-gray-600 stroke-1" />
          </div>
          <span className="text-xl font-light tracking-wide text-gray-800">Ben Frye</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          <a href="#home" className="text-sm font-medium hover:text-gray-500 transition-colors tracking-wider">HOME</a>
          <a href="#portfolio" className="text-sm font-medium hover:text-gray-500 transition-colors tracking-wider">PORTFOLIO</a>
          <a href="#prints" className="text-sm font-medium hover:text-gray-500 transition-colors tracking-wider">PRINTS</a>
          <a href="#about" className="text-sm font-medium hover:text-gray-500 transition-colors tracking-wider">ABOUT</a>
          <a href="#contact" className="text-sm font-medium hover:text-gray-500 transition-colors tracking-wider">CONTACT</a>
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
            <a href="#home" className="text-sm font-medium hover:text-gray-500 tracking-wider">HOME</a>
            <a href="#portfolio" className="text-sm font-medium hover:text-gray-500 tracking-wider">PORTFOLIO</a>
            <a href="#prints" className="text-sm font-medium hover:text-gray-500 tracking-wider">PRINTS</a>
            <a href="#about" className="text-sm font-medium hover:text-gray-500 tracking-wider">ABOUT</a>
            <a href="#contact" className="text-sm font-medium hover:text-gray-500 tracking-wider">CONTACT</a>
          </div>
        </div>
      )}
    </nav>
  );

  const Hero = () => (
    <section id="home" className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-6xl md:text-7xl font-thin mb-6 text-gray-800 tracking-tight leading-none">
            Ben Frye
          </h1>
          <h2 className="text-lg md:text-xl text-gray-500 mb-8 font-light tracking-widest uppercase">
            Street Photography & Live Music
          </h2>
          <p className="text-base mb-10 text-gray-600 leading-relaxed max-w-md font-light">
            Capturing authentic moments in urban environments and music venues. 
            Each frame documents genuine human connections and cultural experiences.
          </p>
          <div className="flex space-x-4">
            <a href="#portfolio" className="bg-gray-900 text-white px-8 py-3 text-sm font-medium tracking-widest hover:bg-gray-700 transition-colors uppercase group flex items-center space-x-2">
              <Eye className="h-4 w-4 stroke-1" />
              <span>View Work</span>
            </a>
            <a href="#prints" className="border border-gray-300 text-gray-800 px-8 py-3 text-sm font-medium tracking-widest hover:border-gray-400 transition-colors uppercase group flex items-center space-x-2">
              <Printer className="h-4 w-4 stroke-1" />
              <span>Shop Prints</span>
            </a>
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

  const Portfolio = () => (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-800 mb-4 tracking-wider">Selected Work</h2>
          <div className="w-12 h-0.5 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed font-light">
            A curated collection spanning street photography, live music documentation, and public events. 
            Click to explore each series in detail.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {portfolioProjects.map((project) => (
            <div 
              key={project.id} 
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden mb-6">
                <img 
                  src={project.images[0]} 
                  alt={project.title}
                  className="w-full h-80 object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-white bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-2 text-gray-800">
                    <Eye className="h-4 w-4 stroke-1" />
                    <span className="text-sm font-medium tracking-wider">VIEW PROJECT</span>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-light mb-2 text-gray-800 tracking-wide">{project.title}</h3>
              <p className="text-xs text-gray-500 mb-1 uppercase tracking-widest font-medium">{project.category}</p>
              <p className="text-xs text-gray-400 font-light">{project.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const Prints = () => (
    <section id="prints" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-800 mb-4 tracking-wider">Limited Prints</h2>
          <div className="w-12 h-0.5 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed font-light">
            Museum-quality prints available in three carefully considered sizes. Each piece is printed to order on archival paper.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {availablePrints.map((print) => (
            <div key={print.id} className="bg-white shadow-sm overflow-hidden group">
              <img 
                src={print.image} 
                alt={print.title}
                className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="p-8">
                <h3 className="text-lg font-light mb-6 text-gray-800 tracking-wide">{print.title}</h3>
                <div className="space-y-3 mb-8">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-light">3×4.5" (½" border)</span>
                    <span className="font-medium text-gray-800">${print.prices["3x4.5"]}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-light">9×13.5" (1" border)</span>
                    <span className="font-medium text-gray-800">${print.prices["9x13.5"]}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-light">15×22.5" (1" border)</span>
                    <span className="font-medium text-gray-800">${print.prices["15x22.5"]}</span>
                  </div>
                </div>
                <button className="w-full bg-gray-900 text-white py-3 text-sm font-medium tracking-widest hover:bg-gray-700 transition-colors flex items-center justify-center space-x-2 uppercase group">
                  <ShoppingCart className="h-4 w-4 stroke-1 group-hover:scale-110 transition-transform" />
                  <span>Add to Cart</span>
                  <ArrowRight className="h-3 w-3 stroke-1 opacity-0 group-hover:opacity-100 transition-all" />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-white p-8 max-w-2xl mx-auto shadow-sm">
            <h3 className="text-sm font-medium mb-3 text-gray-800 tracking-widest uppercase">Print Details</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-light">
              Printed on archival fine art paper using pigment inks. Each print includes specified borders 
              and ships within 5-7 business days. Carefully packaged for safe delivery nationwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );

  const About = () => (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop" 
              alt="Ben Frye" 
              className="rounded-sm shadow-lg grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div>
            <h2 className="text-3xl font-light mb-8 text-gray-800 tracking-wider">About Ben</h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6 text-sm leading-relaxed font-light">
                Street photographer specializing in capturing the authentic 
                energy of urban life and live music scenes. My work focuses on genuine human moments 
                and the cultural experiences that define our communities.
              </p>
              <p className="mb-6 text-sm leading-relaxed font-light">
                Having participated in several group shows and artist exchanges, I believe in the 
                power of photography to document and celebrate the vibrant life happening all around us.
              </p>
              <p className="mb-8 text-sm leading-relaxed font-light">
                When I'm not wandering the streets with my camera, you'll find me at local venues 
                capturing the raw energy of live performances and the connection between artists and their audiences.
              </p>
              
              <h3 className="text-sm font-medium mb-4 text-gray-800 tracking-widest uppercase">Recent Exhibitions</h3>
              <ul className="space-y-2 text-xs text-gray-500 font-light">
                <li>• [Group Show Name] - [Venue] - [Year]</li>
                <li>• [Artist Exchange] - [Location] - [Year]</li>
                <li>• [Exhibition Name] - [Gallery] - [Year]</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const Contact = () => (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-800 mb-4 tracking-wider">Get In Touch</h2>
          <div className="w-12 h-0.5 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed font-light">
            Interested in commissioning work, purchasing prints, or collaborating on a project? 
            I'd love to hear from you.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <div className="space-y-6">
              <a href="mailto:contact@benfryephoto.com" className="flex items-center space-x-3 text-gray-600 hover:text-gray-800 transition-colors group">
                <div className="w-6 h-6 flex items-center justify-center">
                  <Mail className="h-4 w-4 stroke-1 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-sm tracking-wide font-light">contact@benfryephoto.com</span>
              </a>
              <a href="#" className="flex items-center space-x-3 text-gray-600 hover:text-gray-800 transition-colors group">
                <div className="w-6 h-6 flex items-center justify-center">
                  <Instagram className="h-4 w-4 stroke-1 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-sm tracking-wide font-light">@benfryephoto</span>
              </a>
            </div>
          </div>
          
          <div className="bg-gray-50 p-8">
            <div className="space-y-6">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full p-4 bg-white text-gray-800 placeholder-gray-400 border border-gray-200 focus:border-gray-400 focus:outline-none text-sm font-light"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full p-4 bg-white text-gray-800 placeholder-gray-400 border border-gray-200 focus:border-gray-400 focus:outline-none text-sm font-light"
              />
              <textarea 
                placeholder="Message" 
                rows={5}
                className="w-full p-4 bg-white text-gray-800 placeholder-gray-400 border border-gray-200 focus:border-gray-400 focus:outline-none text-sm resize-none font-light"
              />
              <button 
                onClick={() => alert('Contact form will be connected to email service')}
                className="w-full bg-gray-900 text-white py-4 text-sm font-medium tracking-widest hover:bg-gray-700 transition-colors uppercase group flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <ArrowRight className="h-3 w-3 stroke-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  // Project Modal
  const ProjectModal = ({ project, onClose }: { project: any; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-sm max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-light text-gray-800 tracking-wider">{project.title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-800 transition-colors p-2 hover:bg-gray-100 rounded-full">
              <X className="h-5 w-5 stroke-1" />
            </button>
          </div>
          <p className="text-gray-500 mb-8 text-sm leading-relaxed font-light">{project.description}</p>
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

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <Hero />
        <Portfolio />
        <Prints />
        <About />
        <Contact />
      </div>
      
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
}