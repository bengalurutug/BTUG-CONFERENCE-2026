/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, Filter, Clock, MapPin, User, ChevronRight, 
  Bookmark, BookmarkCheck, Award, X, Sparkles, CheckCircle2,
  Printer
} from 'lucide-react';
import { Session, Speaker } from '../types';

interface AgendaProps {
  darkMode: boolean;
  sessions: Session[];
  speakers: Speaker[];
  bookmarkedSessionIds: string[];
  toggleBookmark: (id: string) => void;
}

export default function Agenda({
  darkMode,
  sessions,
  speakers,
  bookmarkedSessionIds,
  toggleBookmark,
}: AgendaProps) {
  // Print & Handout State
  const [showPrintModal, setShowPrintModal] = useState<boolean>(false);
  const [printAllSessions, setPrintAllSessions] = useState<boolean>(true);

  // Filters state
  const [selectedTrack, setSelectedTrack] = useState<string>('All');
  const [selectedRoom, setSelectedRoom] = useState<string>('All');
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [showOnlyBookmarked, setShowOnlyBookmarked] = useState<boolean>(false);
  
  // Selected Session Modal
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  // Dynamic filter lists
  const tracks = ['All', ...Array.from(new Set(sessions.map(s => s.track).filter(Boolean)))];
  const rooms = ['All', ...Array.from(new Set(sessions.map(s => s.room).filter(Boolean)))];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'];

  const filteredSessions = sessions.filter(session => {
    const matchesTrack = selectedTrack === 'All' || session.track === selectedTrack;
    const matchesRoom = selectedRoom === 'All' || session.room === selectedRoom;
    const matchesLevel = selectedLevel === 'All' || 
      session.level === selectedLevel || 
      (selectedLevel === 'Intermediate' && session.level === 'Intermediate to Advanced');
    
    let matchesSpeaker = true;
    if (selectedSpeaker !== 'All') {
      matchesSpeaker = session.speakerId === selectedSpeaker;
    }

    let matchesBookmark = true;
    if (showOnlyBookmarked) {
      matchesBookmark = bookmarkedSessionIds.includes(session.id);
    }

    return matchesTrack && matchesRoom && matchesLevel && matchesSpeaker && matchesBookmark;
  });

  const getSpeakerName = (id: string) => {
    const spk = speakers.find(s => s.id === id);
    return spk ? spk.name : '';
  };

  const getSpeakerDetails = (id: string) => {
    return speakers.find(s => s.id === id);
  };

  return (
    <section
      id="agenda"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-transparent' : 'bg-gray-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">SCHEDULE</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            Interactive Conference Agenda
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Filter sessions by tracks, rooms, speakers, or levels, and build your own personalized calendar pass!
          </p>
        </div>

        {/* Filters Panel */}
        <div className={`p-6 rounded-2xl border mb-10 ${
          darkMode ? 'glass border-white/10 glow-blue shadow-lg' : 'bg-white border-gray-150 shadow-sm'
        }`}>
          <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-gray-100 dark:border-white/5">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-tableau-blue" />
              <h3 className={`text-sm font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                Filter & Customize Schedule
              </h3>
            </div>
            
            <button
              onClick={() => setShowPrintModal(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                darkMode
                  ? 'border-white/10 text-tableau-blue bg-tableau-blue/10 hover:bg-tableau-blue/20'
                  : 'border-tableau-blue/30 text-tableau-blue bg-tableau-blue/5 hover:bg-tableau-blue/10'
              }`}
              title="Open print-friendly schedule handout"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print Schedule</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Track Filter */}
            <div>
              <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                TRACK
              </label>
              <select
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value)}
                className={`w-full text-xs p-2 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                  darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                }`}
              >
                {tracks.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Room Filter */}
            <div>
              <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                ROOM
              </label>
              <select
                value={selectedRoom}
                onChange={(e) => setSelectedRoom(e.target.value)}
                className={`w-full text-xs p-2 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                  darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                }`}
              >
                {rooms.map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            {/* Speaker Filter */}
            <div>
              <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                SPEAKER
              </label>
              <select
                value={selectedSpeaker}
                onChange={(e) => setSelectedSpeaker(e.target.value)}
                className={`w-full text-xs p-2 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                  darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                }`}
              >
                <option value="All">All Speakers</option>
                {speakers.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.company.split('&')[0]})</option>
                ))}
              </select>
            </div>

            {/* Level Filter */}
            <div>
              <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                SKILL LEVEL
              </label>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className={`w-full text-xs p-2 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                  darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                }`}
              >
                {levels.map(l => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

            {/* Bookmark Switch */}
            <div className="flex flex-col justify-end">
              <button
                onClick={() => setShowOnlyBookmarked(!showOnlyBookmarked)}
                className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl border text-xs font-bold transition-all ${
                  showOnlyBookmarked
                    ? 'bg-tableau-blue/20 border-tableau-blue text-tableau-blue font-bold shadow-sm'
                    : darkMode
                    ? 'border-white/10 text-gray-300 bg-white/5 hover:border-white/25 hover:bg-white/10'
                    : 'border-gray-250 text-gray-600 bg-gray-50 hover:border-gray-300 hover:bg-gray-100'
                }`}
              >
                {showOnlyBookmarked ? (
                  <>
                    <BookmarkCheck className="w-4 h-4 text-tableau-blue" />
                    <span>My Bookmarks ON</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4 text-gray-400" />
                    <span>Show My Bookmarks</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Sessions Timeline List */}
        <div className="space-y-6 relative before:absolute before:left-4 sm:before:left-32 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-tableau-blue before:to-accent-orange/40">
          
          {filteredSessions.length === 0 ? (
            <div className="p-12 text-center rounded-2xl border border-dashed border-gray-200 dark:border-white/10">
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                No sessions found matching your criteria. Try adjusting your filters.
              </p>
            </div>
          ) : (
            filteredSessions.map((session, idx) => {
              const isBookmarked = bookmarkedSessionIds.includes(session.id);
              const sessionSpeaker = getSpeakerDetails(session.speakerId);

              return (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.4) }}
                  className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 relative pl-10 sm:pl-0"
                >
                  
                  {/* Timeline Node & Time */}
                  <div className="sm:w-24 flex-shrink-0 flex sm:flex-col items-start sm:items-end sm:text-right pt-1.5">
                    {/* Time */}
                    <div className="flex items-center gap-1 text-xs font-mono font-bold text-gradient-primary">
                      <Clock className="w-3.5 h-3.5 text-tableau-blue sm:hidden" />
                      <span>{session.startTime.split(' ')[0]}</span>
                      <span className="text-[10px] text-gray-400">{session.startTime.split(' ')[1]}</span>
                    </div>
                    <div className={`hidden sm:block text-[10px] font-mono mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {session.endTime}
                    </div>

                    {/* Interactive Node Marker */}
                    <div className={`absolute left-3 sm:left-31.5 top-2.5 w-2.5 h-2.5 rounded-full border-2 transition-all ${
                      session.isKeynote 
                        ? 'bg-accent-orange border-accent-orange w-3.5 h-3.5 left-2.5 sm:left-31' 
                        : isBookmarked 
                        ? 'bg-tableau-blue border-tableau-blue' 
                        : 'bg-white border-tableau-blue dark:bg-tableau-navy'
                    }`}></div>
                  </div>

                  {/* Main Session Card */}
                  <div
                    className={`flex-1 p-5 rounded-2xl border transition-all relative group flex flex-col justify-between ${
                      session.isKeynote
                        ? darkMode
                          ? 'glass bg-gradient-to-r from-tableau-blue/20 to-[#0B1F33]/40 border-tableau-blue/40 shadow-lg glow-blue'
                          : 'bg-gradient-to-r from-tableau-blue/10 to-gray-50 border-tableau-blue/25 shadow-md'
                        : darkMode
                        ? 'glass border-white/10 hover:border-tableau-blue/30 shadow-md glow-blue'
                        : 'bg-white border-gray-150 hover:border-tableau-blue/25 hover:shadow-lg'
                    }`}
                  >
                    <div>
                      {/* Top metadata tags & Bookmarking */}
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex flex-wrap gap-1.5">
                          {session.isKeynote && (
                            <span className="bg-accent-orange/10 border border-accent-orange/30 text-accent-orange text-[9px] font-mono font-bold px-2 py-0.5 rounded-md">
                              KEYNOTE
                            </span>
                          )}
                          <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md ${
                            darkMode ? 'bg-white/5 text-gray-300' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {session.track}
                          </span>
                        </div>

                        {/* Bookmark Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(session.id);
                          }}
                          className={`p-1.5 rounded-lg border transition-all ${
                            isBookmarked
                              ? 'bg-tableau-blue/15 border-tableau-blue/40 text-tableau-blue'
                              : darkMode
                              ? 'border-white/5 text-gray-500 hover:text-white hover:bg-white/5'
                              : 'border-gray-200 text-gray-400 hover:text-tableau-navy hover:bg-gray-50'
                          }`}
                          title={isBookmarked ? 'Remove from My Agenda' : 'Add to My Agenda'}
                        >
                          <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-tableau-blue' : ''}`} />
                        </button>
                      </div>

                      {/* Session Title */}
                      <h3
                        onClick={() => setSelectedSession(session)}
                        className={`text-sm sm:text-base font-sans font-extrabold mb-2 cursor-pointer transition-all ${
                          session.isKeynote 
                            ? 'text-gradient-primary text-base sm:text-lg' 
                            : 'hover:text-tableau-blue'
                        } ${darkMode ? 'text-white' : 'text-tableau-navy'}`}
                      >
                        {session.title}
                      </h3>

                      {/* Brief Excerpt */}
                      <p className={`text-xs font-sans line-clamp-2 leading-relaxed mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {session.description}
                      </p>
                    </div>

                    {/* Bottom Metadata & Speaker info */}
                    <div className="pt-3 border-t border-gray-100 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      
                      {/* Speaker Badge */}
                      {sessionSpeaker ? (
                        <div className="flex items-center gap-2">
                          <img
                            src={sessionSpeaker.photoUrl}
                            alt={sessionSpeaker.name}
                            className="w-6 h-6 rounded-full object-cover border border-tableau-blue"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className={`text-[10px] font-bold ${darkMode ? 'text-gray-200' : 'text-tableau-navy'}`}>
                              {sessionSpeaker.name}
                            </p>
                            <p className="text-[9px] text-gray-400">
                              {sessionSpeaker.designation.split('&')[0]} at {sessionSpeaker.company.split('&')[0]}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-gray-400 text-[10px] font-mono">
                          <User className="w-3.5 h-3.5" />
                          <span>Community Facilitator</span>
                        </div>
                      )}

                      {/* Room & Level info */}
                      <div className="flex items-center gap-3 text-[10px] font-mono text-gray-400">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-tableau-blue" />
                          <span>{session.room}</span>
                        </span>
                        <span>•</span>
                        <span>Level: {session.level}</span>
                      </div>
                    </div>

                  </div>

                </motion.div>
              );
            })
          )}
        </div>

      </div>

      {/* Session Detail Modal */}
      {selectedSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full max-w-2xl rounded-2xl border p-6 overflow-hidden relative shadow-2xl ${
              darkMode ? 'bg-tableau-navy border-white/10 text-white' : 'bg-white border-gray-150 text-tableau-navy'
            }`}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedSession(null)}
              className={`absolute top-4 right-4 p-1.5 rounded-lg border ${
                darkMode ? 'border-white/10 hover:bg-white/5' : 'border-gray-200 hover:bg-gray-100'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Heading */}
            <div className="mb-4">
              <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md mr-2 ${
                darkMode ? 'bg-white/5 text-gray-300' : 'bg-gray-100 text-gray-600'
              }`}>
                {selectedSession.track}
              </span>
              <span className="text-[9px] font-mono text-gray-400">Level: {selectedSession.level}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-display font-bold tracking-tight mb-3">
              {selectedSession.title}
            </h3>

            {/* Time / Location */}
            <div className="flex flex-wrap gap-4 text-xs font-mono text-tableau-blue mb-4 pb-4 border-b border-gray-100 dark:border-white/5">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{selectedSession.startTime} - {selectedSession.endTime}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{selectedSession.room}</span>
              </span>
            </div>

            {/* Session Description */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">ABOUT THE SESSION</h4>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {selectedSession.description}
              </p>
            </div>

            {/* Assigned Speaker Detail */}
            {getSpeakerDetails(selectedSession.speakerId) && (
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">SPEAKER</h4>
                <div className={`p-4 rounded-xl border flex flex-col sm:flex-row gap-4 items-start sm:items-center ${
                  darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-100'
                }`}>
                  <img
                    src={getSpeakerDetails(selectedSession.speakerId)?.photoUrl}
                    alt={getSpeakerDetails(selectedSession.speakerId)?.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-tableau-blue"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-sans font-bold text-sm">
                      {getSpeakerDetails(selectedSession.speakerId)?.name}
                    </h5>
                    <p className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {getSpeakerDetails(selectedSession.speakerId)?.designation}
                    </p>
                    <p className="text-[10px] text-tableau-blue font-semibold mt-0.5">
                      {getSpeakerDetails(selectedSession.speakerId)?.company}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-white/5 flex justify-between items-center">
              <button
                onClick={() => {
                  toggleBookmark(selectedSession.id);
                }}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl border transition-all ${
                  bookmarkedSessionIds.includes(selectedSession.id)
                    ? 'bg-tableau-blue/20 border-tableau-blue text-tableau-blue'
                    : 'bg-tableau-blue hover:bg-tableau-blue/80 text-white'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>
                  {bookmarkedSessionIds.includes(selectedSession.id) ? 'Bookmarked' : 'Add to My Agenda'}
                </span>
              </button>
              <button
                onClick={() => setSelectedSession(null)}
                className={`text-xs font-medium px-4 py-2 border rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 ${
                  darkMode ? 'border-white/10 text-gray-300' : 'border-gray-200 text-gray-500'
                }`}
              >
                Close
              </button>
            </div>

          </motion.div>
        </div>
      )}

      {/* Printable Schedule Modal Overlay */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in no-print">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full max-w-4xl max-h-[90vh] rounded-2xl border flex flex-col overflow-hidden relative shadow-2xl ${
              darkMode ? 'bg-[#0b1f33] border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
            }`}
          >
            {/* Modal Header */}
            <div className={`p-4 sm:p-5 border-b flex items-center justify-between ${
              darkMode ? 'border-white/10' : 'border-gray-150'
            }`}>
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-tableau-blue" />
                <div>
                  <h3 className="font-display font-bold text-base">Print Schedule Handout</h3>
                  <p className="text-[10px] text-gray-400 font-sans">Configure and print a clean, high-density timetable</p>
                </div>
              </div>
              
              <button
                onClick={() => setShowPrintModal(false)}
                className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                  darkMode ? 'border-white/10 hover:bg-white/5 text-gray-400 hover:text-white' : 'border-gray-200 hover:bg-gray-100 text-gray-500 hover:text-gray-800'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Print Mode Selector Bar */}
            <div className={`px-5 py-3 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
              darkMode ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-150'
            }`}>
              <div className="flex items-center gap-4">
                <span className="font-bold text-gray-400 uppercase tracking-wider text-[10px] font-mono">Scope:</span>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="printScope"
                    checked={printAllSessions}
                    onChange={() => setPrintAllSessions(true)}
                    className="accent-tableau-blue"
                  />
                  <span>Full Schedule ({sessions.length} items)</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="printScope"
                    checked={!printAllSessions}
                    onChange={() => setPrintAllSessions(false)}
                    className="accent-tableau-blue"
                  />
                  <span>Filtered Schedule ({filteredSessions.length} items)</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="bg-tableau-blue hover:bg-tableau-blue/90 text-white font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md cursor-pointer text-xs"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>

            {/* Scrollable Handout Preview Container */}
            <div className={`p-6 overflow-y-auto flex-1 ${
              darkMode ? 'bg-gray-900/40' : 'bg-gray-100/50'
            }`}>
              {/* Paper Handout Layout (Always Light Theme for accurate print visualization) */}
              <div 
                id="printable-schedule"
                className="mx-auto max-w-2xl bg-white text-black p-8 shadow-lg border border-gray-300 rounded-sm font-sans"
                style={{ minHeight: '297mm', color: 'black', backgroundColor: 'white' }}
              >
                {/* Print Styles Injected */}
                <style>{`
                  @media print {
                    /* Hide everything except the printable div */
                    body * {
                      visibility: hidden !important;
                    }
                    #printable-schedule, #printable-schedule * {
                      visibility: visible !important;
                    }
                    #printable-schedule {
                      position: absolute !important;
                      left: 0 !important;
                      top: 0 !important;
                      width: 100% !important;
                      margin: 0 !important;
                      padding: 1.5cm !important;
                      box-shadow: none !important;
                      border: none !important;
                      background-color: white !important;
                      color: black !important;
                    }
                    .no-print {
                      display: none !important;
                    }
                    tr {
                      page-break-inside: avoid !important;
                    }
                  }
                `}</style>

                {/* Handout Header */}
                <div className="text-center border-b-2 border-double border-gray-800 pb-4 mb-6">
                  <h1 className="text-xl font-extrabold tracking-tight text-gray-900 uppercase">
                    Bengaluru Tableau User Group (BTUG)
                  </h1>
                  <h2 className="text-base font-bold tracking-normal text-tableau-blue uppercase mt-1">
                    BTUG Conference 2026 — Schedule Handout
                  </h2>
                  <div className="flex justify-center gap-4 text-xs font-mono text-gray-600 mt-2">
                    <span><strong>Date:</strong> Friday, August 28, 2026</span>
                    <span>•</span>
                    <span><strong>Venue:</strong> ITC Gardenia, Bengaluru</span>
                    <span>•</span>
                    <span><strong>Time:</strong> 10:00 AM - 5:00 PM IST</span>
                  </div>
                  {!printAllSessions && (
                    <div className="mt-2 inline-block bg-gray-100 text-[10px] font-mono text-gray-700 px-2 py-0.5 rounded border border-gray-200">
                      FILTERED VIEW ({filteredSessions.length} of {sessions.length} sessions)
                    </div>
                  )}
                </div>

                {/* Handout Content (Table) */}
                {(printAllSessions ? sessions : filteredSessions).length === 0 ? (
                  <div className="py-12 text-center text-sm text-gray-500 italic">
                    No sessions in this scope. Adjust your filters or select "Full Schedule".
                  </div>
                ) : (
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b-2 border-gray-800 text-[10px] font-mono uppercase text-gray-700">
                        <th className="py-2.5 pr-4 w-28">Time Slot</th>
                        <th className="py-2.5 pr-4">Session Details</th>
                        <th className="py-2.5 pr-4 w-44">Speaker / Facilitator</th>
                        <th className="py-2.5 w-24">Location</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(printAllSessions ? sessions : filteredSessions)
                        .slice()
                        .sort((a, b) => {
                          const timeToNum = (tStr: string) => {
                            const [time, modifier] = tStr.split(' ');
                            let [hours, minutes] = time.split(':').map(Number);
                            if (modifier === 'PM' && hours !== 12) hours += 12;
                            if (modifier === 'AM' && hours === 12) hours = 0;
                            return hours * 60 + minutes;
                          };
                          return timeToNum(a.startTime) - timeToNum(b.startTime);
                        })
                        .map((sess) => {
                          const spk = getSpeakerDetails(sess.speakerId);
                          return (
                            <tr key={sess.id} className="border-b border-gray-200 hover:bg-gray-50/50 print-avoid-break">
                              <td className="py-3.5 pr-4 font-mono align-top text-gray-900">
                                <div className="font-bold">{sess.startTime}</div>
                                <div className="text-[10px] text-gray-500">{sess.endTime}</div>
                              </td>
                              <td className="py-3.5 pr-4 align-top">
                                <div className="font-bold text-gray-900 text-sm leading-snug">
                                  {sess.isKeynote && <span className="text-accent-orange font-bold mr-1">[KEYNOTE]</span>}
                                  {sess.title}
                                </div>
                                <div className="text-gray-600 mt-1 leading-relaxed text-[11px]">
                                  {sess.description}
                                </div>
                                <div className="flex gap-2 mt-1.5 font-mono text-[9px] text-gray-500">
                                  <span>Track: <strong>{sess.track}</strong></span>
                                  <span>•</span>
                                  <span>Level: <strong>{sess.level}</strong></span>
                                </div>
                              </td>
                              <td className="py-3.5 pr-4 align-top">
                                {spk ? (
                                  <div>
                                    <div className="font-bold text-gray-900">{spk.name}</div>
                                    <div className="text-gray-600 text-[10px] leading-tight mt-0.5">{spk.designation}</div>
                                    <div className="text-tableau-blue font-semibold text-[9px] mt-0.5">{spk.company}</div>
                                  </div>
                                ) : (
                                  <span className="text-gray-500 italic font-mono text-[10px]">Community Session</span>
                                )}
                              </td>
                              <td className="py-3.5 align-top font-mono text-gray-700">
                                <span className="bg-gray-100 text-gray-800 px-1.5 py-0.5 rounded text-[10px] border border-gray-200 font-bold">
                                  {sess.room}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                )}

                {/* Handout Footer */}
                <div className="mt-8 pt-4 border-t border-gray-300 text-center text-[10px] text-gray-500 font-mono">
                  <p>Bengaluru Tableau User Group (BTUG) Conference 2026 | official handout</p>
                  <p className="mt-0.5">Please check the live interactive dashboard for updates and room changes. Keep data-ing!</p>
                </div>
              </div>
            </div>

            {/* Modal Footer (No-Print) */}
            <div className={`p-4 border-t flex justify-between items-center no-print ${
              darkMode ? 'border-white/10 bg-white/5' : 'border-gray-150 bg-gray-50'
            }`}>
              <span className="text-[10px] font-mono text-gray-400">
                💡 Hint: Set layout to "Portrait" and enable "Background graphics" in print options.
              </span>
              <button
                onClick={() => setShowPrintModal(false)}
                className={`text-xs font-bold px-4 py-2 border rounded-xl cursor-pointer transition-colors ${
                  darkMode ? 'border-white/10 text-gray-300 hover:bg-white/5' : 'border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                Close Preview
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </section>
  );
}
