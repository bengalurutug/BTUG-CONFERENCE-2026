/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Map, ExternalLink, Download, FileCode, Check, ShieldCheck, Compass } from 'lucide-react';

interface SitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  onNavigate: (sectionId: string) => void;
}

export interface SitemapSection {
  title: string;
  category: 'Main' | 'Program & Sessions' | 'Participation & Community' | 'Resources & Venue';
  path: string;
  description: string;
  priority: string;
  changefreq: string;
}

export default function SitemapModal({ isOpen, onClose, darkMode, onNavigate }: SitemapModalProps) {
  const [copied, setCopied] = React.useState(false);

  const sections: SitemapSection[] = [
    {
      title: 'Home & Conference Overview',
      category: 'Main',
      path: '#home',
      description: 'Landing page featuring key event details, timer countdown, and highlights.',
      priority: '1.0',
      changefreq: 'Daily',
    },
    {
      title: 'About BTUG & DataFam',
      category: 'Main',
      path: '#about',
      description: 'Learn about Bengaluru Tableau User Group, mission, vision, and analytics community history.',
      priority: '0.9',
      changefreq: 'Weekly',
    },
    {
      title: 'Breakout Tracks',
      category: 'Program & Sessions',
      path: '#tracks',
      description: 'Explore technical learning tracks: Executive Analytics, Viz Artistry, Data Engineering, and GenAI.',
      priority: '0.9',
      changefreq: 'Weekly',
    },
    {
      title: 'Schedule & Agenda',
      category: 'Program & Sessions',
      path: '#agenda',
      description: 'Interactive conference timetable with session details, filtering, and schedule bookmarking.',
      priority: '0.95',
      changefreq: 'Daily',
    },
    {
      title: 'Speakers & Keynotes',
      category: 'Program & Sessions',
      path: '#speakers',
      description: 'Directory of keynote speakers, Tableau Visionaries, Ambassadors, and industry experts.',
      priority: '0.9',
      changefreq: 'Daily',
    },
    {
      title: 'Secure Pass / Registration',
      category: 'Participation & Community',
      path: '#attend',
      description: 'Register for Delegate, Student, or Sponsor passes with instant Razorpay checkout & digital badge generation.',
      priority: '1.0',
      changefreq: 'Daily',
    },
    {
      title: 'Call for Proposals (CFP)',
      category: 'Participation & Community',
      path: '#cfp',
      description: 'Submit presentation speaker abstracts for community review and break-out session slots.',
      priority: '0.85',
      changefreq: 'Weekly',
    },
    {
      title: 'Volunteer Squad',
      category: 'Participation & Community',
      path: '#volunteer',
      description: 'Apply to join the event operations, technical support, and speaker care volunteer squad.',
      priority: '0.8',
      changefreq: 'Weekly',
    },
    {
      title: 'Sponsors & Exhibitors',
      category: 'Participation & Community',
      path: '#sponsors',
      description: 'Explore corporate sponsors, solution partners, and community ecosystem supporters.',
      priority: '0.85',
      changefreq: 'Weekly',
    },
    {
      title: 'Venue & Logistics',
      category: 'Resources & Venue',
      path: '#venue',
      description: 'Location map, campus travel directions, accommodation recommendations, and facility details.',
      priority: '0.8',
      changefreq: 'Monthly',
    },
    {
      title: 'Resource Center',
      category: 'Resources & Venue',
      path: '#resources',
      description: 'Downloadable Tableau workbooks, BI whitepapers, datasets, and presentation slide decks.',
      priority: '0.75',
      changefreq: 'Weekly',
    },
    {
      title: 'Blog & News Updates',
      category: 'Resources & Venue',
      path: '#blog',
      description: 'Latest community news, conference announcements, keynote highlights, and technical articles.',
      priority: '0.85',
      changefreq: 'Daily',
    },
    {
      title: 'Community Gallery',
      category: 'Resources & Venue',
      path: '#community',
      description: 'Community photo gallery, video recaps, and attendee media uploads.',
      priority: '0.8',
      changefreq: 'Daily',
    },
  ];

  const handleCopySitemapUrl = () => {
    const isCustomDomain = window.location.hostname.includes('btug.in') || window.location.hostname.includes('btug2026.org');
    const url = isCustomDomain ? `${window.location.origin}/sitemap.xml` : 'https://btug.in/sitemap.xml';
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const categories = ['Main', 'Program & Sessions', 'Participation & Community', 'Resources & Venue'] as const;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md animate-fade-in">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className={`relative w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border max-h-[90vh] flex flex-col ${
            darkMode ? 'bg-[#0b1b2d] border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
          }`}
        >
          {/* Header */}
          <div
            className={`p-6 border-b flex items-center justify-between shrink-0 ${
              darkMode ? 'border-white/10 bg-white/5' : 'border-gray-150 bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-tableau-blue to-accent-orange p-0.5 flex items-center justify-center shadow-md">
                <Map className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-display font-extrabold tracking-tight">
                  BTUG Conference Site Map
                </h3>
                <p className="text-xs text-gray-400 font-mono">
                  XML Index & Navigation Directory for Web Crawlers & Users
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all ${
                  darkMode
                    ? 'border-tableau-blue/40 text-tableau-blue hover:bg-tableau-blue/10'
                    : 'border-tableau-blue/30 text-tableau-blue hover:bg-tableau-blue/5'
                }`}
              >
                <FileCode className="w-3.5 h-3.5" />
                <span>Raw sitemap.xml</span>
              </a>

              <button
                onClick={onClose}
                className={`p-2 rounded-xl border transition-all ${
                  darkMode ? 'border-white/10 hover:bg-white/10 text-gray-300' : 'border-gray-200 hover:bg-gray-100 text-gray-600'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-8 flex-1">
            {/* Top Info Banner */}
            <div
              className={`p-4 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs ${
                darkMode ? 'bg-tableau-blue/10 border-tableau-blue/20 text-blue-200' : 'bg-blue-50 border-blue-150 text-blue-900'
              }`}
            >
              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-tableau-blue shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold font-sans">Search Engine Optimized XML Sitemap</p>
                  <p className="text-[11px] opacity-80 mt-0.5">
                    Served live at <code className="font-mono bg-black/10 dark:bg-white/10 px-1 py-0.5 rounded">/sitemap.xml</code> with dynamic host resolution and full Google/Bing search indexing compliance.
                  </p>
                </div>
              </div>

              <button
                onClick={handleCopySitemapUrl}
                className="shrink-0 px-3 py-1.5 rounded-xl bg-tableau-blue text-white font-mono font-bold text-[11px] flex items-center gap-1.5 hover:bg-tableau-blue/90 transition-all cursor-pointer shadow"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied Link!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" />
                    <span>Copy XML URL</span>
                  </>
                )}
              </button>
            </div>

            {/* Categorized Links Grid */}
            <div className="space-y-6">
              {categories.map((cat) => {
                const catSections = sections.filter((s) => s.category === cat);
                return (
                  <div key={cat} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-accent-orange"></span>
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
                        {cat}
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {catSections.map((sec) => (
                        <div
                          key={sec.title}
                          className={`p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-3 group ${
                            darkMode
                              ? 'bg-white/5 border-white/10 hover:border-tableau-blue/50 hover:bg-white/10'
                              : 'bg-slate-50 border-gray-200 hover:border-tableau-blue/40 hover:bg-white'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h5 className="font-display font-bold text-sm tracking-tight group-hover:text-tableau-blue transition-colors">
                                {sec.title}
                              </h5>
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-tableau-blue/10 text-tableau-blue font-bold">
                                Priority {sec.priority}
                              </span>
                            </div>
                            <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                              {sec.description}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-white/5 dark:border-white/5 text-[10px] font-mono">
                            <span className="text-gray-400">Update: {sec.changefreq}</span>
                            <button
                              onClick={() => {
                                onNavigate(sec.path.replace('#', ''));
                                onClose();
                              }}
                              className="text-tableau-blue font-bold flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              <span>Navigate</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div
            className={`p-4 border-t flex items-center justify-between text-xs font-mono shrink-0 ${
              darkMode ? 'border-white/10 bg-white/5 text-gray-400' : 'border-gray-150 bg-slate-50 text-gray-500'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Compliant with Sitemaps.org Protocol v0.9</span>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-sans font-bold cursor-pointer transition-all"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
