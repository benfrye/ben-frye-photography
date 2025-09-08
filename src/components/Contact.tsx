'use client';

import React, { useState } from 'react';
import { Mail, Instagram, ArrowRight } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function Contact() {
  const { contact, site } = siteContent;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    alert('Contact form will be connected to email service');
    console.log('Form data:', formData);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-800 mb-4 tracking-wider">
            {contact.title}
          </h2>
          <div className="w-12 h-0.5 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed font-light">
            {contact.description}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <div className="space-y-6">
              <a 
                href={`mailto:${site.email}`} 
                className="flex items-center space-x-3 text-gray-600 hover:text-gray-800 transition-colors group"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <Mail className="h-4 w-4 stroke-1 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-sm tracking-wide font-normal">{site.email}</span>
              </a>
              <a 
                href="#" 
                className="flex items-center space-x-3 text-gray-600 hover:text-gray-800 transition-colors group"
              >
                <div className="w-6 h-6 flex items-center justify-center">
                  <Instagram className="h-4 w-4 stroke-1 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-sm tracking-wide font-normal">{site.instagram}</span>
              </a>
            </div>
          </div>
          
          <div className="bg-gray-50 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <input 
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={contact.form.namePlaceholder}
                required
                className="w-full p-4 bg-white text-gray-800 placeholder-gray-400 border border-gray-200 focus:border-gray-400 focus:outline-none text-sm font-light"
              />
              <input 
                type="email"
                name="email" 
                value={formData.email}
                onChange={handleInputChange}
                placeholder={contact.form.emailPlaceholder}
                required
                className="w-full p-4 bg-white text-gray-800 placeholder-gray-400 border border-gray-200 focus:border-gray-400 focus:outline-none text-sm font-light"
              />
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder={contact.form.messagePlaceholder}
                rows={5}
                required
                className="w-full p-4 bg-white text-gray-800 placeholder-gray-400 border border-gray-200 focus:border-gray-400 focus:outline-none text-sm resize-none font-light"
              />
              <button 
                type="submit"
                className="w-full bg-gray-900 text-white py-4 text-sm font-medium tracking-widest hover:bg-gray-700 transition-colors uppercase group flex items-center justify-center space-x-2"
              >
                <span>{contact.form.submitLabel}</span>
                <ArrowRight className="h-3 w-3 stroke-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}