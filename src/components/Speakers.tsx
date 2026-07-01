/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Twitter, MessageSquare, Award, BookOpen, ExternalLink, X, Compass } from 'lucide-react';
import { Speaker } from '../types';

interface SpeakersProps {
  darkMode: boolean;
  speakers: Speaker[];
}

export default function Speakers({ darkMode, speakers }: SpeakersProps) {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [filterFeatured, setFilterFeatured] = useState<boolean>(false);

  const displayedSpeakers = filterFeatured
    ? speakers.filter(s => s.featured)
    : speakers;

  return (
    <section
      id="speakers"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-transparent' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl text-left">
            <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">EXPERTS</h2>
            <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Featured Global & Local Speakers
            </p>
            <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mt-4 rounded-full"></div>
            <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Meet the industry architects, Tableau Zen Masters, AI pioneers, and data leaders driving analytics in 2026.
            </p>
          </div>

          {/* Filtering Toggles */}
          <div className="flex gap-2 mt-6 md:mt-0">
            <button
              onClick={() => setFilterFeatured(false)}
              className={`px-4 py-2 rounded-xl text-xs font-mono border transition-all ${
                !filterFeatured
                  ? 'bg-tableau-blue border-tableau-blue text-white font-bold'
                  : darkMode
                  ? 'border-white/10 text-gray-300 hover:border-white/20'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              All Speakers
            </button>
            <button
              onClick={() => setFilterFeatured(true)}
              className={`px-4 py-2 rounded-xl text-xs font-mono border transition-all ${
                filterFeatured
                  ? 'bg-accent-orange border-accent-orange text-white font-bold shadow-md shadow-accent-orange/10'
                  : darkMode
                  ? 'border-white/10 text-gray-300 hover:border-white/20'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              Keynotes & Visionaries
            </button>
          </div>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedSpeakers.map((speaker, idx) => (
            <motion.div
              key={speaker.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between group transition-all duration-300 ${
                darkMode
                  ? 'glass border-white/10 hover:border-tableau-blue/30 shadow-xl glow-blue'
                  : 'bg-gray-50 border-gray-150 hover:bg-white hover:border-tableau-blue/20 hover:shadow-lg'
              }`}
            >
              {/* Profile Image & LinkedIn overlay */}
              <div className="relative aspect-square overflow-hidden bg-gray-200 dark:bg-black/10">
                <img
                  src={speaker.photoUrl}
                  alt={speaker.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Accent */}
                {speaker.featured && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-accent-orange to-red-500 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md shadow-md">
                    VISIONARY
                  </div>
                )}

                {/* LinkedIn Overlay icon */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <a
                    href={speaker.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 bg-tableau-blue hover:bg-tableau-blue/80 text-white rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => setSelectedSpeaker(speaker)}
                    className="p-2.5 bg-white hover:bg-gray-100 text-tableau-navy rounded-full shadow-lg hover:scale-110 transition-transform"
                    title="Read Biography"
                  >
                    <BookOpen className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Speaker Info Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className={`text-base font-sans font-extrabold mb-1 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                    {speaker.name}
                  </h3>
                  <p className="text-xs text-tableau-blue font-bold font-mono tracking-tight mb-2">
                    {speaker.company}
                  </p>
                  <p className={`text-xs font-sans mb-4 min-h-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {speaker.designation}
                  </p>
                </div>

                {/* Bottom Speaker Session info & action button */}
                <div className="pt-3 border-t border-gray-100 dark:border-white/5">
                  <p className={`text-[9px] font-mono tracking-wider text-gray-400 uppercase mb-1`}>ACTIVE SESSION</p>
                  <h4
                    onClick={() => setSelectedSpeaker(speaker)}
                    className={`text-xs font-sans font-bold line-clamp-1 mb-3 cursor-pointer hover:text-tableau-blue transition-colors ${
                      darkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}
                  >
                    {speaker.sessionTitle}
                  </h4>

                  <button
                    onClick={() => setSelectedSpeaker(speaker)}
                    className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl border text-[10px] font-mono font-bold transition-all ${
                      darkMode
                        ? 'border-white/10 text-gray-300 bg-white/5 hover:bg-white/10 hover:border-tableau-blue/30'
                        : 'border-gray-250 text-gray-600 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <span>View Session Details & Bio</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Speaker Biography Modal */}
      {selectedSpeaker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full max-w-2xl rounded-2xl border p-6 overflow-hidden relative shadow-2xl ${
              darkMode ? 'bg-tableau-navy border-white/10 text-white' : 'bg-white border-gray-150 text-tableau-navy'
            }`}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedSpeaker(null)}
              className={`absolute top-4 right-4 p-1.5 rounded-lg border ${
                darkMode ? 'border-white/10 hover:bg-white/5' : 'border-gray-200 hover:bg-gray-100'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Grid Layout inside modal */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-4">
              
              {/* Photo Pane */}
              <div className="sm:col-span-4">
                <div className="aspect-square rounded-xl overflow-hidden border-2 border-tableau-blue mb-4">
                  <img
                    src={selectedSpeaker.photoUrl}
                    alt={selectedSpeaker.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Social links */}
                <div className="flex gap-2 justify-center">
                  <a
                    href={selectedSpeaker.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-tableau-blue text-white text-xs font-mono font-bold hover:bg-tableau-blue/80 transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              {/* Bio Details Pane */}
              <div className="sm:col-span-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-display font-extrabold tracking-tight">
                      {selectedSpeaker.name}
                    </h3>
                    {selectedSpeaker.featured && (
                      <span className="bg-accent-orange/10 border border-accent-orange/35 text-accent-orange text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-md">
                        FEATURED
                      </span>
                    )}
                  </div>
                  
                  <p className="text-xs text-tableau-blue font-bold font-mono uppercase tracking-wider mb-2">
                    {selectedSpeaker.company} — {selectedSpeaker.designation}
                  </p>

                  {/* Biography */}
                  <div className="mb-6">
                    <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">BIOGRAPHY</h4>
                    <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {selectedSpeaker.bio}
                    </p>
                  </div>

                  {/* Designated Talk */}
                  <div>
                    <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">PRESENTATION TOPIC</h4>
                    <div className={`p-3.5 rounded-xl border ${
                      darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'
                    }`}>
                      <h5 className="font-sans font-bold text-xs text-gradient-primary mb-1">
                        {selectedSpeaker.sessionTitle}
                      </h5>
                      <p className={`text-[11px] leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Check our interactive agenda timetable to bookmark this breakout or keynote track.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Close modal action button */}
                <div className="mt-6 pt-4 border-t border-gray-150 dark:border-white/5 text-right">
                  <button
                    onClick={() => setSelectedSpeaker(null)}
                    className={`text-xs font-medium px-4 py-2 border rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 ${
                      darkMode ? 'border-white/10 text-gray-300' : 'border-gray-250 text-gray-500'
                    }`}
                  >
                    Close Profile
                  </button>
                </div>
              </div>

            </div>

          </motion.div>
        </div>
      )}

    </section>
  );
}
