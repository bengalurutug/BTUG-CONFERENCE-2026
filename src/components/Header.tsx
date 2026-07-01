/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Search, ShieldCheck, Calendar, MapPin } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  adminMode: boolean;
  setAdminMode: (admin: boolean) => void;
  onSearchClick: () => void;
  registeredCount: number;
}

export default function Header({
  darkMode,
  setDarkMode,
  adminMode,
  setAdminMode,
  onSearchClick,
  registeredCount,
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Tracks', href: '#tracks' },
    { name: 'Agenda', href: '#agenda' },
    { name: 'Speakers', href: '#speakers' },
    { name: 'Volunteer', href: '#volunteer' },
    { name: 'Call for Speakers', href: '#cfp' },
    { name: 'Sponsors', href: '#sponsors' },
    { name: 'Venue', href: '#venue' },
    { name: 'Resources', href: '#resources' },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (adminMode) {
      setAdminMode(false);
    }
    // Small delay to allow page rendering before scrolling
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <header
      className={`fixed top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 z-50 transition-all duration-300 rounded-2xl ${
        scrolled
          ? darkMode
            ? 'glass glow-blue shadow-lg border border-white/20'
            : 'glass-light border border-slate-200/50 shadow-md'
          : darkMode
            ? 'bg-[#0B1F33]/40 border border-white/5 backdrop-blur-sm'
            : 'bg-white/40 border border-slate-200/20 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('#home')}>
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-tableau-blue to-accent-orange p-0.5 flex items-center justify-center shadow-lg shadow-tableau-blue/20">
              <span className="text-white font-display font-extrabold text-lg">BT</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`font-display font-bold text-lg sm:text-xl tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                  BTUG
                </span>
                <span className="bg-gradient-to-r from-tableau-blue to-accent-orange text-white font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                  2026
                </span>
              </div>
              <p className={`text-[9px] font-mono tracking-widest uppercase ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Bengaluru Tableau User Group
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className={`px-3 py-2 rounded-lg font-sans text-xs font-medium tracking-wide transition-all ${
                  darkMode
                    ? 'text-gray-300 hover:text-white hover:bg-white/5'
                    : 'text-gray-600 hover:text-tableau-navy hover:bg-gray-100'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Utility Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Search */}
            <button
              onClick={onSearchClick}
              className={`p-2 rounded-lg transition-all ${
                darkMode ? 'text-gray-300 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-tableau-navy hover:bg-gray-100'
              }`}
              title="Search Sessions or Speakers"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-all ${
                darkMode ? 'text-yellow-400 hover:bg-white/5' : 'text-gray-600 hover:text-tableau-navy hover:bg-gray-100'
              }`}
              title="Toggle Dark/Light Mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Admin toggle */}
            <button
              onClick={() => setAdminMode(!adminMode)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                adminMode
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                  : darkMode
                  ? 'border-white/10 hover:border-white/25 text-gray-300 hover:text-white bg-white/5'
                  : 'border-gray-200 hover:border-gray-300 text-gray-600 hover:text-tableau-navy bg-gray-50'
              }`}
              title="Toggle Admin Control Center"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </button>

            {/* CTA Register */}
            <button
              onClick={() => handleNavClick('#attend')}
              className="relative overflow-hidden group px-4 py-2 rounded-xl bg-gradient-to-r from-tableau-blue to-tableau-blue/80 hover:from-tableau-blue hover:to-accent-orange text-white font-display font-bold text-xs tracking-wide shadow-md shadow-tableau-blue/20 transition-all duration-300 cursor-pointer"
            >
              <span className="relative z-10">Register Now</span>
              <span className="absolute bottom-0 right-0 w-6 h-6 bg-white/10 rounded-full blur-sm group-hover:scale-150 transition-all"></span>
            </button>
          </div>

          {/* Mobile Right Bar controls */}
          <div className="flex xl:hidden items-center gap-2">
            {/* Dark Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg ${darkMode ? 'text-yellow-400' : 'text-gray-600'}`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Admin Mobile Toggle */}
            <button
              onClick={() => setAdminMode(!adminMode)}
              className={`p-2 rounded-lg ${
                adminMode ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/30' : darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-tableau-navy'}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className={`xl:hidden animate-fade-in border-t ${darkMode ? 'bg-tableau-navy border-white/10' : 'bg-white border-gray-100'}`}>
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.href)}
                className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${
                  darkMode ? 'text-gray-300 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-tableau-navy hover:bg-gray-100'
                }`}
              >
                {item.name}
              </button>
            ))}

            <div className="pt-4 border-t border-gray-200 dark:border-white/10 px-4 space-y-2">
              <button
                onClick={() => {
                  onSearchClick();
                  setIsOpen(false);
                }}
                className={`flex items-center gap-2 w-full text-left py-2 text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}
              >
                <Search className="w-4 h-4" />
                <span>Search Sessions / Speakers</span>
              </button>

              <button
                onClick={() => handleNavClick('#attend')}
                className="w-full text-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-tableau-blue to-accent-orange text-white font-display font-bold text-sm"
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
