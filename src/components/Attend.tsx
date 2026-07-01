/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Check, Ticket, Building, MapPin, Bus, Car, GraduationCap, 
  Download, Printer, AlertCircle, Info, Sparkles, Navigation 
} from 'lucide-react';
import { Registration } from '../types';

interface AttendProps {
  darkMode: boolean;
  onAddRegistration: (reg: Registration) => void;
}

export default function Attend({ darkMode, onAddRegistration }: AttendProps) {
  // Form / Flow state
  const [ticketChoice, setTicketChoice] = useState<'Standard Pass' | 'VIP Experience' | 'Student Pass'>('Standard Pass');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [registeredPass, setRegisteredPass] = useState<Registration | null>(null);

  // Travel guide active tab
  const [activeTravelTab, setActiveTravelTab] = useState<'metro' | 'airport' | 'parking' | 'hotels' | 'accessibility'>('metro');

  const ticketOptions = [
    {
      type: 'Standard Pass' as const,
      price: '₹1,499',
      sub: 'Most popular for analytics engineers',
      perks: [
        'Access to all 16 technical sessions',
        'Hands-on lab admission (Bring Laptop)',
        'Professional visual networking slots',
        'Grand lunch & morning/evening buffet',
        'Digital BTUG participation badge'
      ],
      color: 'border-tableau-blue',
      badgeColor: 'bg-tableau-blue/10 text-tableau-blue',
      actionColor: 'bg-tableau-blue hover:bg-tableau-blue/80'
    },
    {
      type: 'VIP Experience' as const,
      price: '₹3,999',
      sub: 'Best for analytics directors & leaders',
      perks: [
        'All Standard Pass features included',
        'Reserved front-row keynote seating',
        'Access to Private Speaker VIP Lounge',
        'Admission to pre-event Speaker Dinner',
        'Premium BTUG leather notebook & hoodie',
        'Post-event HD video recordings pack'
      ],
      color: 'border-accent-orange',
      badgeColor: 'bg-accent-orange/10 text-accent-orange',
      actionColor: 'bg-accent-orange hover:bg-accent-orange/80'
    },
    {
      type: 'Student Pass' as const,
      price: '₹499',
      sub: 'Subsidized for verified active college students',
      perks: [
        'Access to all technical sessions',
        'Hands-on lab workshops admission',
        'Mid-day coffee and lunch buffet',
        'Printed BTUG physical certificate',
        'Direct career clinic resume checks'
      ],
      color: 'border-emerald-500',
      badgeColor: 'bg-emerald-500/10 text-emerald-400',
      actionColor: 'bg-emerald-500 hover:bg-emerald-600'
    }
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    // Generate random mock ticket serial number
    const serial = `BTUG-27-${Math.floor(100000 + Math.random() * 900000)}`;

    const newReg: Registration = {
      id: `reg-${Date.now()}`,
      name,
      email,
      company: company || 'Independent / Student',
      jobTitle: jobTitle || 'Data Analyst',
      ticketType: ticketChoice,
      ticketCode: serial,
      registrationDate: new Date().toLocaleDateString(),
    };

    onAddRegistration(newReg);
    setRegisteredPass(newReg);

    // Reset Form fields
    setName('');
    setEmail('');
    setCompany('');
    setJobTitle('');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="attend"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-transparent' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">TICKETS</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            Secure Your Conference Pass
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Secure your seat at India's primary analytics conference. Select a pass tier and complete registration to generate your digital admission card.
          </p>
        </div>

        {/* 1. Ticket Tiers Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-stretch">
          {ticketOptions.map((opt) => (
            <motion.div
              key={opt.type}
              whileHover={{ y: -4 }}
              className={`p-6 rounded-3xl border flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                ticketChoice === opt.type
                  ? opt.type === 'VIP Experience'
                    ? 'border-accent-orange bg-accent-orange/10 ring-2 ring-accent-orange/30 glow-blue shadow-lg'
                    : 'border-tableau-blue bg-tableau-blue/10 ring-2 ring-tableau-blue/30 glow-blue shadow-lg'
                  : darkMode
                  ? 'glass border-white/10 hover:border-white/20'
                  : 'bg-gray-50 border-gray-150 hover:border-gray-250 shadow-sm'
              }`}
            >
              {/* Highlight ribbon for VIP */}
              {opt.type === 'VIP Experience' && (
                <div className="absolute top-0 right-0 bg-accent-orange text-white font-mono text-[9px] font-bold px-3 py-1 rounded-bl-xl shadow">
                  RECOMMENDED FOR LEADER
                </div>
              )}

              <div>
                {/* Header */}
                <div className="mb-4">
                  <span className={`text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full ${opt.badgeColor}`}>
                    {opt.type.toUpperCase()}
                  </span>
                  <h3 className={`text-2xl font-display font-extrabold mt-3 tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                    {opt.price}
                  </h3>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {opt.sub}
                  </p>
                </div>

                {/* Perks list */}
                <ul className="space-y-3 mb-8 pt-4 border-t border-gray-150 dark:border-white/5">
                  {opt.perks.map((perk, i) => (
                    <li key={i} className="flex gap-2.5 items-start text-xs font-sans leading-normal">
                      <Check className="w-4 h-4 text-tableau-blue flex-shrink-0 mt-0.5" />
                      <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Selection trigger */}
              <button
                onClick={() => setTicketChoice(opt.type)}
                className={`w-full py-2.5 rounded-xl font-display font-bold text-xs tracking-wide transition-all ${
                  ticketChoice === opt.type
                    ? 'bg-gradient-to-r from-tableau-blue to-accent-orange text-white'
                    : darkMode
                    ? 'border border-white/10 text-gray-300 hover:bg-white/5'
                    : 'border border-gray-250 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {ticketChoice === opt.type ? '✓ Selected Pass Tier' : 'Choose This Pass'}
              </button>
            </motion.div>
          ))}
        </div>

        {/* 2. Interactive Registration Wizard & Generated Ticket */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Registration Form / Pass display */}
          <div className="lg:col-span-8">
            {registeredPass ? (
              // Generated Admission Ticket Pass (Highly polished design layout)
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-1 max-w-xl mx-auto rounded-3xl bg-gradient-to-br from-tableau-blue to-accent-orange shadow-2xl relative overflow-hidden print:p-0"
              >
                
                {/* Physical Ticket Body container */}
                <div className={`p-6 sm:p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden ${
                  darkMode ? 'bg-tableau-navy' : 'bg-white'
                }`}>
                  
                  {/* Decorative background grids */}
                  <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#5BA4CF_1.5px,transparent_1.5px)] bg-[size:16px_16px]"></div>

                  {/* Top line brand */}
                  <div className="flex justify-between items-start pb-4 border-b border-dashed border-gray-200 dark:border-white/10 mb-6">
                    <div>
                      <span className="bg-gradient-to-r from-tableau-blue to-accent-orange text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md">
                        OFFICIAL ADMISSION PASS
                      </span>
                      <h4 className={`text-base font-display font-black mt-2 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                        BTUG Conference 2026
                      </h4>
                      <p className="text-[9px] font-mono text-gray-400 uppercase tracking-wider mt-0.5">
                        Bengaluru Tableau User Group
                      </p>
                    </div>
                    
                    {/* Circle badge */}
                    <div className="text-right flex flex-col items-end">
                      <span className={`text-xs font-mono font-extrabold px-3 py-1 rounded-lg ${
                        registeredPass.ticketType === 'VIP Experience'
                          ? 'bg-accent-orange/15 text-accent-orange'
                          : registeredPass.ticketType === 'Student Pass'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-tableau-blue/15 text-tableau-blue'
                      }`}>
                        {registeredPass.ticketType.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Core Ticket Content Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 relative z-10">
                    <div>
                      <p className="text-[8px] font-mono text-gray-400 tracking-wider uppercase mb-1">DELEGATE NAME</p>
                      <h5 className={`text-sm sm:text-base font-sans font-extrabold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                        {registeredPass.name}
                      </h5>
                      <p className="text-[10px] text-tableau-blue font-semibold mt-0.5">
                        {registeredPass.jobTitle}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {registeredPass.company}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-[8px] font-mono text-gray-400 tracking-wider uppercase mb-1">DATE & VENUE</p>
                      <h5 className={`text-xs font-sans font-bold ${darkMode ? 'text-gray-100' : 'text-tableau-navy'}`}>
                        Friday, Aug 28, 2026
                      </h5>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        ITC Gardenia, Bengaluru
                      </p>
                      <p className="text-[10px] text-tableau-blue font-mono font-bold mt-1">
                        Hall A & Main Arena
                      </p>
                    </div>
                  </div>

                  {/* Bottom Ticket Barcode / QR Code row */}
                  <div className="pt-6 border-t border-dashed border-gray-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                    {/* Barcode representation */}
                    <div className="flex flex-col items-center sm:items-start gap-1">
                      {/* Barcode lines */}
                      <div className="flex gap-0.5 h-10 w-44 bg-gray-200 dark:bg-black/15 p-1 rounded">
                        {[1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 4, 1, 2, 1].map((w, idx) => (
                          <div
                            key={idx}
                            className={`h-full ${darkMode ? 'bg-white' : 'bg-tableau-navy'}`}
                            style={{ width: `${w * 1.5}px` }}
                          ></div>
                        ))}
                      </div>
                      <span className="text-[9px] font-mono text-gray-400">{registeredPass.ticketCode}</span>
                    </div>

                    {/* Circular QR Code graphic */}
                    <div className="w-16 h-16 rounded-xl bg-white p-1.5 flex items-center justify-center border border-gray-150">
                      {/* Abstract QR grid */}
                      <div className="grid grid-cols-5 gap-0.5 w-full h-full">
                        {Array.from({ length: 25 }).map((_, i) => (
                          <div
                            key={i}
                            className={`rounded-sm ${(i % 3 === 0 || i % 7 === 1 || i < 5 || i > 20 || i % 5 === 0) ? 'bg-tableau-navy' : 'bg-transparent'}`}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Print & Return Actions overlay */}
                <div className="flex gap-2 mt-4 print:hidden">
                  <button
                    onClick={handlePrint}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-tableau-navy hover:bg-tableau-navy/80 text-white text-xs font-mono font-bold border border-white/10 shadow"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Ticket Pass</span>
                  </button>
                  <button
                    onClick={() => setRegisteredPass(null)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-mono font-bold border border-white/20"
                  >
                    <span>Register Another Guest</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              // Live Interactive Registration Form
              <div className={`p-6 sm:p-8 rounded-3xl border relative ${
                darkMode ? 'glass border-white/10 shadow-lg glow-blue' : 'bg-white border-gray-150 shadow-md'
              }`}>
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-150 dark:border-white/5">
                  <Ticket className="w-5 h-5 text-tableau-blue" />
                  <div>
                    <h3 className={`text-base font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                      Guest Registration Wizard
                    </h3>
                    <p className={`text-[11px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      You have selected: <strong className="text-tableau-blue">{ticketChoice}</strong>. Fill details to proceed.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        FULL NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Anand Kumar"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. anand@outlook.com"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        COMPANY / COLLEGE
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Infosys / RVCE"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        JOB TITLE / SPECIALIZATION
                      </label>
                      <input
                        type="text"
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="e.g. Analytics Engineer"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                  </div>

                  <div className={`p-4 rounded-xl border flex gap-3 items-center ${
                    darkMode ? 'bg-white/3 border-white/5' : 'bg-amber-50 border-amber-100'
                  }`}>
                    <Info className="w-5 h-5 text-accent-orange flex-shrink-0" />
                    <p className={`text-[10px] sm:text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-amber-800'}`}>
                      <strong>Simulation Note:</strong> This is a secure developer sandbox environment. Submitting this form simulates direct Stripe integration and immediately produces your active entry pass for the live dashboards!
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-tableau-blue to-[#407fbc] hover:from-tableau-blue hover:to-accent-orange text-white font-display font-bold text-sm tracking-wide cursor-pointer shadow-lg shadow-tableau-blue/20"
                  >
                    <span>Secure My {ticketChoice} Entry Pass</span>
                    <Ticket className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Travel Logistics Guidelines Sidebar */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <h3 className={`text-lg font-sans font-bold mb-4 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Travel & Logistics Guide
            </h3>

            {/* Logistics tab controls */}
            <div className="flex gap-1.5 flex-wrap">
              {[
                { id: 'metro', name: 'Metro' },
                { id: 'airport', name: 'Airport' },
                { id: 'parking', name: 'Parking' },
                { id: 'hotels', name: 'Hotels' },
                { id: 'accessibility', name: 'Access' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTravelTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg border text-[10px] font-mono transition-all ${
                    activeTravelTab === tab.id
                      ? 'bg-tableau-blue/15 border-tableau-blue text-tableau-blue font-bold'
                      : darkMode
                      ? 'border-white/5 text-gray-400 hover:text-white bg-white/5'
                      : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Dynamic Logistics Details panels */}
            <div className={`p-5 rounded-2xl border text-xs leading-relaxed ${
              darkMode ? 'glass border-white/10 glow-blue shadow-lg' : 'bg-gray-50 border-gray-150'
            }`}>
              {activeTravelTab === 'metro' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Namma Metro Instructions</span>
                  </h4>
                  <p className="mb-2">
                    Taking the Metro is the most efficient travel method in Bengaluru.
                  </p>
                  <p className="font-semibold text-gray-400 dark:text-gray-300">
                    Closest Station:
                  </p>
                  <p className="mb-2">
                    <strong>Cubbon Park Metro Station</strong> (Purple Line), approximately 1.2 km from ITC Gardenia. Auto-rickshaws are readily available outside the station.
                  </p>
                </div>
              )}

              {activeTravelTab === 'airport' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <Bus className="w-3.5 h-3.5" />
                    <span>KIA Terminal Guide</span>
                  </h4>
                  <p className="mb-2">
                    Kempegowda International Airport (BLR) is approximately 36 km from the venue.
                  </p>
                  <p className="font-semibold text-gray-400 dark:text-gray-300">
                    Bus Transport:
                  </p>
                  <p className="mb-2">
                    Board Vayu Vajra KIA-14 buses, dropping off directly at Richmond Circle (300 meters from ITC Gardenia).
                  </p>
                  <p className="font-semibold text-gray-400 dark:text-gray-300">
                    Taxis:
                  </p>
                  <p>
                    App-based cabs (Uber, Ola, BluSmart) run 24/7. Average transit time is 60-90 minutes depending on hour.
                  </p>
                </div>
              )}

              {activeTravelTab === 'parking' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <Car className="w-3.5 h-3.5" />
                    <span>Parking & Valet</span>
                  </h4>
                  <p className="mb-2">
                    Complimentary Valet Parking is provided for all registered BTUG Conference pass holders at the main entrance of ITC Gardenia.
                  </p>
                  <p>
                    Please display your printed BTUG Digital Pass to the security guards at the outer gate to gain express vehicle access.
                  </p>
                </div>
              )}

              {activeTravelTab === 'hotels' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <Building className="w-3.5 h-3.5" />
                    <span>Nearby Lodging & Hotels</span>
                  </h4>
                  <p className="mb-2">
                    We suggest reserving rooms early. Recommended nearby options:
                  </p>
                  <ul className="space-y-1.5 list-disc pl-4 mb-2 font-sans text-[11px]">
                    <li><strong>ITC Gardenia</strong> (Venue, 5-star premium luxury)</li>
                    <li><strong>Ibis Bengaluru City Centre</strong> (Richmond Circle, budget business)</li>
                    <li><strong>JW Marriott Bengaluru</strong> (Vittal Mallya Rd, 5-star premium)</li>
                  </ul>
                </div>
              )}

              {activeTravelTab === 'accessibility' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Inclusivity & Accessibility</span>
                  </h4>
                  <p className="mb-2">
                    ITC Gardenia is fully wheelchair accessible. All speaker presentation halls feature zero-step entries, tactile path tiles, and dedicated front seating sections.
                  </p>
                  <p>
                    Contact any crew member wearing a "Squad" badge for on-site assistance.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
