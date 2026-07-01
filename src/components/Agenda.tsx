/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, Filter, Clock, MapPin, User, ChevronRight, 
  Bookmark, BookmarkCheck, Award, X, Sparkles, CheckCircle2 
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
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100 dark:border-white/5">
            <Filter className="w-4 h-4 text-tableau-blue" />
            <h3 className={`text-sm font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Filter & Customize Schedule
            </h3>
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

    </section>
  );
}
