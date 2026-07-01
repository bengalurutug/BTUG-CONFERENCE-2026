/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Calendar, User, ArrowRight, X } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogSectionProps {
  darkMode: boolean;
  blogs: BlogPost[];
}

export default function BlogSection({ darkMode, blogs }: BlogSectionProps) {
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  return (
    <section
      id="blogs"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy/20' : 'bg-gray-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">CONFERENCE ARTICLES</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            DataFam Community Blog
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Stay ahead with insights and strategies curated by the Bengaluru Tableau User Group and presenting keynote speakers.
          </p>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {blogs.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ y: -4 }}
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 ${
                darkMode ? 'bg-white/5 border-white/5 shadow-2xl' : 'bg-white border-gray-150 shadow-md'
              }`}
            >
              
              {/* Header Image */}
              <div className="aspect-[16/9] overflow-hidden relative">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-tableau-blue text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded shadow">
                  COMMUNITY ARTICLE
                </div>
              </div>

              {/* Text Area */}
              <div className="p-6 text-left flex-1 flex flex-col justify-between">
                <div>
                  {/* Meta */}
                  <div className="flex gap-4 items-center text-[10px] font-mono text-gray-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      <span>By {post.author}</span>
                    </span>
                  </div>

                  <h3 className={`text-base sm:text-lg font-sans font-extrabold mb-2 leading-snug line-clamp-2 ${
                    darkMode ? 'text-white' : 'text-tableau-navy'
                  }`}>
                    {post.title}
                  </h3>
                  
                  <p className={`text-xs leading-relaxed mb-6 line-clamp-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {post.excerpt}
                  </p>
                </div>

                {/* Read Action button */}
                <button
                  onClick={() => setActiveArticle(post)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-tableau-blue hover:text-accent-orange transition-colors cursor-pointer"
                >
                  <span>Read Full Publication</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Full Article Reader Modal overlay */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className={`max-w-2xl w-full rounded-3xl border overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto ${
                darkMode ? 'bg-tableau-navy border-white/10 text-white' : 'bg-white border-gray-150 text-tableau-navy'
              }`}
            >
              
              {/* Image banner */}
              <div className="aspect-[16/6] relative">
                <img
                  src={activeArticle.imageUrl}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/50 text-white border border-white/10 hover:bg-black/70 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Publication body */}
              <div className="p-6 sm:p-8 text-left space-y-4">
                
                {/* Meta details */}
                <div className="flex gap-4 items-center text-[10px] font-mono text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{activeArticle.date}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    <span>By {activeArticle.author}</span>
                  </span>
                </div>

                <h3 className={`text-xl sm:text-2xl font-display font-extrabold tracking-tight leading-snug ${
                  darkMode ? 'text-white' : 'text-tableau-navy'
                }`}>
                  {activeArticle.title}
                </h3>

                <p className={`text-xs leading-relaxed italic border-l-2 border-tableau-blue pl-4 py-1 bg-tableau-blue/5 rounded ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {activeArticle.excerpt}
                </p>

                <div className={`text-xs sm:text-sm leading-relaxed space-y-3 pt-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  <p>{activeArticle.content}</p>
                  <p>In addition to that, this theme will be a cornerstone highlight at the upcoming BTUG Conference 2026 in ITC Gardenia, Bengaluru. Keynotes will feature practical live demos showcasing integration benchmarks, real-time metrics auditing protocols, and standard corporate deployment methodologies.</p>
                  <p>Make sure to bring your laptop and participate in the Hands-on breakout tracks. Registrations are open right now, with student passes subsidized to support rising talent.</p>
                </div>

                <div className="pt-6 border-t border-gray-150 dark:border-white/5 flex justify-end">
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="px-4 py-2 rounded-xl bg-tableau-blue text-white text-xs font-mono font-bold hover:bg-tableau-blue/80 cursor-pointer"
                  >
                    Close Publication
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
