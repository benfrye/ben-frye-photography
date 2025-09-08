'use client';

import React, { useState } from 'react';
import { Mail, Instagram, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { siteContent } from '@/data/content';

export default function Contact() {
  const { contact, site } = siteContent;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      // Replace YOUR_FORMSPREE_ID with your actual Formspree form ID
      const response = await fetch('https://formspree.io/f/xblaqvpk', {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setSubmitStatus('success');
        form.reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-normal text-gray-800 mb-4 tracking-wide">
            {contact.title}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm leading-relaxed font-normal">
            {contact.description}
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder={contact.form.namePlaceholder}
                  className="w-full px-0 py-4 text-gray-800 bg-transparent border-0 border-b border-gray-200 focus:border-gray-400 focus:outline-none transition-colors placeholder-gray-400 font-normal"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder={contact.form.emailPlaceholder}
                  className="w-full px-0 py-4 text-gray-800 bg-transparent border-0 border-b border-gray-200 focus:border-gray-400 focus:outline-none transition-colors placeholder-gray-400 font-normal"
                  required
                />
              </div>
              <div>
                <textarea
                  name="message"
                  placeholder={contact.form.messagePlaceholder}
                  rows={6}
                  className="w-full px-0 py-4 text-gray-800 bg-transparent border-0 border-b border-gray-200 focus:border-gray-400 focus:outline-none transition-colors placeholder-gray-400 font-normal resize-none"
                  required
                ></textarea>
              </div>
              
              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="flex items-center space-x-2 text-green-600 text-sm">
                  <CheckCircle className="h-4 w-4" />
                  <span>Message sent successfully! I&apos;ll get back to you soon.</span>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="flex items-center space-x-2 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4" />
                  <span>Sorry, there was an error sending your message. Please try again.</span>
                </div>
              )}
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gray-900 text-white px-8 py-3 text-sm font-medium tracking-widest hover:bg-gray-700 transition-colors flex items-center space-x-2 uppercase group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className={`h-4 w-4 stroke-1 ${isSubmitting ? 'animate-pulse' : 'group-hover:scale-110'} transition-transform`} />
                <span>{isSubmitting ? 'Sending...' : contact.form.submitLabel}</span>
              </button>
            </form>
          </div>
          
          {/* Contact Info */}
          <div className="lg:pl-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-medium mb-4 text-gray-800 tracking-widest uppercase">
                  Direct Contact
                </h3>
                <div className="space-y-3">
                  <a 
                    href={`mailto:${site.email}`}
                    className="flex items-center space-x-3 text-gray-600 hover:text-gray-800 transition-colors group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Mail className="h-4 w-4 stroke-1" />
                    <span className="font-normal">{site.email}</span>
                  </a>
                  <a 
                    href={`https://instagram.com/${site.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-gray-600 hover:text-gray-800 transition-colors group"
                  >
                    <Instagram className="h-4 w-4 stroke-1" />
                    <span className="font-normal">{site.instagram}</span>
                  </a>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-4 text-gray-800 tracking-widest uppercase">
                  Response Time
                </h3>
                <p className="text-gray-600 text-sm font-normal leading-relaxed">
                  I typically respond to inquiries within 24-48 hours. For urgent matters, 
                  feel free to reach out directly via email.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}