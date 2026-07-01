/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Users, Calendar, Trophy, GitFork, UsersRound, Globe, ExternalLink } from 'lucide-react';

interface CommunitySectionProps {
  darkMode: boolean;
}

export default function CommunitySection({ darkMode }: CommunitySectionProps) {
  const programs = [
    {
      title: 'Monthly Local Meetups',
      desc: 'Free in-person gatherings in Ashok Nagar tech spaces featuring live dashboard critiques, visual challenges, and pizza networking.',
      icon: Calendar,
      color: 'text-tableau-blue',
      bg: 'bg-tableau-blue/10'
    },
    {
      title: 'Hackathons & Viz Competitions',
      desc: 'Our annual "Viz-to-Fight" challenges analyst cohorts to produce dynamic, high-fidelity dashboards inside a 24-hour window.',
      icon: Trophy,
      color: 'text-accent-orange',
      bg: 'bg-accent-orange/10'
    },
    {
      title: 'Collaborative Open Data Projects',
      desc: 'Contributing custom public workbooks and datasets analyzing local Bengaluru transit infrastructure and climate trends.',
      icon: GitFork,
      color: 'text-sky-400',
      bg: 'bg-sky-400/10'
    },
    {
      title: 'Mentor & Career Clinics',
      desc: 'Connect with senior Tableau Visionaries, optimize analytics portfolios on Tableau Public, and schedule direct resume checks.',
      icon: UsersRound,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10'
    }
  ];

  return (
    <section
      id="community"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy/20' : 'bg-gray-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 text-left">
            <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">OUR CHAPTER</h2>
            <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Bengaluru Tableau User Group
            </p>
            <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mt-4 rounded-full"></div>
            
            <p className={`text-sm sm:text-base leading-relaxed mt-6 mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Bengaluru Tableau User Group (BTUG) is India's most vibrant hub for business intelligence professionals, dashboard designers, and AI architects. As an official branch of the global Tableau DataFam, we host monthly collaborative sessions to exchange knowledge and drive careers forward.
            </p>

            {/* Meetup link CTA */}
            <a
              href="https://usergroups.tableau.com/bengaluru-tableau-user-group/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-tableau-blue text-white font-display font-bold text-xs tracking-wide shadow-md shadow-tableau-blue/20 hover:scale-103 hover:bg-tableau-blue/90 transition-all cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>Visit Our Bevy Community Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Group Photo Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-white/5 shadow-2xl aspect-[16/10]">
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800" // Crowd huddle
                alt="BTUG Local Chapter Crowd"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="bg-emerald-500 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded shadow">
                  LIVE LOCAL HUB
                </span>
                <p className="text-white text-xs font-bold mt-1.5 font-sans">
                  "Empowering the local DataFam to build better, cleaner dashboards."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Community Programs Details list */}
        <div>
          <div className="text-center mb-10">
            <h3 className={`text-lg font-sans font-bold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Community Initiatives & Programs
            </h3>
            <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              How BTUG fosters professional engineering excellence throughout the year in Bengaluru.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((prog, idx) => {
              const ProgIcon = prog.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`p-5 rounded-2xl border text-left flex flex-col justify-between ${
                    darkMode
                      ? 'bg-white/5 border-white/5 hover:border-tableau-blue/30 shadow-lg'
                      : 'bg-white border-gray-150 hover:border-tableau-blue/20 hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className={`w-10 h-10 rounded-lg ${prog.bg} ${prog.color} flex items-center justify-center mb-4`}>
                      <ProgIcon className="w-5 h-5" />
                    </div>
                    <h4 className={`text-sm font-sans font-bold mb-2 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                      {prog.title}
                    </h4>
                    <p className={`text-xs font-sans leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {prog.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
