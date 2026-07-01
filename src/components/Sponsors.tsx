/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldAlert, Sparkles, Handshake, ExternalLink } from 'lucide-react';
import { Sponsor } from '../types';

interface SponsorsProps {
  darkMode: boolean;
  sponsors: Sponsor[];
}

export default function Sponsors({ darkMode, sponsors }: SponsorsProps) {
  // Group sponsors by their designated tiers
  const titleSponsor = sponsors.filter(s => s.tier === 'Title Sponsor');
  const platinumSponsors = sponsors.filter(s => s.tier === 'Platinum');
  const goldSponsors = sponsors.filter(s => s.tier === 'Gold');
  const silverSponsors = sponsors.filter(s => s.tier === 'Silver');
  const bronzeSponsors = sponsors.filter(s => s.tier === 'Bronze');
  const communityPartners = sponsors.filter(s => s.tier === 'Community Partner');
  const academicPartners = sponsors.filter(s => s.tier === 'Academic Partner');
  const mediaPartners = sponsors.filter(s => s.tier === 'Media Partner');

  const SponsorGrid = ({ title, sponsorsList, cardClass, gridClass }: { 
    title: string; 
    sponsorsList: Sponsor[]; 
    cardClass: string;
    gridClass: string;
  }) => {
    if (sponsorsList.length === 0) return null;

    return (
      <div className="mb-12">
        <div className="flex items-center gap-2 justify-center mb-6">
          <div className="h-[1px] w-8 bg-gray-300 dark:bg-white/10"></div>
          <h4 className={`text-[10px] font-mono tracking-widest uppercase font-bold text-center ${
            title.includes('Title') ? 'text-accent-orange' : darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {title}
          </h4>
          <div className="h-[1px] w-8 bg-gray-300 dark:bg-white/10"></div>
        </div>

        <div className={gridClass}>
          {sponsorsList.map((sponsor) => (
            <motion.a
              key={sponsor.id}
              href={sponsor.website}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              className={`rounded-2xl border flex flex-col items-center justify-center p-6 relative overflow-hidden group transition-all cursor-pointer ${cardClass} ${
                darkMode
                  ? 'glass border-white/10 hover:border-tableau-blue/30 shadow-md glow-blue'
                  : 'bg-gray-50 border-gray-150 hover:bg-white hover:border-tableau-blue/20 hover:shadow-lg'
              }`}
            >
              {/* Image logo */}
              <div className="w-full h-14 flex items-center justify-center relative overflow-hidden">
                <img
                  src={sponsor.logoUrl}
                  alt={sponsor.name}
                  className="max-h-full max-w-full object-contain filter grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Sponsor details */}
              <div className="absolute bottom-2 left-0 right-0 text-center opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                <span className={`text-[9px] font-bold font-mono tracking-tight ${darkMode ? 'text-gray-300' : 'text-tableau-navy'}`}>
                  {sponsor.name}
                </span>
                <ExternalLink className="w-2.5 h-2.5 text-tableau-blue" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      id="sponsors"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-transparent' : 'bg-gray-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">PARTNERS</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            BTUG Conference Sponsors
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Backed by leading global cloud providers, data warehouses, and our amazing local academic partners.
          </p>
        </div>

        {/* 1. Title Sponsor block (Large singular glowing wrapper) */}
        {titleSponsor.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center gap-2 justify-center mb-6">
              <Sparkles className="w-4 h-4 text-accent-orange animate-spin" />
              <h4 className="text-xs font-mono tracking-widest uppercase font-extrabold text-accent-orange">
                TITLE SPONSOR
              </h4>
              <Sparkles className="w-4 h-4 text-accent-orange animate-spin" />
            </div>

            <div className="max-w-md mx-auto">
              <motion.a
                href={titleSponsor[0].website}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.03, y: -4 }}
                className={`rounded-3xl border-2 p-8 flex flex-col items-center justify-center relative overflow-hidden group transition-all cursor-pointer ${
                  darkMode
                    ? 'bg-gradient-to-br from-tableau-blue/10 to-white/5 border-tableau-blue/30 shadow-2xl shadow-tableau-blue/10'
                    : 'bg-white border-tableau-blue/30 shadow-xl shadow-tableau-blue/5'
                }`}
              >
                {/* Glowing border accents */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-tableau-blue via-accent-orange to-tableau-blue"></div>
                
                <div className="w-full h-20 flex items-center justify-center relative overflow-hidden mb-2">
                  <img
                    src={titleSponsor[0].logoUrl}
                    alt={titleSponsor[0].name}
                    className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <span className={`text-sm font-sans font-black tracking-wider bg-gradient-to-r from-tableau-blue to-accent-orange bg-clip-text text-transparent mt-2`}>
                  {titleSponsor[0].name}
                </span>

                <div className="mt-2 text-[10px] font-mono text-gray-400 flex items-center gap-1">
                  <span>Visit Partner Website</span>
                  <ExternalLink className="w-3 h-3 text-tableau-blue" />
                </div>
              </motion.a>
            </div>
          </div>
        )}

        {/* 2. Platinum Sponsors */}
        <SponsorGrid
          title="Platinum Sponsors"
          sponsorsList={platinumSponsors}
          cardClass="h-28"
          gridClass="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto"
        />

        {/* 3. Gold Sponsors */}
        <SponsorGrid
          title="Gold Sponsors"
          sponsorsList={goldSponsors}
          cardClass="h-24"
          gridClass="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto"
        />

        {/* 4. Silver Sponsors */}
        <SponsorGrid
          title="Silver Sponsors"
          sponsorsList={silverSponsors}
          cardClass="h-22"
          gridClass="grid grid-cols-2 sm:grid-cols-2 gap-6 max-w-xl mx-auto"
        />

        {/* 5. Bronze Sponsors */}
        <SponsorGrid
          title="Bronze Sponsors"
          sponsorsList={bronzeSponsors}
          cardClass="h-20"
          gridClass="grid grid-cols-1 gap-6 max-w-xs mx-auto"
        />

        {/* 6. Community & Academic & Media Partners */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12 pt-12 border-t border-gray-200 dark:border-white/10">
          <div>
            <SponsorGrid
              title="Community Partner"
              sponsorsList={communityPartners}
              cardClass="h-20"
              gridClass="grid grid-cols-1 gap-4"
            />
          </div>
          <div>
            <SponsorGrid
              title="Academic Partner"
              sponsorsList={academicPartners}
              cardClass="h-20"
              gridClass="grid grid-cols-1 gap-4"
            />
          </div>
          <div>
            <SponsorGrid
              title="Media Partner"
              sponsorsList={mediaPartners}
              cardClass="h-20"
              gridClass="grid grid-cols-1 gap-4"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
