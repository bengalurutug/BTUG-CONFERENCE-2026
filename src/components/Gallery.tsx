/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Eye, X, HelpCircle } from 'lucide-react';

interface GalleryProps {
  darkMode: boolean;
}

export default function Gallery({ darkMode }: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Event Keynotes', 'Volunteer Moments', 'Visual Networking', 'Iron Viz Awards'];

  const galleryImages = [
    {
      url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
      category: 'Event Keynotes',
      title: 'Opening Ceremony Crowd'
    },
    {
      url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=600',
      category: 'Volunteer Moments',
      title: 'Squad Morning Briefing'
    },
    {
      url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600',
      category: 'Visual Networking',
      title: 'Attendee Exchange Huddle'
    },
    {
      url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
      category: 'Iron Viz Awards',
      title: 'Iron Viz Grand Champion Announcement'
    },
    {
      url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=600',
      category: 'Volunteer Moments',
      title: 'Main Arena Stage Volunteers'
    },
    {
      url: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=600',
      category: 'Visual Networking',
      title: 'Figma Design Workshop Huddle'
    }
  ];

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy/20' : 'bg-gray-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">GALLERY</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            BTUG Event Photo Gallery
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Capturing the laughter, active dashboards collaborations, hands-on tutorials, and volunteer key moments.
          </p>
        </div>

        {/* Gallery Filter buttons */}
        <div className="flex justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-mono border transition-all ${
                activeCategory === cat
                  ? 'bg-tableau-blue border-tableau-blue text-white font-bold'
                  : darkMode
                  ? 'border-white/5 text-gray-300 bg-white/3 hover:border-white/15'
                  : 'border-gray-200 text-gray-500 bg-white hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Columns Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((img, idx) => (
            <div
              key={idx}
              className="break-inside-avoid rounded-2xl overflow-hidden relative group border border-gray-200 dark:border-white/5 shadow-md cursor-pointer"
              onClick={() => setSelectedImage(img.url)}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full object-cover transition-transform duration-550 group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              
              {/* Cover overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
                <div className="text-right">
                  <span className="bg-tableau-blue text-white font-mono text-[8px] font-bold px-2 py-0.5 rounded shadow">
                    {img.category}
                  </span>
                </div>
                <div className="text-left flex items-center justify-between">
                  <p className="text-white text-xs font-bold font-sans">{img.title}</p>
                  <Eye className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full screen Image Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 text-white hover:bg-white/15 border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              src={selectedImage}
              alt="Expanded Preview"
              className="max-w-full max-h-[85vh] rounded-2xl object-contain border border-white/10 shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
