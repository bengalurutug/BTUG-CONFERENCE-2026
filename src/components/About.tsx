/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Users, GraduationCap, Flame, Globe, Sparkles, Handshake } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

export default function About({ darkMode }: AboutProps) {
  const values = [
    {
      id: 'val-community',
      title: 'Community First',
      description: 'We are built by the DataFam, for the DataFam. Peer learning and connection are our guiding stars.',
      icon: Users,
      color: 'text-tableau-blue',
      bg: 'bg-tableau-blue/10'
    },
    {
      id: 'val-learning',
      title: 'Continuous Learning',
      description: 'Enabling analysts to upgrade skills from calculations to next-generation agentic AI pipelines.',
      icon: GraduationCap,
      color: 'text-accent-orange',
      bg: 'bg-accent-orange/10'
    },
    {
      id: 'val-innovation',
      title: 'Pioneering Innovation',
      description: 'Pushing the boundaries of business intelligence with Tableau Pulse, Gen AI, and modern warehouse direct querying.',
      icon: Flame,
      color: 'text-yellow-400',
      bg: 'bg-yellow-400/10'
    },
    {
      id: 'val-diversity',
      title: 'Diversity & Equity',
      description: 'Ensuring balanced representations of ideas, speakers, and student delegates across analytics.',
      icon: Globe,
      color: 'text-sky-400',
      bg: 'bg-sky-400/10'
    },
    {
      id: 'val-inclusion',
      title: 'Inclusion for All',
      description: 'An open playground for students, beginners, advanced developers, and executives alike.',
      icon: Sparkles,
      color: 'text-indigo-400',
      bg: 'bg-indigo-400/10'
    },
    {
      id: 'val-collaboration',
      title: 'Collaboration',
      description: 'Bridging partnerships between leading tech players like Salesforce, Snowflake, Databricks, and our community.',
      icon: Handshake,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10'
    }
  ];

  return (
    <section
      id="about"
      className={`py-20 relative overflow-hidden transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy/20' : 'bg-gray-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">Our Core Story</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            Who We Are & What We Believe
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`p-6 sm:p-8 rounded-2xl border relative overflow-hidden flex flex-col justify-between ${
              darkMode ? 'glass border-white/10 glow-blue shadow-2xl' : 'bg-white border-gray-150 shadow-md'
            }`}
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Target className="w-48 h-48 text-tableau-blue" />
            </div>
            
            <div>
              <div className="w-12 h-12 rounded-xl bg-tableau-blue/10 flex items-center justify-center text-tableau-blue mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className={`text-xl sm:text-2xl font-display font-bold mb-4 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                Our Mission
              </h3>
              <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                BTUG Conference is a community-driven analytics conference dedicated to empowering professionals through knowledge sharing, networking, innovation, and collaboration in Tableau, Analytics, AI, and Data Engineering. We aim to inspire a generation of builders.
              </p>
            </div>
            
            <div className="mt-8 pt-4 border-t border-gray-100 dark:border-white/5">
              <span className="text-[10px] font-mono tracking-wider uppercase text-tableau-blue font-bold">EMPOWERING PROFESSIONAL CAREERS</span>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`p-6 sm:p-8 rounded-2xl border relative overflow-hidden flex flex-col justify-between ${
              darkMode ? 'glass border-white/10 glow-blue shadow-2xl' : 'bg-white border-gray-150 shadow-md'
            }`}
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Eye className="w-48 h-48 text-accent-orange" />
            </div>

            <div>
              <div className="w-12 h-12 rounded-xl bg-accent-orange/10 flex items-center justify-center text-accent-orange mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className={`text-xl sm:text-2xl font-display font-bold mb-4 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                Our Vision
              </h3>
              <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                To become India's largest community conference for Tableau and modern analytics, setting the standard for technical excellence, inclusion, and AI collaboration. We strive to connect every data-passionate individual in the country to forge a robust, world-class network.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-100 dark:border-white/5">
              <span className="text-[10px] font-mono tracking-wider uppercase text-accent-orange font-bold">LEADING BENGALURU DATA ECOSYSTEM</span>
            </div>
          </motion.div>

        </div>

        {/* Values Block */}
        <div>
          <div className="text-center mb-10">
            <h3 className={`text-lg font-sans font-bold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Values That Drive Us
            </h3>
            <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Six core principles anchoring Bengaluru Tableau User Group’s annual event
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val, idx) => {
              const ValIcon = val.icon;
              return (
                <motion.div
                  key={val.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className={`p-5 rounded-xl border transition-all ${
                    darkMode
                      ? 'glass border-white/10 hover:border-tableau-blue/30 hover:shadow-md glow-blue'
                      : 'bg-white border-gray-150 hover:border-tableau-blue/20 hover:shadow-md'
                  }`}
                >
                  <div className="flex gap-4 items-start">
                    <div className={`w-10 h-10 rounded-lg ${val.bg} ${val.color} flex items-center justify-center flex-shrink-0`}>
                      <ValIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`text-sm font-sans font-bold ${darkMode ? 'text-gray-100' : 'text-tableau-navy'}`}>
                        {val.title}
                      </h4>
                      <p className={`text-xs font-sans mt-1.5 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {val.description}
                      </p>
                    </div>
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
