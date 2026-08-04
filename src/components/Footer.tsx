/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Heart, ExternalLink } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  onNavigate: (section: string) => void;
  onOpenSitemap?: () => void;
}

export default function Footer({ darkMode, onNavigate, onOpenSitemap }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Home', section: 'hero' },
    { name: 'Tracks', section: 'tracks' },
    { name: 'Schedule Agenda', section: 'agenda' },
    { name: 'Speakers', section: 'speakers' },
    { name: 'Sponsors', section: 'sponsors' },
    { name: 'Volunteer program', section: 'volunteer' },
    { name: 'Call for Speakers', section: 'cfp' },
    { name: 'Secure Pass', section: 'attend' },
    { name: 'Resource Center', section: 'resources' },
    { name: 'Venue Guide', section: 'venue' },
    { name: 'Sitemap Index', section: 'sitemap' },
  ];

  return (
    <footer
      className={`py-12 border-t transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy border-white/5 text-gray-400' : 'bg-white border-gray-150 text-gray-500'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main top layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-8 pb-8 border-b border-gray-150 dark:border-white/5 text-left">
          
          {/* Col 1 Brand detail */}
          <div className="md:col-span-5 space-y-3">
            <h4 className={`text-base font-display font-black tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              BTUG Conference 2026
            </h4>
            <p className="text-xs leading-relaxed max-w-sm">
              India's premier community conference organized by the Bengaluru Tableau User Group. Dedicated to Tableau, business intelligence, data engineering, and Generative AI.
            </p>
            <div className="flex items-center gap-1.5 text-[10px] font-mono">
              <ShieldCheck className="w-4 h-4 text-tableau-blue" />
              <span>Official Salesforce User Group Affiliate Chapter</span>
            </div>
          </div>

          {/* Col 2 Quick links */}
          <div className="md:col-span-7">
            <h5 className={`text-xs font-mono font-bold tracking-wider mb-4 uppercase ${darkMode ? 'text-gray-200' : 'text-tableau-navy'}`}>
              QUICK CONFERENCE NAVIGATION
            </h5>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4">
              {footerLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    if (link.section === 'sitemap' && onOpenSitemap) {
                      onOpenSitemap();
                    } else {
                      onNavigate(link.section);
                    }
                  }}
                  className="text-left text-xs font-sans hover:text-tableau-blue transition-colors cursor-pointer block"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom copyright alignment */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono">
          <div>
            <p>© {currentYear} Bengaluru Tableau User Group. All rights reserved.</p>
            <p className="mt-1 text-gray-500 text-[9px]">
              Disclaimer: BTUG is an independent, community-run user group. Tableau, Salesforce, Einstein, and Pulse are registered trademarks of Salesforce, Inc.
            </p>
          </div>

          <div className="flex gap-4 items-center flex-wrap">
            {onOpenSitemap && (
              <button
                onClick={onOpenSitemap}
                className="hover:text-tableau-blue transition-colors flex items-center gap-1 cursor-pointer font-bold text-tableau-blue dark:text-tableau-blue"
              >
                <span>Sitemap</span>
              </button>
            )}

            {onOpenSitemap && <span className="text-gray-300 dark:text-white/10">|</span>}

            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="hover:text-tableau-blue transition-colors flex items-center gap-1"
            >
              <span>sitemap.xml</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <span className="text-gray-300 dark:text-white/10">|</span>

            <a
              href="https://www.tableau.com/community/code-of-conduct"
              target="_blank"
              rel="noreferrer"
              className="hover:text-tableau-blue transition-colors flex items-center gap-1"
            >
              <span>Code of Conduct</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            
            <span className="text-gray-300 dark:text-white/10">|</span>

            <span className="flex items-center gap-1">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-red-500 fill-red-500" />
              <span>by the DataFam India</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
