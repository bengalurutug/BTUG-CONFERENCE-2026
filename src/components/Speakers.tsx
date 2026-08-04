/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Linkedin, Twitter, MessageSquare, Award, BookOpen, 
  ExternalLink, X, Compass, Clock, Camera, Upload, 
  Image as ImageIcon, Check, Loader2, Lock, Shield, ArrowLeft, RefreshCw
} from 'lucide-react';
import { Speaker, Session, SpeakerCFP } from '../types';
import { updateSpeaker } from '../lib/firebaseSync';

interface SpeakersProps {
  darkMode: boolean;
  speakers: Speaker[];
  sessions: Session[];
  cfpSubmissions: SpeakerCFP[];
}

export default function Speakers({ darkMode, speakers, sessions, cfpSubmissions }: SpeakersProps) {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [filterFeatured, setFilterFeatured] = useState<boolean>(false);

  // Speaker profile photo edit state
  const [isEditingPhoto, setIsEditingPhoto] = useState<boolean>(false);
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [verificationEmail, setVerificationEmail] = useState<string>('');
  const [verificationError, setVerificationError] = useState<string>('');
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'preset' | 'url'>('upload');
  const [error, setError] = useState<string>('');

  const presetPortraits = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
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
          setError('');
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const displayedSpeakers = filterFeatured
    ? speakers.filter(s => s.featured)
    : speakers;

  // Find all sessions for the currently selected speaker
  const speakerSessions = selectedSpeaker
    ? sessions.filter(sess => sess.speakerId === selectedSpeaker.id)
    : [];

  return (
    <section
      id="speakers"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-transparent' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl text-left">
            <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">EXPERTS</h2>
            <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Featured Global & Local Speakers
            </p>
            <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mt-4 rounded-full"></div>
            <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Meet the industry architects, Tableau Zen Masters, AI pioneers, and data leaders driving analytics in 2026.
            </p>
          </div>

          {/* Filtering Toggles */}
          <div className="flex gap-2 mt-6 md:mt-0">
            <button
              onClick={() => setFilterFeatured(false)}
              className={`px-4 py-2 rounded-xl text-xs font-mono border transition-all ${
                !filterFeatured
                  ? 'bg-tableau-blue border-tableau-blue text-white font-bold'
                  : darkMode
                  ? 'border-white/10 text-gray-300 hover:border-white/20'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              All Speakers
            </button>
            <button
              onClick={() => setFilterFeatured(true)}
              className={`px-4 py-2 rounded-xl text-xs font-mono border transition-all ${
                filterFeatured
                  ? 'bg-accent-orange border-accent-orange text-white font-bold shadow-md shadow-accent-orange/10'
                  : darkMode
                  ? 'border-white/10 text-gray-300 hover:border-white/20'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              Keynotes & Visionaries
            </button>
          </div>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedSpeakers.map((speaker, idx) => (
            <motion.div
              key={speaker.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setSelectedSpeaker(speaker)}
              className={`rounded-2xl border overflow-hidden flex flex-col justify-between group cursor-pointer transition-all duration-300 ${
                darkMode
                  ? 'glass border-white/10 hover:border-tableau-blue/30 shadow-xl glow-blue'
                  : 'bg-gray-50 border-gray-150 hover:bg-white hover:border-tableau-blue/20 hover:shadow-lg'
              }`}
            >
              {/* Profile Image & LinkedIn overlay */}
              <div className="relative aspect-square overflow-hidden bg-gray-200 dark:bg-black/10">
                <img
                  src={speaker.photoUrl}
                  alt={speaker.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Accent */}
                {speaker.featured && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-accent-orange to-red-500 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md shadow-md">
                    VISIONARY
                  </div>
                )}

                {/* LinkedIn Overlay icon */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <a
                    href={speaker.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2.5 bg-tableau-blue hover:bg-tableau-blue/80 text-white rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSpeaker(speaker);
                    }}
                    className="p-2.5 bg-white hover:bg-gray-100 text-tableau-navy rounded-full shadow-lg hover:scale-110 transition-transform"
                    title="Read Biography"
                  >
                    <BookOpen className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Speaker Info Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className={`text-base font-sans font-extrabold mb-1 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                    {speaker.name}
                  </h3>
                  <p className="text-xs text-tableau-blue font-bold font-mono tracking-tight mb-2">
                    {speaker.company}
                  </p>
                  <p className={`text-xs font-sans mb-4 min-h-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {speaker.designation}
                  </p>
                </div>

                {/* Bottom Speaker Session info & action button */}
                <div className="pt-3 border-t border-gray-100 dark:border-white/5">
                  <p className={`text-[9px] font-mono tracking-wider text-gray-400 uppercase mb-1`}>ACTIVE SESSION</p>
                  <h4
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSpeaker(speaker);
                    }}
                    className={`text-xs font-sans font-bold line-clamp-1 mb-3 cursor-pointer hover:text-tableau-blue transition-colors ${
                      darkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}
                  >
                    {speaker.sessionTitle}
                  </h4>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSpeaker(speaker);
                    }}
                    className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl border text-[10px] font-mono font-bold transition-all ${
                      darkMode
                        ? 'border-white/10 text-gray-300 bg-white/5 hover:bg-white/10 hover:border-tableau-blue/30'
                        : 'border-gray-250 text-gray-600 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <span>View Session Details & Bio</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Speaker Biography Modal */}
      {selectedSpeaker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full max-w-3xl max-h-[90vh] rounded-2xl border p-6 overflow-y-auto relative shadow-2xl ${
              darkMode ? 'bg-tableau-navy border-white/10 text-white animate-glow-blue' : 'bg-white border-gray-150 text-tableau-navy'
            }`}
          >
            {/* Close Button */}
            <button
              onClick={() => {
                setSelectedSpeaker(null);
                setIsEditingPhoto(false);
              }}
              className={`absolute top-4 right-4 p-1.5 rounded-lg border cursor-pointer transition-all ${
                darkMode ? 'border-white/10 hover:bg-white/5 text-gray-400 hover:text-white' : 'border-gray-200 hover:bg-gray-100 text-gray-500 hover:text-gray-800'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            {isEditingPhoto ? (
              /* Photo Editing Mode Container */
              <div>
                {/* Header back navigation */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-150 dark:border-white/5">
                  <button
                    onClick={() => setIsEditingPhoto(false)}
                    className={`p-1.5 rounded-lg border hover:scale-105 transition-all ${
                      darkMode ? 'border-white/10 hover:bg-white/5' : 'border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="text-left">
                    <h3 className="text-lg font-display font-extrabold">Update Profile Photo</h3>
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      For {selectedSpeaker.name}
                    </p>
                  </div>
                </div>

                {!isVerified ? (
                  /* STEP 1: Verify Identity */
                  <div className="space-y-4 max-w-md mx-auto py-4">
                    <div className="p-4 rounded-xl bg-tableau-blue/10 border border-tableau-blue/20 flex gap-3 text-left">
                      <Shield className="w-5 h-5 text-tableau-blue shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold font-mono text-tableau-blue uppercase">SPEAKER IDENTITY VERIFICATION</h4>
                        <p className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          To prevent unauthorized changes, please enter the email address you registered with.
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
                        placeholder="your.email@example.com"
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
                        💡 <strong>Testing Tip</strong>: For testing default profiles (Amit Patel, Sarah Chen, etc.), enter <strong className="text-tableau-blue">demo</strong> to bypass validation immediately!
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        const emailInput = verificationEmail.trim().toLowerCase();
                        const isDemoSpeaker = ['spk-1', 'spk-2', 'spk-3', 'spk-4', 'spk-5', 'spk-6', 'spk-7', 'spk-8'].includes(selectedSpeaker.id);
                        
                        if (isDemoSpeaker || emailInput === 'demo') {
                          setIsVerified(true);
                          return;
                        }

                        // Search in CFP submissions
                        const matchingCfp = cfpSubmissions.find(c => 
                          c.name.toLowerCase() === selectedSpeaker.name.toLowerCase()
                        );

                        if (matchingCfp && matchingCfp.email.toLowerCase() === emailInput) {
                          setIsVerified(true);
                        } else {
                          setVerificationError("The entered email doesn't match our registered records for this speaker. Try 'demo' to bypass or check your spelling.");
                        }
                      }}
                      className="w-full py-3 rounded-xl bg-tableau-blue hover:bg-tableau-blue/90 text-white text-xs font-mono font-bold transition-all shadow-md"
                    >
                      Verify Identity & Proceed
                    </button>
                  </div>
                ) : (
                  /* STEP 2: Edit photo */
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                    
                    {/* Live Preview Pane */}
                    <div className="md:col-span-4 flex flex-col items-center">
                      <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-3 font-bold">LIVE PREVIEW</h4>
                      <div className="aspect-square w-44 rounded-full overflow-hidden border-4 border-tableau-blue shadow-xl bg-gray-100 dark:bg-black/10 relative group">
                        <img
                          src={customPhotoUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'}
                          alt="Preview"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400';
                          }}
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Camera className="w-6 h-6 text-white animate-pulse" />
                        </div>
                      </div>
                      <p className={`text-[10px] text-center font-mono mt-3 uppercase tracking-tight ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        New Profile Photo
                      </p>
                    </div>

                    {/* Editor Options Pane */}
                    <div className="md:col-span-8 space-y-5 text-left flex flex-col justify-between">
                      <div>
                        {/* Method tabs */}
                        <div className="flex border-b border-gray-150 dark:border-white/5 pb-0.5 mb-4">
                          {[
                            { id: 'upload', label: 'Local Upload' },
                            { id: 'preset', label: 'Preset Avatars' },
                            { id: 'url', label: 'Web Image Link (URL)' }
                          ].map(tab => (
                            <button
                              key={tab.id}
                              onClick={() => {
                                setActiveTab(tab.id as any);
                                setError('');
                              }}
                              className={`pb-2 px-3 text-xs font-mono font-bold transition-all relative ${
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
                              {error && (
                                <p className="text-[11px] font-mono text-red-500">⚠️ {error}</p>
                              )}
                            </div>
                          )}

                          {/* PRESET AVATARS TAB */}
                          {activeTab === 'preset' && (
                            <div className="space-y-3">
                              <p className={`text-[11px] font-mono ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                Choose a beautiful, high-res professional portrait avatar:
                              </p>
                              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                {presetPortraits.map((portrait, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => {
                                      setCustomPhotoUrl(portrait);
                                      setError('');
                                    }}
                                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all hover:scale-105 active:scale-95 relative ${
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
                                      setError('');
                                    }}
                                    placeholder="https://images.unsplash.com/photo-..."
                                    className={`flex-1 text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                                      darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                                    }`}
                                  />
                                  {customPhotoUrl.startsWith('data:') && (
                                    <button
                                      onClick={() => setCustomPhotoUrl(selectedSpeaker.photoUrl)}
                                      className={`px-3 py-1.5 rounded-xl border text-[10px] font-mono font-bold hover:scale-105 transition-all ${
                                        darkMode ? 'border-white/10 hover:bg-white/5 text-gray-300' : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                                      }`}
                                    >
                                      Reset
                                    </button>
                                  )}
                                </div>
                              </div>
                              <p className={`text-[10px] font-mono leading-relaxed ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                Enter any public image link (e.g. from your corporate directory, LinkedIn, or Twitter).
                              </p>
                            </div>
                          )}

                        </div>
                      </div>

                      {/* Action Controls */}
                      <div className="pt-4 border-t border-gray-150 dark:border-white/5 flex items-center justify-end gap-3 mt-4 text-right">
                        <button
                          onClick={() => setIsEditingPhoto(false)}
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
                              setError('Please choose or upload a photo first.');
                              return;
                            }
                            setIsSaving(true);
                            try {
                              // Update speaker document in Firestore
                              await updateSpeaker(selectedSpeaker.id, { photoUrl: customPhotoUrl });
                              setSaveSuccess(true);
                              // Update selectedSpeaker reference so modal visual shifts instantly
                              setSelectedSpeaker(prev => prev ? { ...prev, photoUrl: customPhotoUrl } : null);
                              setTimeout(() => {
                                setIsEditingPhoto(false);
                                setIsSaving(false);
                                setSaveSuccess(false);
                              }, 1200);
                            } catch (err) {
                              console.error(err);
                              setError('Failed to update image. Please check connection and try again.');
                              setIsSaving(false);
                            }
                          }}
                          disabled={isSaving || saveSuccess}
                          className="relative px-5 py-2.5 bg-tableau-blue hover:bg-tableau-blue/90 text-white text-xs font-mono font-bold rounded-xl transition-all shadow-md flex items-center gap-2"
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
              </div>
            ) : (
              /* Normal Biography & Sessions Mode */
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4">
                
                {/* Photo Pane */}
                <div className="md:col-span-4 flex flex-col items-center md:items-stretch text-left">
                  <div className="aspect-square w-48 md:w-full rounded-xl overflow-hidden border-2 border-tableau-blue mb-4 shadow-lg">
                    <img
                      src={selectedSpeaker.photoUrl}
                      alt={selectedSpeaker.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Change Profile Photo trigger button */}
                  <button
                    onClick={() => {
                      setIsEditingPhoto(true);
                      setIsVerified(false);
                      setVerificationEmail('');
                      setVerificationError('');
                      setCustomPhotoUrl(selectedSpeaker.photoUrl);
                      setSaveSuccess(false);
                      setError('');
                    }}
                    className={`mb-4 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border text-xs font-mono font-bold transition-all cursor-pointer ${
                      darkMode
                        ? 'border-tableau-blue/40 text-white bg-tableau-blue/20 hover:bg-tableau-blue/30'
                        : 'border-tableau-blue/30 text-tableau-blue bg-tableau-blue/5 hover:bg-tableau-blue/10'
                    }`}
                  >
                    <Camera className="w-4 h-4 text-tableau-blue animate-pulse" />
                    <span>Change Profile Image</span>
                  </button>
                  
                  {/* Social links */}
                  <div className="flex flex-col sm:flex-row gap-2 w-full max-w-48 md:max-w-none">
                    <a
                      href={selectedSpeaker.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-tableau-blue hover:bg-tableau-blue/90 text-white text-xs font-mono font-bold transition-all shadow"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                    </a>
                    {selectedSpeaker.twitter && (
                      <a
                        href={selectedSpeaker.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 text-white text-xs font-mono font-bold transition-all shadow"
                      >
                        <Twitter className="w-3.5 h-3.5" />
                        <span>Twitter</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Bio Details Pane */}
                <div className="md:col-span-8 flex flex-col justify-between">
                  <div className="text-left">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-xl sm:text-2xl font-display font-extrabold tracking-tight">
                        {selectedSpeaker.name}
                      </h3>
                      {selectedSpeaker.featured && (
                        <span className="bg-accent-orange/15 border border-accent-orange/35 text-accent-orange text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-md tracking-wider">
                          VISIONARY
                        </span>
                      )}
                    </div>
                    
                    <p className="text-xs text-tableau-blue font-bold font-mono uppercase tracking-wider mb-4">
                      {selectedSpeaker.company} — {selectedSpeaker.designation}
                    </p>

                    {/* Biography */}
                    <div className="mb-6">
                      <h4 className="text-[10px] font-mono text-gray-400 dark:text-gray-400 uppercase tracking-widest mb-1.5 font-bold">BIOGRAPHY</h4>
                      <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {selectedSpeaker.bio}
                      </p>
                    </div>

                    {/* Sessions List */}
                    <div>
                      <h4 className="text-[10px] font-mono text-gray-400 dark:text-gray-400 uppercase tracking-widest mb-2.5 font-bold">
                        Sessions at the Conference ({speakerSessions.length})
                      </h4>
                      {speakerSessions.length > 0 ? (
                        <div className="space-y-3">
                          {speakerSessions.map((sess) => (
                            <div 
                              key={sess.id} 
                              className={`p-3.5 rounded-xl border text-left transition-all ${
                                darkMode ? 'bg-white/5 border-white/5 hover:bg-white/10' : 'bg-gray-50 border-gray-150 hover:bg-gray-100/50'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                <span className="font-mono text-[9px] text-tableau-blue font-bold flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {sess.startTime} - {sess.endTime}
                                </span>
                                <span className={`font-mono text-[9px] px-1.5 py-0.5 rounded border font-bold ${
                                  darkMode ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-white border-gray-200 text-gray-600'
                                }`}>
                                  {sess.room}
                                </span>
                              </div>
                              <h5 className={`font-sans font-extrabold text-xs mb-1 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                                {sess.isKeynote && <span className="text-accent-orange font-mono mr-1">[KEYNOTE]</span>}
                                {sess.title}
                              </h5>
                              <p className={`text-[11px] leading-relaxed line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                {sess.description}
                              </p>
                              <div className="flex gap-2 mt-2 font-mono text-[9px] text-gray-400 dark:text-gray-500">
                                <span>Track: <strong>{sess.track}</strong></span>
                                <span>•</span>
                                <span>Level: <strong>{sess.level}</strong></span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className={`p-3.5 rounded-xl border text-left ${
                          darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'
                        }`}>
                          <h5 className="font-sans font-bold text-xs text-tableau-blue mb-1">
                            {selectedSpeaker.sessionTitle}
                          </h5>
                          <p className={`text-[11px] leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            No specific session times assigned yet. Check our interactive agenda timetable.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Close modal action button */}
                  <div className="mt-8 pt-4 border-t border-gray-150 dark:border-white/5 text-right">
                    <button
                      onClick={() => setSelectedSpeaker(null)}
                      className={`text-xs font-bold px-4 py-2 border rounded-xl cursor-pointer transition-all ${
                        darkMode 
                          ? 'border-white/10 text-gray-300 hover:bg-white/5' 
                          : 'border-gray-250 text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      Close Profile
                    </button>
                  </div>
                </div>

              </div>
            )}

          </motion.div>
        </div>
      )}

    </section>
  );
}
