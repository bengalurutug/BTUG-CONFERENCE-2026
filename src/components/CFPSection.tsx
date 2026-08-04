/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mic, Calendar, FileText, Settings, Award, Layers, 
  Plus, Minus, Send, CheckCircle2, ChevronDown, Sparkles 
} from 'lucide-react';
import { SpeakerCFP } from '../types';

interface CFPSectionProps {
  darkMode: boolean;
  onAddCFP: (cfp: SpeakerCFP) => void;
  faqs: Array<{ question: string; answer: string; category: string }>;
}

export default function CFPSection({ darkMode, onAddCFP, faqs }: CFPSectionProps) {
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [bio, setBio] = useState('');
  const [sessionTitle, setSessionTitle] = useState('');
  const [sessionDescription, setSessionDescription] = useState('');
  const [track, setTrack] = useState('Tableau Desktop');
  const [level, setLevel] = useState('Intermediate');
  const [submitted, setSubmitted] = useState(false);
  const [linkedin, setLinkedin] = useState('');
  const [twitter, setTwitter] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');

  // Accordion active FAQ index
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !sessionTitle || !sessionDescription) return;

    const newCFP: SpeakerCFP = {
      id: `cfp-sub-${Date.now()}`,
      name,
      email,
      company,
      jobTitle,
      bio,
      sessionTitle,
      sessionDescription,
      track,
      level,
      status: 'Pending',
      dateSubmitted: new Date().toLocaleDateString(),
      ...(photoUrl ? { photoUrl } : {}),
      ...(linkedin ? { linkedin } : {}),
      ...(twitter ? { twitter } : {}),
    };

    onAddCFP(newCFP);
    setSubmitted(true);

    // Reset Form
    setName('');
    setEmail('');
    setCompany('');
    setJobTitle('');
    setBio('');
    setSessionTitle('');
    setSessionDescription('');
    setLinkedin('');
    setTwitter('');
    setPhotoUrl('');
  };

  const timelineDates = [
    { date: 'July 1, 2026', title: 'Submissions Open', desc: 'Abstract submission portal goes live globally.', active: true },
    { date: 'Aug 1, 2026', title: 'Submissions Close', desc: 'No further applications accepted.', active: false },
    { date: 'Aug 10, 2026', title: 'Speakers Notified', desc: 'Invitations issued to selected presenters.', active: false },
    { date: 'Aug 28, 2026', title: 'BTUG Event Day', desc: 'Present live at ITC Gardenia, Bengaluru.', active: false },
  ];

  const selectionCriteria = [
    { name: 'Community Value', desc: 'Does the topic empower local analysts, solve shared pain points, or inspire visual design?' },
    { name: 'Technical Depth', desc: 'We prefer actual code walkthroughs, calculated field blueprints, or active system demos.' },
    { name: 'Actionable Insights', desc: 'Will delegates walk away with concepts they can implement at work on Monday morning?' },
    { name: 'Inclusivity & Variety', desc: 'Topics addressing diverse industries, enterprise hurdles, or student research.' }
  ];

  return (
    <section
      id="cfp"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy/20' : 'bg-gray-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">CALL FOR SPEAKERS</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            Share Your Data Story
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Ready to speak in front of hundreds of Indian Tableau and AI experts? Check the timeline and submit your proposal.
          </p>
        </div>

        {/* Timeline & Criteria Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Timeline and Criteria */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h3 className={`text-lg font-sans font-bold mb-6 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                CFP Timeline & Deadlines
              </h3>
              
              <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200 dark:before:bg-white/10">
                {timelineDates.map((item, i) => (
                  <div key={i} className="flex gap-4 items-start relative pl-8">
                    <div className={`absolute left-1.5 top-1.5 w-3 h-3 rounded-full border-2 ${
                      item.active 
                        ? 'bg-accent-orange border-accent-orange' 
                        : 'bg-white border-gray-300 dark:bg-tableau-navy dark:border-white/10'
                    }`}></div>
                    
                    <div>
                      <span className="text-[10px] font-mono text-tableau-blue font-bold tracking-wide">
                        {item.date}
                      </span>
                      <h4 className={`text-sm font-sans font-bold ${darkMode ? 'text-gray-100' : 'text-tableau-navy'}`}>
                        {item.title}
                      </h4>
                      <p className={`text-xs font-sans mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className={`text-lg font-sans font-bold mb-4 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                Selection Criteria
              </h3>
              <p className={`text-xs leading-relaxed mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Our review board grades submissions objectively on four core anchors:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectionCriteria.map((crit, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border ${
                      darkMode ? 'bg-white/5 border-white/5' : 'bg-white border-gray-150 shadow-sm'
                    }`}
                  >
                    <h4 className={`text-xs font-bold font-sans ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                      {idx + 1}. {crit.name}
                    </h4>
                    <p className={`text-[11px] font-sans mt-1.5 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {crit.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Speaker Benefits & Categories */}
          <div className="lg:col-span-6 space-y-8">
            <div className={`p-6 rounded-2xl border ${
              darkMode ? 'bg-white/5 border-white/5 shadow-2xl' : 'bg-white border-gray-150 shadow-md'
            }`}>
              <div className="flex gap-3 items-center mb-4">
                <Award className="w-5 h-5 text-accent-orange" />
                <h3 className={`text-base font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                  Speaker Perks & Benefits
                </h3>
              </div>

              <ul className="space-y-3">
                {[
                  { title: 'Full Access Pass', d: 'Complimentary All-Access ticket to sessions and networking dinner.' },
                  { title: 'Exclusive Speaker Swags', d: 'Premium limited speaker-edition jacket and leather portfolio.' },
                  { title: 'VIP Speaker Dinner', d: 'Private pre-conference dining with global Visionaries and Salesforce executives.' },
                  { title: 'Professional Video Assets', d: 'High-definition recordings and slide design assets for your brand.' }
                ].map((perk, i) => (
                  <li key={i} className="flex gap-3 items-start text-xs leading-normal">
                    <CheckCircle2 className="w-4 h-4 text-accent-orange flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className={darkMode ? 'text-white' : 'text-tableau-navy'}>{perk.title}</strong>: <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{perk.d}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={`text-lg font-sans font-bold mb-4 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                Session Categories
              </h3>
              
              <div className="grid grid-cols-2 gap-3 text-xs font-sans">
                {[
                  { name: 'Lightning Talk (15m)', desc: 'Quick tips or community stories.' },
                  { name: 'Standard Technical (40m)', desc: 'Calculations, data engineering, direct query.' },
                  { name: 'Hands-on Lab (60m)', desc: 'Step-by-step workbook creation.' },
                  { name: 'Panel Discussion', desc: 'Industry leadership and analytics careers.' }
                ].map((cat, i) => (
                  <div key={i} className={`p-3 rounded-xl border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-white border-gray-150'}`}>
                    <h4 className={`font-bold ${darkMode ? 'text-gray-200' : 'text-tableau-navy'}`}>{cat.name}</h4>
                    <p className={`text-[10px] mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{cat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Live Submission Form Block */}
        <div className={`p-8 rounded-3xl border relative overflow-hidden mb-20 ${
          darkMode
            ? 'bg-gradient-to-br from-[#0B1F33] to-[#0A1D30] border-white/10 shadow-2xl'
            : 'bg-white border-gray-150 shadow-xl'
        }`}>
          {/* Accent Line */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-tableau-blue via-accent-orange to-tableau-blue"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side text */}
            <div className="lg:col-span-5 text-left">
              <div className="w-12 h-12 rounded-xl bg-accent-orange/15 text-accent-orange flex items-center justify-center mb-6">
                <Mic className="w-6 h-6 animate-pulse" />
              </div>
              
              <h3 className={`text-xl sm:text-2xl font-display font-bold mb-4 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                Apply to Speak at BTUG 2026
              </h3>
              
              <p className={`text-xs leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Share your expertise, elevate your professional status, and network with hundreds of other BI specialists in India's leading data community.
              </p>

              <div className="flex gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                <span className="text-[10px] font-mono tracking-wider text-emerald-400 font-bold uppercase">
                  SUBMISSIONS CLOSING ON AUG 1, 2026
                </span>
              </div>
            </div>

            {/* Form Right side */}
            <div className="lg:col-span-7">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className={`text-lg font-sans font-extrabold mb-2 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                    Abstract Submitted Successfully!
                  </h4>
                  <p className={`text-xs mb-4 max-w-md mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Thank you for applying. Your proposal has been sent directly to the BTUG Committee and registered. We will review it and notify you via email by September 1.
                  </p>
                  
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-xl border border-accent-orange text-accent-orange text-xs font-bold font-mono bg-accent-orange/5 hover:bg-accent-orange/10"
                  >
                    Submit Another Topic
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Personal info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        SPEAKER NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        SPEAKER EMAIL *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. priya@salesforce.com"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        COMPANY / ORGANIZATON *
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Salesforce India"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        JOB TITLE / DESIGNATION *
                      </label>
                      <input
                        type="text"
                        required
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="e.g. Solutions Architect"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Speaker Bio */}
                  <div>
                    <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      SPEAKER BIOGRAPHY *
                    </label>
                    <textarea
                      required
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Briefly describe your analytics background and highlights..."
                      rows={2}
                      className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                        darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                      }`}
                    />
                  </div>

                  {/* Social and Profile Photo (Optional) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        LINKEDIN URL (OPTIONAL)
                      </label>
                      <input
                        type="url"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        placeholder="https://linkedin.com/in/username"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        TWITTER URL (OPTIONAL)
                      </label>
                      <input
                        type="url"
                        value={twitter}
                        onChange={(e) => setTwitter(e.target.value)}
                        placeholder="https://x.com/username"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        PROFILE PHOTO URL (OPTIONAL)
                      </label>
                      <input
                        type="url"
                        value={photoUrl}
                        onChange={(e) => setPhotoUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Presentation Details */}
                  <div className="p-4 rounded-xl border border-gray-250 dark:border-white/5 space-y-4">
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                        PROPOSED SESSION TITLE *
                      </label>
                      <input
                        type="text"
                        required
                        value={sessionTitle}
                        onChange={(e) => setSessionTitle(e.target.value)}
                        placeholder="e.g. Mastering Level of Detail (LOD) calculations with Real-world metrics"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-black/15 border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>

                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                        SESSION ABSTRACT / DESCRIPTION *
                      </label>
                      <textarea
                        required
                        value={sessionDescription}
                        onChange={(e) => setSessionDescription(e.target.value)}
                        placeholder="Detail the outline of your talk, key learnings, and target demographic..."
                        rows={3}
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-black/15 border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                          TRACK SELECTION
                        </label>
                        <select
                          value={track}
                          onChange={(e) => setTrack(e.target.value)}
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        >
                          <option value="Tableau Desktop">Tableau Desktop</option>
                          <option value="Tableau Next">Tableau Next (Pulse/Einstein)</option>
                          <option value="AI & Generative AI">AI & Generative AI</option>
                          <option value="Data Engineering">Data Engineering</option>
                          <option value="Visualization Design">Visualization Design</option>
                          <option value="Analytics Leadership">Analytics Leadership</option>
                        </select>
                      </div>

                      <div>
                        <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                          SKILL LEVEL
                        </label>
                        <select
                          value={level}
                          onChange={(e) => setLevel(e.target.value)}
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        >
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                          <option value="All Levels">All Levels</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-accent-orange to-red-500 hover:from-accent-orange hover:to-[#d25c11] text-white font-display font-bold text-sm tracking-wide cursor-pointer shadow-lg shadow-accent-orange/10"
                  >
                    <span>Submit Presenter Abstract</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

        {/* 4. FAQs Accordion block */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className={`text-lg font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Frequently Asked Questions
            </h3>
            <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Got queries about tickets, speakers guidelines, or venue amenities? Find answers below.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? darkMode
                        ? 'bg-white/5 border-tableau-blue/40'
                        : 'bg-white border-tableau-blue/30 shadow-md'
                      : darkMode
                      ? 'bg-white/3 border-white/5 hover:border-white/15'
                      : 'bg-white border-gray-150 hover:border-gray-300 shadow-sm'
                  }`}
                >
                  {/* FAQ Header Button */}
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex gap-3 items-center">
                      <span className="text-[10px] font-mono text-tableau-blue font-bold tracking-wider">
                        [{faq.category.toUpperCase()}]
                      </span>
                      <span className={`text-xs sm:text-sm font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* FAQ Detail Content */}
                  {isOpen && (
                    <div className={`p-5 pt-0 border-t border-gray-100 dark:border-white/5 text-xs sm:text-sm leading-relaxed ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
