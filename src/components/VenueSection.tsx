/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Compass, Building, Landmark, Car, Utensils, Info } from 'lucide-react';

interface VenueSectionProps {
  darkMode: boolean;
}

export default function VenueSection({ darkMode }: VenueSectionProps) {
  const [activeRoom, setActiveRoom] = useState<string>('Main Arena');

  const roomsLayout = [
    {
      name: 'Main Arena',
      details: 'Opening ceremony, keynotes, community panel debates, and iron viz finals.',
      capacity: '500+ seats',
      amenities: 'Dolby Atmos surround sound, triple 4K LED backdrops, hybrid recording cams'
    },
    {
      name: 'Hall A (Tableau Pro)',
      details: 'Desktop masterclasses, LOD deep-dives, Figma-to-Tableau design and leadership tracks.',
      capacity: '200+ seats',
      amenities: 'Power strips on every table, dual presentation screens'
    },
    {
      name: 'Hall B (Next-Gen AI)',
      details: 'Generative AI mechanics, Databricks integrations, Agentforce actions, and hands-on developer labs.',
      capacity: '150+ seats',
      amenities: 'Direct wired gigabit ethernet portals, live Python notebook sandbox anchors'
    },
    {
      name: 'Exhibition & Dining Hall',
      details: 'Sponsor booths, custom Tableau Public Viz gallery, South Indian filter coffee counters, and buffet lunch.',
      capacity: '600+ capacity',
      amenities: 'Exhibitor spaces, high-top networking tables, dynamic coffee bar'
    }
  ];

  const travelGrid = [
    {
      title: 'Metro Access',
      desc: 'Cubbon Park Metro Station (Purple Line) is only 1.2 km away. Express shuttle autos depart frequently.',
      icon: Landmark,
      color: 'text-indigo-400'
    },
    {
      title: 'Airport Travel',
      desc: '36 km from Kempegowda International Airport (BLR). Direct Vayu Vajra KIA-14 AC buses depart hourly.',
      icon: Compass,
      color: 'text-sky-400'
    },
    {
      title: 'Complimentary Parking',
      desc: 'Free premium valet parking is open for all conference ticket holders at the main portico.',
      icon: Car,
      color: 'text-emerald-400'
    },
    {
      title: 'Catering & Food',
      desc: 'Includes five-star buffet lunch, traditional filter coffee stations, and afternoon Kannada confectionery.',
      icon: Utensils,
      color: 'text-amber-400'
    }
  ];

  return (
    <section
      id="venue"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">CONFERENCE SITE</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            Venue: ITC Gardenia, Bengaluru
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Experience world-class hospitality in the heart of India's Silicon Valley. Address: 1, Residency Rd, Ashok Nagar, Bengaluru, Karnataka 560025.
          </p>
        </div>

        {/* 1. Interactive Floor Map Mockup & Description Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          
          {/* Interactive Layout Selection */}
          <div className="lg:col-span-5 text-left">
            <h3 className={`text-lg font-sans font-bold mb-4 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Interactive Conference Floor Plan
            </h3>
            <p className={`text-xs mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              BTUG Conference spreads across four core zones. Select any zone to review its schedule capacity and operational specs.
            </p>

            <div className="space-y-3">
              {roomsLayout.map((room) => {
                const isActive = activeRoom === room.name;
                return (
                  <button
                    key={room.name}
                    onClick={() => setActiveRoom(room.name)}
                    className={`w-full p-4 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-tableau-blue/15 border-tableau-blue text-tableau-blue font-bold shadow-sm'
                        : darkMode
                        ? 'border-white/5 text-gray-300 bg-white/5 hover:border-white/10 hover:bg-white/8'
                        : 'border-gray-150 text-gray-600 bg-gray-50 hover:border-gray-250 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold font-sans">{room.name}</span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        isActive ? 'bg-tableau-blue/20 text-tableau-blue' : 'bg-gray-200/50 text-gray-500 dark:bg-white/5'
                      }`}>
                        {room.capacity}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Floor Plan Display detail card */}
          <div className="lg:col-span-7">
            {roomsLayout.map((room) => {
              if (room.name !== activeRoom) return null;
              return (
                <motion.div
                  key={room.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-6 sm:p-8 rounded-3xl border ${
                    darkMode ? 'bg-white/5 border-white/5 shadow-2xl' : 'bg-gray-50 border-gray-150 shadow-lg'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-tableau-blue/10 text-tableau-blue flex items-center justify-center">
                      <Compass className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className={`text-base font-sans font-black ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                        {room.name} Setup
                      </h4>
                      <p className="text-[10px] text-tableau-blue font-semibold uppercase tracking-wider font-mono">
                        CONFERENCE ZONE CAP: {room.capacity}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-[9px] font-mono text-gray-400 uppercase tracking-widest mb-1">DESIGNATED TRACKS</p>
                      <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {room.details}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9px] font-mono text-gray-400 uppercase tracking-widest mb-1">HALL AMENITIES & SPECS</p>
                      <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {room.amenities}
                      </p>
                    </div>
                  </div>

                  {/* Vector visual Representation block */}
                  <div className="h-44 bg-tableau-navy border border-white/10 rounded-2xl relative overflow-hidden flex items-center justify-center p-4">
                    <div className="absolute inset-0 opacity-15 bg-[linear-gradient(45deg,rgba(91,164,207,0.15)_25%,transparent_25%),linear-gradient(-45deg,rgba(91,164,207,0.15)_25%,transparent_25%)] bg-[size:16px_16px]"></div>
                    
                    {/* Visual mockup vector graph */}
                    <div className="relative text-center max-w-sm">
                      <div className="inline-flex gap-1.5 justify-center mb-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-tableau-blue"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-accent-orange"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                      </div>
                      <p className="text-[10px] font-mono text-gray-400 leading-normal">
                        SYSTEM PREVIEW: ACTIVE FLOOR-PLAN SIGNAL COMMUNICATING AT 0.0.0.0:3000
                      </p>
                      <p className="text-xs font-sans font-bold text-white mt-1">
                        ITC Gardenia — Floor Level 1
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* 2. Real Google Map Container Iframe */}
        <div className="mb-16">
          <div className="text-center mb-6">
            <h3 className={`text-base font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Interactive Google Map Coordinates
            </h3>
            <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Navigate and pin routing paths directly to the Ashok Nagar tech corridor.
            </p>
          </div>

          <div className="rounded-3xl border overflow-hidden h-96 shadow-xl relative dark:border-white/10">
            <iframe
              title="BTUG Conference 2026 Venue - ITC Gardenia"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.024251952562!2d77.59344437589886!3d12.970258114828114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167909ae336d%3A0xc0fb196e8dbcb2f3!2sITC%20Gardenia%2C%20a%20Luxury%20Collection%20Hotel%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* 3. Travel and Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {travelGrid.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className={`p-5 rounded-2xl border text-left ${
                  darkMode ? 'bg-white/5 border-white/5 shadow-lg' : 'bg-gray-50 border-gray-150'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg bg-tableau-blue/10 ${item.color} flex items-center justify-center mb-4`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <h4 className={`text-sm font-sans font-bold mb-2 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                  {item.title}
                </h4>
                <p className={`text-xs font-sans leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
