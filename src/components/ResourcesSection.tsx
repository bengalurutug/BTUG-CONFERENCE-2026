/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Download, FileText, Check, Database, Award, Mail, BookOpen } from 'lucide-react';

interface ResourcesProps {
  darkMode: boolean;
  resourcesList: Array<{ title: string; type: string; size: string; link: string; category: string }>;
}

export default function ResourcesSection({ darkMode, resourcesList }: ResourcesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [downloadingIndex, setDownloadingIndex] = useState<number | null>(null);

  const categories = ['All', 'Tableau Workbooks', 'Datasets', 'Learning Paths', 'Certification Resources', 'Community Newsletter'];

  const filteredResources = resourcesList.filter(res => {
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      res.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || res.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (index: number) => {
    setDownloadingIndex(index);
    setTimeout(() => {
      setDownloadingIndex(null);
    }, 2000);
  };

  const getIcon = (category: string) => {
    switch (category) {
      case 'Tableau Workbooks':
        return BookOpen;
      case 'Datasets':
        return Database;
      case 'Certification Resources':
        return Award;
      case 'Community Newsletter':
        return Mail;
      default:
        return FileText;
    }
  };

  return (
    <section
      id="resources"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">RESOURCE CENTER</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            DataFam Reference Hub
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Download Tableau Public workbooks, practice datasets, Python scripts, certification study checklists, and monthly community newsletters.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className={`p-5 rounded-2xl border mb-8 flex flex-col md:flex-row gap-4 items-center justify-between ${
          darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150 shadow-sm'
        }`}>
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search workbooks, datasets, study guides..."
              className={`w-full text-xs pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
              }`}
            />
          </div>

          {/* Category Scroller */}
          <div className="flex gap-2 overflow-x-auto pb-1 w-full md:w-auto scrollbar-thin scrollbar-thumb-gray-300">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-2 rounded-xl text-[10px] font-mono border whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-tableau-blue border-tableau-blue text-white font-bold'
                    : darkMode
                    ? 'border-white/5 text-gray-400 bg-white/3 hover:border-white/15 hover:bg-white/5'
                    : 'border-gray-200 text-gray-500 bg-white hover:bg-gray-50'
                }`}
              >
                {cat === 'All' ? 'All Resources' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.length === 0 ? (
            <div className="p-12 text-center rounded-2xl border border-dashed border-gray-200 dark:border-white/10 col-span-3">
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                No resources found matching your search. Try different filters.
              </p>
            </div>
          ) : (
            filteredResources.map((res, index) => {
              const ResIcon = getIcon(res.category);
              const isDownloading = downloadingIndex === index;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
                  className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
                    darkMode
                      ? 'bg-white/5 border-white/5 hover:border-tableau-blue/30 shadow-lg'
                      : 'bg-gray-50 border-gray-150 hover:bg-white hover:border-tableau-blue/20 hover:shadow-md'
                  }`}
                >
                  <div className="flex gap-4 items-start mb-4">
                    <div className="w-10 h-10 rounded-xl bg-tableau-blue/10 text-tableau-blue flex items-center justify-center flex-shrink-0">
                      <ResIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                        {res.category}
                      </span>
                      <h4 className={`text-xs sm:text-sm font-sans font-extrabold line-clamp-2 mt-0.5 ${
                        darkMode ? 'text-white' : 'text-tableau-navy'
                      }`}>
                        {res.title}
                      </h4>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-150 dark:border-white/5 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-gray-400">
                      Format: {res.type} • {res.size}
                    </span>

                    {/* Download Action Trigger */}
                    <button
                      onClick={() => handleDownload(index)}
                      disabled={isDownloading}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold border transition-all ${
                        isDownloading
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                          : darkMode
                          ? 'border-white/10 text-gray-300 hover:bg-white/5 hover:border-tableau-blue/40'
                          : 'border-gray-250 text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {isDownloading ? (
                        <>
                          <Check className="w-3.5 h-3.5 animate-pulse" />
                          <span>Started!</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
}
