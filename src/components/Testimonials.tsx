/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  rating: number;
  quote: string;
  avatarUrl: string;
}

interface TestimonialsProps {
  darkMode: boolean;
}

export default function Testimonials({ darkMode }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Testimonial list (Includes seed and newly submitted reviews)
  const [list, setList] = useState<TestimonialItem[]>([
    {
      name: 'Aditi Deshpande',
      role: 'Lead Business Analyst',
      company: 'TCS',
      rating: 5,
      quote: 'The level of technical depth at the BTUG sessions is unmatched! I attended the advanced calculations lab last year and walked away with ideas that saved my team 20 hours of manual Excel work every week.',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150'
    },
    {
      name: 'Rohan Naik',
      role: 'Analytics Manager',
      company: 'Wipro',
      rating: 5,
      quote: 'BTUG Conference is the absolute high point of the year for the local Tableau community. The networking is incredible, and getting to see the latest Agentforce and AI integrations live on-stage was game-changing.',
      avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150'
    },
    {
      name: 'Shreya Iyer',
      role: 'Junior Data Analyst',
      company: 'Dell India',
      rating: 5,
      quote: 'The career clinics alone were worth the student pass! I got my Tableau Public resume reviewed by a Visionary and was able to land my first full-time junior analytics engineer role because of the feedback.',
      avatarUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=150'
    }
  ]);

  // Form state
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newQuote, setNewQuote] = useState('');
  const [submittedFeedback, setSubmittedFeedback] = useState(false);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newQuote) return;

    const newItem: TestimonialItem = {
      name: newName,
      role: newRole || 'Data Analyst',
      company: newCompany || 'Independent',
      rating: newRating,
      quote: newQuote,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150' // Placeholder
    };

    setList([newItem, ...list]);
    setCurrentIndex(0); // Focus on newly added review
    setSubmittedFeedback(true);

    // Clear form
    setNewName('');
    setNewRole('');
    setNewCompany('');
    setNewRating(5);
    setNewQuote('');
  };

  return (
    <section
      className={`py-20 relative overflow-hidden transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">TESTIMONIALS</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            What Our DataFam Says
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Hear from past attendees, corporate managers, and student developers on how BTUG Conference has accelerated their career trajectory.
          </p>
        </div>

        {/* Carousel & Live Feedback form Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Testimonial Carousel display */}
          <div className="lg:col-span-7 relative flex flex-col justify-center">
            
            <div className={`p-8 rounded-3xl border min-h-[240px] relative flex flex-col justify-between ${
              darkMode ? 'bg-white/5 border-white/5 shadow-2xl' : 'bg-gray-50 border-gray-150 shadow-lg'
            }`}>
              
              {/* Star Rating indicators */}
              <div className="flex gap-1.5 mb-6">
                {Array.from({ length: list[currentIndex].rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Testimonial Quote */}
              <p className={`text-sm sm:text-base italic leading-relaxed mb-6 font-sans ${
                darkMode ? 'text-gray-200' : 'text-gray-700'
              }`}>
                "{list[currentIndex].quote}"
              </p>

              {/* Attendee Portrait/Details */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-150 dark:border-white/5">
                <img
                  src={list[currentIndex].avatarUrl}
                  alt={list[currentIndex].name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-tableau-blue"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className={`text-xs sm:text-sm font-sans font-extrabold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                    {list[currentIndex].name}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-gray-400 font-mono">
                    {list[currentIndex].role} at <span className="text-tableau-blue font-bold">{list[currentIndex].company}</span>
                  </p>
                </div>
              </div>

            </div>

            {/* Slider Navigation buttons */}
            <div className="flex gap-2 justify-end mt-4">
              <button
                onClick={handlePrev}
                className={`p-2.5 rounded-xl border transition-all ${
                  darkMode ? 'border-white/10 text-gray-300 hover:bg-white/5' : 'border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className={`p-2.5 rounded-xl border transition-all ${
                  darkMode ? 'border-white/10 text-gray-300 hover:bg-white/5' : 'border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Feedback Form card */}
          <div className="lg:col-span-5">
            <div className={`p-6 sm:p-8 rounded-3xl border ${
              darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150 shadow-md'
            }`}>
              
              <div className="flex items-center gap-2 mb-6 pb-3 border-b border-gray-150 dark:border-white/5">
                <MessageSquare className="w-5 h-5 text-tableau-blue" />
                <h3 className={`text-sm sm:text-base font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                  Leave Your Delegate Review
                </h3>
              </div>

              {submittedFeedback ? (
                <div className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className={`text-base font-sans font-bold mb-1.5 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                    Feedback Appended!
                  </h4>
                  <p className="text-xs text-gray-400 mb-4 leading-relaxed">
                    Thank you! Your testimonial has been live-added directly to the carousel. Use the sliders to locate your feedback.
                  </p>
                  <button
                    onClick={() => setSubmittedFeedback(false)}
                    className="text-xs font-bold font-mono px-4 py-2 border rounded-xl hover:bg-gray-100 dark:hover:bg-white/5"
                  >
                    Write Another Feedback
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Aditi Deshpande"
                      className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                        darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                      }`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        DESIGNATION / ROLE
                      </label>
                      <input
                        type="text"
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        placeholder="e.g. Lead Analyst"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        COMPANY
                      </label>
                      <input
                        type="text"
                        value={newCompany}
                        onChange={(e) => setNewCompany(e.target.value)}
                        placeholder="e.g. TCS"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      STAR RATING
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="focus:outline-none cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${
                            star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-gray-300 dark:text-gray-600'
                          }`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      YOUR REVIEW / QUOTE *
                    </label>
                    <textarea
                      required
                      value={newQuote}
                      onChange={(e) => setNewQuote(e.target.value)}
                      placeholder="Share your conference experience or expectations..."
                      rows={2.5}
                      className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                        darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-tableau-blue to-accent-orange text-white font-display font-bold text-sm cursor-pointer shadow-md"
                  >
                    <span>Submit Testimonial Review</span>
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
