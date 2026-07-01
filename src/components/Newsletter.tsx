/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, Linkedin, Youtube, Twitter, Globe, CheckCircle2 } from 'lucide-react';

interface NewsletterProps {
  darkMode: boolean;
}

export default function Newsletter({ darkMode }: NewsletterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSubscribed(true);
    setEmail('');
  };

  const socialLinks = [
    { icon: Linkedin, url: 'https://linkedin.com', label: 'LinkedIn', color: 'bg-[#0077b5]' },
    { icon: Youtube, url: 'https://youtube.com', label: 'YouTube', color: 'bg-[#ff0000]' },
    { icon: Twitter, url: 'https://twitter.com', label: 'Twitter', color: 'bg-[#1da1f2]' },
    { icon: Globe, url: 'https://usergroups.tableau.com/bengaluru-tableau-user-group/', label: 'Tableau DataFam', color: 'bg-tableau-blue' },
  ];

  return (
    <section
      className={`py-16 relative overflow-hidden transition-colors duration-300 border-t ${
        darkMode ? 'bg-tableau-navy/30 border-white/5' : 'bg-gray-50 border-gray-100'
      }`}
    >
      {/* Absolute blur orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-tableau-blue/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Heading */}
        <div className="mb-8">
          <span className="text-[10px] font-mono tracking-widest text-tableau-blue font-bold uppercase block mb-2">
            STAY UPDATED
          </span>
          <h3 className={`text-2xl sm:text-3xl font-display font-black tracking-tight mb-3 ${
            darkMode ? 'text-white' : 'text-tableau-navy'
          }`}>
            Join India's Tableau & AI Newsletter
          </h3>
          <p className={`text-xs max-w-lg mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Sign up to receive monthly study guides, certified datasets, pre-meetup alerts, and post-conference recorded video packs.
          </p>
        </div>

        {/* Live Subscribe Form */}
        <div className="max-w-md mx-auto mb-10">
          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`p-4 rounded-2xl border flex items-center justify-center gap-3 ${
                darkMode ? 'bg-white/5 border-white/5' : 'bg-white border-gray-150'
              }`}
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className={`text-xs font-sans font-bold ${darkMode ? 'text-gray-200' : 'text-tableau-navy'}`}>
                Subscribed Successfully! Welcome to the DataFam.
              </span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className={`flex-1 text-xs px-4 py-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                  darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                }`}
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-tableau-blue hover:bg-tableau-blue/80 text-white font-display font-bold text-xs tracking-wide flex items-center gap-1.5 transition-all cursor-pointer shadow shadow-tableau-blue/20"
              >
                <span>Subscribe</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Connect Social Links Grid */}
        <div className="flex justify-center gap-4 items-center">
          <span className={`text-[10px] font-mono tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            CONNECT WITH US:
          </span>
          <div className="flex gap-2.5">
            {socialLinks.map((social, i) => {
              const SocialIcon = social.icon;
              return (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2.5 rounded-xl text-white transition-all hover:scale-105 shadow-sm ${social.color}`}
                  title={social.label}
                >
                  <SocialIcon className="w-3.5 h-3.5" />
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
