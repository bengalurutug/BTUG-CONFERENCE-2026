/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Users, UserCheck, Mic, Briefcase, Award, Heart } from 'lucide-react';

interface StatsProps {
  darkMode: boolean;
}

export default function Stats({ darkMode }: StatsProps) {
  const stats = [
    {
      id: 'stat-members',
      count: '6,000+',
      label: 'Community Members',
      description: 'Active Bengaluru DataFam',
      icon: Users,
      color: 'text-tableau-blue',
      borderColor: 'border-l-tableau-blue',
      bg: 'bg-tableau-blue/10',
    },
    {
      id: 'stat-attendees',
      count: '500+',
      label: 'Conference Attendees',
      description: 'In-Person Capacity Limit',
      icon: UserCheck,
      color: 'text-accent-orange',
      borderColor: 'border-l-accent-orange',
      bg: 'bg-accent-orange/10',
    },
    {
      id: 'stat-speakers',
      count: '100+',
      label: 'Speakers',
      description: 'Visionaries & AI Leaders',
      icon: Mic,
      color: 'text-sky-400',
      borderColor: 'border-l-sky-400',
      bg: 'bg-sky-400/10',
    },
    {
      id: 'stat-partners',
      count: '40+',
      label: 'Partner Companies',
      description: 'Tech Innovators Collaborating',
      icon: Briefcase,
      color: 'text-indigo-400',
      borderColor: 'border-l-indigo-400',
      bg: 'bg-indigo-400/10',
    },
    {
      id: 'stat-sponsors',
      count: '20+',
      label: 'Sponsors',
      description: 'Supporting Global Ecosystem',
      icon: Award,
      color: 'text-amber-400',
      borderColor: 'border-l-amber-400',
      bg: 'bg-amber-400/10',
    },
    {
      id: 'stat-volunteers',
      count: '30+',
      label: 'Volunteers',
      description: 'Dedicated Community Core',
      icon: Heart,
      color: 'text-emerald-400',
      borderColor: 'border-l-emerald-400',
      bg: 'bg-emerald-400/10',
    },
  ];

  return (
    <section
      className={`py-12 relative overflow-hidden border-y transition-colors duration-300 ${
        darkMode 
          ? 'bg-[#0B1F33]/20 border-white/5' 
          : 'bg-white border-gray-100 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`p-5 rounded-2xl border-y border-r border-l-4 ${stat.borderColor} flex flex-col items-center text-center transition-all ${
                  darkMode 
                    ? 'glass border-white/10 hover:border-y-white/20 hover:border-r-white/20 glow-blue shadow-lg shadow-black/10' 
                    : 'glass-light border-slate-200/50 hover:bg-white hover:shadow-md'
                }`}
              >
                {/* Icon Circle */}
                <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                
                {/* Counter */}
                <span className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight bg-gradient-to-r from-tableau-blue to-accent-orange bg-clip-text text-transparent">
                  {stat.count}
                </span>

                {/* Label */}
                <h4 className={`text-xs font-sans font-bold mt-2 ${darkMode ? 'text-gray-100' : 'text-tableau-navy'}`}>
                  {stat.label}
                </h4>

                {/* Subtext */}
                <p className={`text-[10px] font-sans mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
