/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Heart, UserPlus, Send, CheckCircle2, Star, Sparkles, 
  BookOpen, Smile, Award, Shield, CheckCircle 
} from 'lucide-react';
import { Volunteer, VolunteerApplication } from '../types';

interface VolunteersProps {
  darkMode: boolean;
  volunteers: Volunteer[];
  onAddApplication: (app: VolunteerApplication) => void;
}

export default function Volunteers({ darkMode, volunteers, onAddApplication }: VolunteersProps) {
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

        {/* 2. Volunteers Testimonial and Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Testimonials */}
          <div className="lg:col-span-6">
            <h3 className={`text-lg font-sans font-bold mb-6 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Voices from the Squad
            </h3>

            <div className="space-y-6">
              {volunteers.map((vol) => (
                <div
                  key={vol.id}
                  className={`p-5 rounded-2xl border flex gap-4 ${
                    darkMode ? 'bg-white/5 border-white/5' : 'bg-white border-gray-150 shadow-sm'
                  }`}
                >
                  <img
                    src={vol.photoUrl}
                    alt={vol.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-tableau-blue flex-shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 mb-1">
                      <h4 className={`text-sm font-sans font-bold ${darkMode ? 'text-gray-100' : 'text-tableau-navy'}`}>
                        {vol.name}
                      </h4>
                      <span className="text-[9px] bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 px-1.5 py-0.5 rounded font-mono font-bold">
                        {vol.role}
                      </span>
                    </div>
                    <p className={`text-xs italic leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      "{vol.quote}"
                    </p>
                    {vol.journeyStep && (
                      <p className="text-[9px] text-tableau-blue font-mono mt-2 uppercase tracking-wide">
                        Assigned Path: {vol.journeyStep}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team Gallery Grid */}
          <div className="lg:col-span-6">
            <h3 className={`text-lg font-sans font-bold mb-6 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Squad in Action
            </h3>
            
            <div className="grid grid-cols-3 gap-3">
              {volunteerGallery.map((img, i) => (
                <div key={i} className="aspect-[4/5] rounded-xl overflow-hidden border border-gray-200 dark:border-white/5">
                  <img
                    src={img}
                    alt="Volunteers Huddle"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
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
    </section>
  );
}
