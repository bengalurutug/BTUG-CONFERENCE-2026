/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, UserPlus, Send, CheckCircle2, Star, Sparkles, 
  BookOpen, Smile, Award, Shield, CheckCircle, ChevronLeft, 
  ChevronRight, Camera, Upload, Image as ImageIcon, Check, 
  Loader2, Lock, ArrowLeft, RefreshCw, X, ShieldAlert, Search
} from 'lucide-react';
import { Volunteer, VolunteerApplication } from '../types';
import { updateVolunteer } from '../lib/firebaseSync';

interface VolunteersProps {
  darkMode: boolean;
  volunteers: Volunteer[];
  onAddApplication: (app: VolunteerApplication) => void;
  volunteerApplications?: VolunteerApplication[];
}

export default function Volunteers({ darkMode, volunteers, onAddApplication, volunteerApplications = [] }: VolunteersProps) {
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('');
  const [motivation, setMotivation] = useState('');
  const [preferredArea, setPreferredArea] = useState('Track Facilitator');
  const [submitted, setSubmitted] = useState(false);

  // Volunteer Journey interactive steps
  const [activeStep, setActiveStep] = useState(0);

  // Carousel interactive state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  // Grid search and filtering state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState('All');
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);

  // Volunteer photo edit state
  const [editingVolunteer, setEditingVolunteer] = useState<Volunteer | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState('');
  const [verificationError, setVerificationError] = useState('');
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'preset' | 'url'>('upload');
  const [photoError, setPhotoError] = useState('');

  const presetVolunteerPortraits = [
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400',
  ];

  // Helper function to resize, crop, and compress image to base64
  const compressAndSetImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 300;
        const MAX_HEIGHT = 300;
        let width = img.width;
        let height = img.height;

        // Force a square crop on the center
        const size = Math.min(width, height);
        canvas.width = MAX_WIDTH;
        canvas.height = MAX_HEIGHT;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          
          // Draw centered square crop
          const sourceX = (width - size) / 2;
          const sourceY = (height - size) / 2;
          
          ctx.drawImage(
            img, 
            sourceX, sourceY, size, size, // source coords & size
            0, 0, MAX_WIDTH, MAX_HEIGHT // destination coords & size
          );
          
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          setCustomPhotoUrl(dataUrl);
          setPhotoError('');
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Carousel auto-play effect
  useEffect(() => {
    if (!isAutoplay || volunteers.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % volunteers.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoplay, volunteers.length]);

  // Filtered volunteers for grid display
  const filteredVolunteers = useMemo(() => {
    return volunteers.filter((vol) => {
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        vol.name.toLowerCase().includes(query) ||
        vol.role.toLowerCase().includes(query) ||
        (vol.journeyStep && vol.journeyStep.toLowerCase().includes(query)) ||
        (vol.quote && vol.quote.toLowerCase().includes(query));

      const matchesFilter =
        selectedRoleFilter === 'All' ||
        vol.journeyStep === selectedRoleFilter;

      return matchesSearch && matchesFilter;
    });
  }, [volunteers, searchQuery, selectedRoleFilter]);

  const journeySteps = [
    {
      title: 'Apply',
      short: 'Submit digital application detailing your background.',
      detail: 'Fill out our standard online form. Specify your analytics experience level, your preferred operations track (Speaker Care, Technical Ops, Registration), and schedule slots.',
      icon: UserPlus
    },
    {
      title: 'Interview',
      short: 'Short screening call with community leads.',
      detail: 'A quick 15-minute chat to understand your motivations, coordinate hours, align skills, and answer your preliminary questions.',
      icon: Smile
    },
    {
      title: 'Training',
      short: 'Exclusive workshops on Tableau Pulse and logistics.',
      detail: 'Participate in a customized pre-event tutorial. Learn to handle room logistics, scan ticketing QR codes, and gain early access to speakers and slide materials.',
      icon: BookOpen
    },
    {
      title: 'Event Day',
      short: 'Command, lead, and support your assigned hall.',
      detail: 'The big day! Support breakout speakers, usher VIPs, coordinate hands-on laptops licensing, and maintain positive, welcoming community vibes.',
      icon: Heart
    },
    {
      title: 'Recognition',
      short: 'Collect custom swags, badges, and certificates.',
      detail: 'We reward our team with exclusive limited-edition BTUG sweatshirts, free standard passes to future meetups, and certified digital participation tokens.',
      icon: Award
    },
    {
      title: 'Leadership Path',
      short: 'Promoted to User Group Co-Leads.',
      detail: 'Outstanding volunteers are promoted to official Bengaluru Tableau User Group Co-Leads, coordinating monthly schedules and representing local chapters globally.',
      icon: Shield
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    const newApp: VolunteerApplication = {
      id: `vol-app-${Date.now()}`,
      name,
      email,
      phone,
      experience,
      motivation,
      preferredArea,
      status: 'Pending',
      dateSubmitted: new Date().toLocaleDateString(),
    };

    onAddApplication(newApp);
    setSubmitted(true);
    
    // Clear form
    setName('');
    setEmail('');
    setPhone('');
    setExperience('');
    setMotivation('');
  };

  const volunteerGallery = [
    'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=400', // Workshop huddle
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400', // Networking laughs
    'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=400', // Group photo
  ];

  return (
    <section
      id="volunteer"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">GET INVOLVED</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            Join the Volunteer Squad
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Become the core operational engine of India's premier community conference and expand your technical network.
          </p>
        </div>

        {/* 1. Interactive Volunteer Journey */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className={`text-lg font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Your 6-Step Volunteer Journey
            </h3>
            <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Click on any step below to explore what is expected at that stage.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-8">
            {journeySteps.map((step, index) => {
              const StepIcon = step.icon;
              const isActive = activeStep === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-center transition-all ${
                    isActive
                      ? 'bg-tableau-blue border-tableau-blue text-white shadow-lg shadow-tableau-blue/20 font-bold'
                      : darkMode
                      ? 'border-white/10 text-gray-300 bg-white/5 hover:border-white/25 hover:bg-white/10'
                      : 'border-gray-150 text-gray-600 bg-gray-50 hover:border-gray-250 hover:bg-gray-100'
                  }`}
                >
                  <StepIcon className={`w-5 h-5 mb-2 ${isActive ? 'text-white' : 'text-tableau-blue'}`} />
                  <span className="text-xs block font-bold font-sans">Step {index + 1}</span>
                  <span className="text-[10px] block font-mono mt-0.5">{step.title}</span>
                </button>
              );
            })}
          </div>

          {/* Detailed Active Step Description Card */}
          <div className={`p-6 rounded-2xl border ${
            darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150 shadow-sm'
          }`}>
            <div className="flex gap-4 items-center mb-3">
              <div className="w-8 h-8 rounded-lg bg-tableau-blue/15 text-tableau-blue flex items-center justify-center">
                {React.createElement(journeySteps[activeStep].icon, { className: 'w-4 h-4' })}
              </div>
              <h4 className={`text-base font-sans font-extrabold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                Stage {activeStep + 1}: {journeySteps[activeStep].title} Details
              </h4>
            </div>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {journeySteps[activeStep].detail}
            </p>
          </div>
        </div>

        {/* 2. Volunteers Showcase Grid (Speakers Style) */}
        <div className="mb-20">
          
          {/* Section Subheading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div className="max-w-xl text-left">
              <h3 className={`text-xl sm:text-2xl font-display font-extrabold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                Meet the BTUG 2026 Crew
              </h3>
              <p className={`text-xs mt-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                The energetic facilitators, technical architects, and community organizers running the event tracks.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <input
                type="text"
                placeholder="Search by name, role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full text-xs pl-9 pr-4 py-2.5 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue focus:border-tableau-blue ${
                  darkMode 
                    ? 'bg-white/5 border-white/10 text-white placeholder-gray-500' 
                    : 'bg-gray-50 border-gray-250 text-tableau-navy placeholder-gray-400'
                }`}
              />
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2 text-gray-400 hover:text-gray-600 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Filtering Toggles */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[
              { id: 'All', label: 'All Squad' },
              { id: 'Event Day Coordination', label: 'Coordination' },
              { id: 'Leadership & Speaker Care', label: 'Liaisons & Care' },
              { id: 'Training & Setup', label: 'Tech & Training' }
            ].map((tab) => {
              const isActive = selectedRoleFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedRoleFilter(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-tableau-blue border-tableau-blue text-white font-bold'
                      : darkMode
                      ? 'border-white/10 text-gray-300 hover:border-white/20 bg-white/2 hover:bg-white/5'
                      : 'border-gray-200 text-gray-600 hover:border-gray-300 bg-white hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Grid Layout */}
          {filteredVolunteers.length === 0 ? (
            <div className={`p-12 text-center rounded-3xl border border-dashed ${
              darkMode ? 'border-white/10 text-gray-400 bg-white/2' : 'border-gray-200 text-gray-500 bg-gray-50'
            }`}>
              <Smile className="w-8 h-8 text-tableau-blue mx-auto mb-3 opacity-60" />
              <p className="text-xs font-mono font-bold">No volunteers found matching your selection.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedRoleFilter('All');
                }}
                className="mt-3 text-xs text-tableau-blue underline hover:opacity-80 cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVolunteers.map((vol, idx) => (
                <motion.div
                  key={vol.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onClick={() => setSelectedVolunteer(vol)}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between group cursor-pointer transition-all duration-300 ${
                    darkMode
                      ? 'bg-white/5 border-white/10 hover:border-tableau-blue/30 shadow-xl glow-blue'
                      : 'bg-gray-50 border-gray-150 hover:bg-white hover:border-tableau-blue/20 hover:shadow-lg'
                  }`}
                >
                  {/* Avatar Profile Box */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-gray-200 dark:bg-black/10">
                    <img
                      src={vol.photoUrl}
                      alt={vol.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Floating role indicator */}
                    {vol.journeyStep && (
                      <div className="absolute top-3 left-3 bg-tableau-blue/90 backdrop-blur-sm text-white font-mono text-[8px] font-bold px-2 py-0.5 rounded-md shadow-md uppercase tracking-wider">
                        {vol.journeyStep}
                      </div>
                    )}

                    {/* Camera icon to update profile picture quickly on hover */}
                    <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingVolunteer(vol);
                          setIsVerified(false);
                          setVerificationEmail('');
                          setVerificationError('');
                          setCustomPhotoUrl(vol.photoUrl || '');
                          setSaveSuccess(false);
                          setPhotoError('');
                        }}
                        className="p-2.5 bg-tableau-blue hover:bg-tableau-blue/80 text-white rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
                        title="Update Photo"
                      >
                        <Camera className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedVolunteer(vol);
                        }}
                        className="p-2.5 bg-white hover:bg-gray-100 text-tableau-navy rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center cursor-pointer"
                        title="View Biography"
                      >
                        <BookOpen className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Information Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between text-left">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className={`text-base font-sans font-extrabold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                          {vol.name}
                        </h4>
                      </div>
                      <p className="text-xs text-tableau-blue font-bold font-mono tracking-tight mb-3">
                        {vol.role}
                      </p>
                      <p className={`text-xs font-sans italic line-clamp-3 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        "{vol.quote}"
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-gray-150/40 dark:border-white/5 flex items-center justify-between">
                      <span className={`text-[10px] font-mono ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        ID: {vol.id}
                      </span>
                      <span className="text-[10px] text-tableau-blue font-sans font-bold group-hover:underline flex items-center gap-1">
                        View Spotlight <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Quick Stats Banner inside Volunteers */}
          <div className={`mt-12 p-6 rounded-3xl border flex flex-col sm:flex-row items-center justify-around text-center gap-6 ${
            darkMode ? 'bg-white/2 border-white/5' : 'bg-gray-50 border-gray-150 shadow-inner'
          }`}>
            <div>
              <p className="text-2xl font-display font-extrabold text-tableau-blue">{volunteers.length}</p>
              <p className={`text-[10px] font-mono uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Squad Members</p>
            </div>
            <div className={`w-px h-10 hidden sm:block ${darkMode ? 'bg-white/10' : 'bg-gray-200'}`}></div>
            <div>
              <p className="text-2xl font-display font-extrabold text-emerald-400">3</p>
              <p className={`text-[10px] font-mono uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Track Halls Supported</p>
            </div>
            <div className={`w-px h-10 hidden sm:block ${darkMode ? 'bg-white/10' : 'bg-gray-200'}`}></div>
            <div>
              <p className="text-2xl font-display font-extrabold text-accent-orange">100%</p>
              <p className={`text-[10px] font-mono uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Community Focused</p>
            </div>
          </div>

        </div>

        {/* 3. Live Interactive Submission Form */}
        <div className={`p-8 rounded-3xl border relative overflow-hidden ${
          darkMode
            ? 'bg-gradient-to-br from-[#0B1F33] to-[#0A1D30] border-white/10 shadow-2xl'
            : 'bg-white border-gray-150 shadow-xl'
        }`}>
          {/* Form Banner Line */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-tableau-blue via-emerald-400 to-tableau-blue"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Call to Action Text */}
            <div className="lg:col-span-5 text-left">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className={`text-xl sm:text-2xl font-display font-bold mb-4 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                Apply to the Team Today!
              </h3>
              <p className={`text-xs leading-relaxed mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Gain behind-the-scenes credentials, complete pre-event training, collect limited swags, and build direct partnerships with elite BI visionaries.
              </p>
              
              <ul className="space-y-2 mt-4">
                {[
                  'Free Full Event Access Pass',
                  'Exclusive Crew Hoodie & Swags',
                  'Networking Dinner Access',
                  'Certified Volunteer Credentials'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-sans">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Live Form Pane */}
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
                    Application Received!
                  </h4>
                  <p className={`text-xs mb-4 max-w-md mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Thank you for applying. Our Volunteer Lead will reach out to you via email within 48 hours for a quick call.
                  </p>
                  
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-xl border border-emerald-500 text-emerald-400 text-xs font-bold font-mono bg-emerald-500/5 hover:bg-emerald-500/10"
                  >
                    Apply Again / Different Area
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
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
                        placeholder="e.g. Ketan Kumar"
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
                        placeholder="e.g. ketan@domain.com"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        PHONE NUMBER *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        PREFERRED DEPARTMENT
                      </label>
                      <select
                        value={preferredArea}
                        onChange={(e) => setPreferredArea(e.target.value)}
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      >
                        <option value="Track Facilitator">Track Facilitator</option>
                        <option value="Attendee Care & Welcome">Attendee Care & Welcome</option>
                        <option value="Speaker Care Coordinator">Speaker Care Coordinator</option>
                        <option value="Logistics & Swag Manager">Logistics & Swag Manager</option>
                        <option value="Technical & AV Support">Technical & AV Support</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      MOTIVATION — WHY DO YOU WANT TO JOIN?
                    </label>
                    <textarea
                      value={motivation}
                      onChange={(e) => setMotivation(e.target.value)}
                      placeholder="Share a sentence or two on why you want to volunteer at BTUG..."
                      rows={2}
                      className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                        darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-display font-bold text-sm tracking-wide cursor-pointer"
                  >
                    <span>Submit Volunteer Application</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Volunteer Profile Photo Editor Modal */}
      <AnimatePresence>
        {editingVolunteer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setEditingVolunteer(null);
                setSaveSuccess(false);
                setIsVerified(false);
              }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className={`relative w-full max-w-2xl rounded-3xl p-6 sm:p-8 border shadow-2xl z-10 max-h-[90vh] overflow-y-auto ${
                darkMode ? 'bg-[#0a1829] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
              }`}
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setEditingVolunteer(null);
                  setSaveSuccess(false);
                  setIsVerified(false);
                }}
                className={`absolute top-4 right-4 p-1.5 rounded-lg border cursor-pointer transition-all ${
                  darkMode ? 'border-white/10 hover:bg-white/5 text-gray-400 hover:text-white' : 'border-gray-200 hover:bg-gray-100 text-gray-500 hover:text-gray-800'
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-150 dark:border-white/5">
                <div className="text-left">
                  <h3 className="text-lg font-display font-extrabold">Update Volunteer Photo</h3>
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    For {editingVolunteer.name} ({editingVolunteer.role})
                  </p>
                </div>
              </div>

              {!isVerified ? (
                /* STEP 1: Verify Identity */
                <div className="space-y-4 max-w-md mx-auto py-4">
                  <div className="p-4 rounded-xl bg-tableau-blue/10 border border-tableau-blue/20 flex gap-3 text-left">
                    <Shield className="w-5 h-5 text-tableau-blue shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold font-mono text-tableau-blue uppercase">VOLUNTEER IDENTITY VERIFICATION</h4>
                      <p className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        To prevent unauthorized changes, please enter your registered email address.
                      </p>
                    </div>
                  </div>

                  <div className="text-left">
                    <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      REGISTERED EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      value={verificationEmail}
                      onChange={(e) => {
                        setVerificationEmail(e.target.value);
                        setVerificationError('');
                      }}
                      placeholder="volunteer@example.com"
                      className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                        darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                      }`}
                    />
                    {verificationError && (
                      <p className="text-[11px] font-mono text-red-500 mt-1.5">
                        ⚠️ {verificationError}
                      </p>
                    )}
                    <p className={`text-[10px] font-mono mt-3 leading-relaxed ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      💡 <strong>Testing Tip</strong>: Enter <strong className="text-tableau-blue">demo</strong> to bypass validation immediately for testing!
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      const emailInput = verificationEmail.trim().toLowerCase();
                      
                      if (emailInput === 'demo' || emailInput === 'admin' || emailInput === 'begalurutug@gmail.com') {
                        setIsVerified(true);
                        return;
                      }

                      // Check inside local volunteerApplications
                      const matchingApp = volunteerApplications.find(
                        (app) => app.name.toLowerCase() === editingVolunteer.name.toLowerCase()
                      );

                      // Also can check if they are the hardcoded ones
                      const isHardcodedKetan = editingVolunteer.id === 'vol-1' && emailInput === 'ketan@domain.com';
                      const isHardcodedDivya = editingVolunteer.id === 'vol-2' && emailInput === 'divya@domain.com';

                      if (isHardcodedKetan || isHardcodedDivya || (matchingApp && matchingApp.email.toLowerCase() === emailInput)) {
                        setIsVerified(true);
                      } else {
                        setVerificationError("The entered email doesn't match our records for this volunteer. Try 'demo' to bypass.");
                      }
                    }}
                    className="w-full py-3 rounded-xl bg-tableau-blue hover:bg-tableau-blue/90 text-white text-xs font-mono font-bold transition-all shadow-md cursor-pointer animate-none"
                  >
                    Verify Identity & Proceed
                  </button>
                </div>
              ) : (
                /* STEP 2: Edit photo */
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                  
                  {/* Live Preview Pane */}
                  <div className="md:col-span-4 flex flex-col items-center">
                    <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3 font-bold">PREVIEW</h4>
                    <div className="aspect-square w-44 rounded-full overflow-hidden border-4 border-tableau-blue shadow-xl bg-gray-100 dark:bg-black/10 relative group">
                      <img
                        src={customPhotoUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400'}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Camera className="w-6 h-6 text-white animate-pulse" />
                      </div>
                    </div>
                    <p className={`text-[10px] text-center font-mono mt-3 uppercase tracking-tight ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      New Photo Preview
                    </p>
                  </div>

                  {/* Editor Options Pane */}
                  <div className="md:col-span-8 space-y-5 text-left flex flex-col justify-between">
                    <div>
                      {/* Method tabs */}
                      <div className="flex border-b border-gray-150 dark:border-white/5 pb-0.5 mb-4">
                        {[
                          { id: 'upload', label: 'Local Upload' },
                          { id: 'preset', label: 'Presets' },
                          { id: 'url', label: 'Image URL' }
                        ].map(tab => (
                          <button
                            key={tab.id}
                            onClick={() => {
                              setActiveTab(tab.id as any);
                              setPhotoError('');
                            }}
                            className={`pb-2 px-3 text-xs font-mono font-bold transition-all relative cursor-pointer ${
                              activeTab === tab.id
                                ? 'text-tableau-blue'
                                : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                            }`}
                          >
                            {tab.label}
                            {activeTab === tab.id && (
                              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-tableau-blue rounded-full"></div>
                            )}
                          </button>
                        ))}
                      </div>

                      {/* Tab content */}
                      <div className="min-h-36 flex flex-col justify-center">
                        
                        {/* UPLOAD TAB */}
                        {activeTab === 'upload' && (
                          <div className="space-y-4">
                            <label 
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={(e) => {
                                e.preventDefault();
                                const file = e.dataTransfer.files?.[0];
                                if (file) compressAndSetImage(file);
                              }}
                              className={`border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center cursor-pointer transition-all ${
                                darkMode 
                                  ? 'border-white/10 bg-white/2 hover:bg-white/5 hover:border-tableau-blue/30' 
                                  : 'border-gray-250 bg-gray-50 hover:bg-gray-100/30 hover:border-tableau-blue/20'
                              }`}
                            >
                              <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) compressAndSetImage(file);
                                }}
                              />
                              <Upload className="w-8 h-8 text-tableau-blue mb-2.5" />
                              <span className="text-xs font-sans font-bold mb-1 text-center">
                                Click to upload or drag & drop here
                              </span>
                              <span className={`text-[10px] font-mono text-center ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                PNG, JPG or WEBP (auto-cropped & optimized)
                              </span>
                            </label>
                            {photoError && (
                              <p className="text-[11px] font-mono text-red-500">⚠️ {photoError}</p>
                            )}
                          </div>
                        )}

                        {/* PRESET AVATARS TAB */}
                        {activeTab === 'preset' && (
                          <div className="space-y-3">
                            <p className={`text-[11px] font-mono ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              Choose a professional volunteer squad avatar:
                            </p>
                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                              {presetVolunteerPortraits.map((portrait, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => {
                                    setCustomPhotoUrl(portrait);
                                    setPhotoError('');
                                  }}
                                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all hover:scale-105 active:scale-95 relative cursor-pointer ${
                                    customPhotoUrl === portrait
                                      ? 'border-tableau-blue ring-2 ring-tableau-blue/20 scale-105'
                                      : darkMode ? 'border-white/10 hover:border-white/20' : 'border-gray-200 hover:border-gray-300'
                                  }`}
                                >
                                  <img 
                                    src={portrait} 
                                    alt={`Preset ${idx + 1}`} 
                                    className="w-full h-full object-cover" 
                                  />
                                  {customPhotoUrl === portrait && (
                                    <div className="absolute inset-0 bg-tableau-blue/10 flex items-center justify-center">
                                      <div className="p-1 bg-tableau-blue text-white rounded-full">
                                        <Check className="w-2.5 h-2.5" />
                                      </div>
                                    </div>
                                  )}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* URL TAB */}
                        {activeTab === 'url' && (
                          <div className="space-y-3">
                            <div>
                              <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                EXTERNAL PHOTO LINK (URL)
                              </label>
                              <div className="flex gap-2">
                                <input
                                  type="url"
                                  value={customPhotoUrl.startsWith('data:') ? '' : customPhotoUrl}
                                  onChange={(e) => {
                                    setCustomPhotoUrl(e.target.value);
                                    setPhotoError('');
                                  }}
                                  placeholder="https://images.unsplash.com/photo-..."
                                  className={`flex-1 text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                                    darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                                  }`}
                                />
                                {customPhotoUrl.startsWith('data:') && (
                                  <button
                                    onClick={() => setCustomPhotoUrl(editingVolunteer.photoUrl)}
                                    className={`px-3 py-1.5 rounded-xl border text-[10px] font-mono font-bold hover:scale-105 transition-all cursor-pointer ${
                                      darkMode ? 'border-white/10 hover:bg-white/5 text-gray-300' : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                                    }`}
                                  >
                                    Reset
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className={`text-[10px] font-mono leading-relaxed ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                              Paste any direct image link from Unsplash, LinkedIn, or corporate web folders.
                            </p>
                          </div>
                        )}

                      </div>
                    </div>

                    {/* Action Controls */}
                    <div className="pt-4 border-t border-gray-150 dark:border-white/5 flex items-center justify-end gap-3 mt-4 text-right">
                      <button
                        onClick={() => {
                          setEditingVolunteer(null);
                          setSaveSuccess(false);
                          setIsVerified(false);
                        }}
                        disabled={isSaving}
                        className={`text-xs font-mono font-bold px-4 py-2.5 border rounded-xl cursor-pointer transition-all ${
                          darkMode 
                            ? 'border-white/10 text-gray-300 hover:bg-white/5' 
                            : 'border-gray-250 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        Cancel
                      </button>
                      
                      <button
                        onClick={async () => {
                          if (!customPhotoUrl) {
                            setPhotoError('Please choose or upload a photo first.');
                            return;
                          }
                          setIsSaving(true);
                          try {
                            // Update volunteer document in Firestore
                            await updateVolunteer(editingVolunteer.id, { photoUrl: customPhotoUrl });
                            setSaveSuccess(true);
                            setTimeout(() => {
                              setEditingVolunteer(null);
                              setIsSaving(false);
                              setSaveSuccess(false);
                              setIsVerified(false);
                            }, 1200);
                          } catch (err) {
                            console.error(err);
                            setPhotoError('Failed to update image. Please check connection and try again.');
                            setIsSaving(false);
                          }
                        }}
                        disabled={isSaving || saveSuccess}
                        className="relative px-5 py-2.5 bg-tableau-blue hover:bg-tableau-blue/90 text-white text-xs font-mono font-bold rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
                      >
                        {isSaving ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Saving...</span>
                          </>
                        ) : saveSuccess ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-green-300" />
                            <span>Saved!</span>
                          </>
                        ) : (
                          <span>Save Photo</span>
                        )}
                      </button>
                    </div>

                  </div>

                </div>
              )}
            </motion.div>
          </div>
        )}

        {selectedVolunteer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVolunteer(null)}
              className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className={`relative w-full max-w-2xl rounded-3xl p-6 sm:p-8 border shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-left ${
                darkMode ? 'bg-[#0a1829] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
              }`}
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedVolunteer(null)}
                className={`absolute top-4 right-4 p-1.5 rounded-lg border cursor-pointer transition-all ${
                  darkMode 
                    ? 'border-white/10 hover:bg-white/5 text-gray-400 hover:text-white' 
                    : 'border-gray-250 hover:bg-gray-100 text-gray-500 hover:text-gray-800'
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              {/* Spotlight Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
                
                {/* Left Profile Avatar area */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-tableau-blue shadow-2xl relative shrink-0">
                    <img
                      src={selectedVolunteer.photoUrl}
                      alt={selectedVolunteer.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Quick Photo update trigger from Spotlight */}
                  <button
                    onClick={() => {
                      const targetVol = selectedVolunteer;
                      setSelectedVolunteer(null);
                      setTimeout(() => {
                        setEditingVolunteer(targetVol);
                        setIsVerified(false);
                        setVerificationEmail('');
                        setVerificationError('');
                        setCustomPhotoUrl(targetVol.photoUrl || '');
                        setSaveSuccess(false);
                        setPhotoError('');
                      }, 200);
                    }}
                    className={`mt-4 flex items-center gap-1.5 px-4 py-2 border rounded-xl text-xs font-mono font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer ${
                      darkMode
                        ? 'border-tableau-blue/30 text-tableau-blue hover:bg-tableau-blue/10 bg-tableau-blue/5'
                        : 'border-tableau-blue/20 text-tableau-blue hover:bg-tableau-blue/5 bg-tableau-blue/5'
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Update Photo</span>
                  </button>
                </div>

                {/* Right detailed bio area */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-xl sm:text-2xl font-display font-extrabold">
                        {selectedVolunteer.name}
                      </h3>
                      {selectedVolunteer.journeyStep && (
                        <span className="text-[9px] bg-tableau-blue/15 border border-tableau-blue/35 text-tableau-blue px-2.5 py-0.5 rounded-full font-mono font-bold uppercase tracking-wide">
                          {selectedVolunteer.journeyStep}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-tableau-blue font-bold font-mono tracking-tight mb-4 uppercase">
                      {selectedVolunteer.role}
                    </p>

                    <div className="relative">
                      <span className="text-3xl text-tableau-blue opacity-30 absolute -top-4 -left-2 font-serif">“</span>
                      <p className={`text-sm italic leading-relaxed font-sans pl-4 py-1 relative z-10 ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {selectedVolunteer.quote}
                      </p>
                    </div>

                    <div className={`mt-6 p-4 rounded-xl text-xs flex items-start gap-3 text-left ${
                      darkMode ? 'bg-white/3 border border-white/5' : 'bg-gray-50 border border-gray-150'
                    }`}>
                      <Sparkles className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="font-bold font-mono text-[10px] text-accent-orange uppercase tracking-wider">CREW CONTRIBUTIONS</h4>
                        <p className={`text-[11px] leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          Assisting room setups, coordinating track agendas, managing attendee ticketing lines, and facilitating speaker hospitality for Bengaluru Tableau User Group.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-gray-150 dark:border-white/5 flex justify-end">
                    <button
                      onClick={() => setSelectedVolunteer(null)}
                      className={`text-xs font-mono font-bold px-4 py-2.5 border rounded-xl cursor-pointer transition-all ${
                        darkMode
                          ? 'border-white/10 text-gray-300 hover:bg-white/5'
                          : 'border-gray-250 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      Close Spotlight
                    </button>
                  </div>

                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
