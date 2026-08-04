/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X, Calendar, User, ArrowRight, Award } from 'lucide-react';

// Import Types
import { Speaker, Session, Sponsor, Volunteer, VolunteerApplication, SpeakerCFP, Registration, BlogPost, CommunityMedia } from './types';

// Import Seed Data
import { 
  SPEAKERS_DATA, 
  SESSIONS_DATA, 
  SPONSORS_DATA, 
  VOLUNTEERS_DATA, 
  RESOURCES_DATA, 
  BLOG_DATA, 
  FAQS_DATA,
  COMMUNITY_MEDIA_DATA
} from './data';

// Import Firebase
import { auth, googleProvider } from './lib/firebase';
import { signInWithPopup, signOut } from 'firebase/auth';
import { 
  syncCollection, 
  addRegistration, deleteRegistration, 
  addCFPSubmission, 
  addVolunteerApplication, 
  addSpeaker, deleteSpeaker, 
  addSession, deleteSession, 
  addSponsor, deleteSponsor, 
  addVolunteer, deleteVolunteer, 
  addBlog, deleteBlog,
  addCommunityMedia, deleteCommunityMedia, updateCommunityMedia,
  addNewsletterSubscription
} from './lib/firebaseSync';

// Import Components
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Attend from './components/Attend';
import Tracks from './components/Tracks';
import Agenda from './components/Agenda';
import Speakers from './components/Speakers';
import Volunteers from './components/Volunteers';
import CFPSection from './components/CFPSection';
import Sponsors from './components/Sponsors';
import VenueSection from './components/VenueSection';
import CommunitySection from './components/CommunitySection';
import ResourcesSection from './components/ResourcesSection';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import AdminPortal from './components/AdminPortal';
import BlogSection from './components/BlogSection';
import SitemapModal from './components/SitemapModal';

export default function App() {
  // Theme State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('btug-darkMode');
    // Default to true for the world-class dark tech look requested, but support light mode
    return saved !== null ? saved === 'true' : true;
  });

  // Toggle Admin Portal view
  const [adminMode, setAdminMode] = useState<boolean>(false);

  // Search Modal overlay state
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Sitemap Modal overlay state
  const [isSitemapOpen, setIsSitemapOpen] = useState<boolean>(false);

  // ----------------------------------------------------
  // Core Persistent State Lists (Synced with Firebase)
  // ----------------------------------------------------
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Speakers
  const [speakers, setSpeakers] = useState<Speaker[]>(SPEAKERS_DATA);

  // Sessions Agenda
  const [sessions, setSessions] = useState<Session[]>(SESSIONS_DATA);

  // Sponsors
  const [sponsors, setSponsors] = useState<Sponsor[]>(SPONSORS_DATA);

  // Volunteers Squad (approved list)
  const [volunteers, setVolunteers] = useState<Volunteer[]>(VOLUNTEERS_DATA);

  // Blog Posts
  const [blogs, setBlogs] = useState<BlogPost[]>(BLOG_DATA);

  // Registered Delegates
  const [registrations, setRegistrations] = useState<Registration[]>([]);

  // Community Uploaded Media (Images and Videos)
  const [communityMedia, setCommunityMedia] = useState<CommunityMedia[]>(COMMUNITY_MEDIA_DATA);

  // CFP abstracts submissions
  const [cfpSubmissions, setCfpSubmissions] = useState<SpeakerCFP[]>([]);

  // Volunteer digital applications
  const [volunteerApplications, setVolunteerApplications] = useState<VolunteerApplication[]>([]);

  // Bookmarked / Saved Agenda Sessions IDs
  const [bookmarkedSessionIds, setBookmarkedSessionIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('btug-bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Listen to Firebase Collections in Real-time
  useEffect(() => {
    const unsubSpeakers = syncCollection<Speaker>('speakers', setSpeakers, SPEAKERS_DATA);
    const unsubSessions = syncCollection<Session>('sessions', setSessions, SESSIONS_DATA);
    const unsubSponsors = syncCollection<Sponsor>('sponsors', setSponsors, SPONSORS_DATA);
    const unsubVolunteers = syncCollection<Volunteer>('volunteers', setVolunteers, VOLUNTEERS_DATA);
    const unsubBlogs = syncCollection<BlogPost>('blogs', setBlogs, BLOG_DATA);
    const unsubRegistrations = syncCollection<Registration>('registrations', setRegistrations, []);
    const unsubCFP = syncCollection<SpeakerCFP>('cfpSubmissions', setCfpSubmissions, []);
    const unsubVolunteerApps = syncCollection<VolunteerApplication>('volunteerApplications', setVolunteerApplications, []);
    const unsubCommunityMedia = syncCollection<CommunityMedia>('communityMedia', setCommunityMedia, COMMUNITY_MEDIA_DATA);

    return () => {
      unsubSpeakers();
      unsubSessions();
      unsubSponsors();
      unsubVolunteers();
      unsubBlogs();
      unsubRegistrations();
      unsubCFP();
      unsubVolunteerApps();
      unsubCommunityMedia();
    };
  }, []);

  // Synchronize Dark Mode & Bookmarks with LocalStorage
  useEffect(() => {
    localStorage.setItem('btug-darkMode', darkMode.toString());
    // Apply class to body for Tailwind theming
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('btug-bookmarks', JSON.stringify(bookmarkedSessionIds));
  }, [bookmarkedSessionIds]);

  // Handle initial page load route path or hash scrolling for SEO URLs (e.g. /about, /agenda)
  useEffect(() => {
    const rawPath = window.location.pathname.replace(/^\//, '').trim();
    const rawHash = window.location.hash.replace(/^#/, '').trim();
    const targetSection = rawHash || rawPath;

    if (targetSection) {
      setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    }
  }, []);

  // Generic diff sync function to Firestore
  const syncToFirestore = async <T extends { id: string }>(
    collectionName: string,
    currentList: T[],
    newList: T[],
    addFn: (item: T) => Promise<void>,
    deleteFn: (id: string) => Promise<void>
  ) => {
    try {
      if (newList.length < currentList.length) {
        const deleted = currentList.filter(item => !newList.some(n => n.id === item.id));
        for (const item of deleted) {
          await deleteFn(item.id);
        }
      } else {
        for (const item of newList) {
          const old = currentList.find(o => o.id === item.id);
          if (!old || JSON.stringify(old) !== JSON.stringify(item)) {
            await addFn(item);
          }
        }
      }
    } catch (err) {
      console.error(`Failed to sync changes to Firestore for ${collectionName}:`, err);
    }
  };

  const handleUpdateSpeakers = (newSpeakers: Speaker[]) => {
    syncToFirestore('speakers', speakers, newSpeakers, addSpeaker, deleteSpeaker);
  };

  const handleUpdateSessions = (newSessions: Session[]) => {
    syncToFirestore('sessions', sessions, newSessions, addSession, deleteSession);
  };

  const handleUpdateSponsors = (newSponsors: Sponsor[]) => {
    syncToFirestore('sponsors', sponsors, newSponsors, addSponsor, deleteSponsor);
  };

  const handleUpdateVolunteers = (newVolunteers: Volunteer[]) => {
    syncToFirestore('volunteers', volunteers, newVolunteers, addVolunteer, deleteVolunteer);
  };

  const handleUpdateBlogs = (newBlogs: BlogPost[]) => {
    syncToFirestore('blogs', blogs, newBlogs, addBlog, deleteBlog);
  };

  const handleUpdateRegistrations = (newRegistrations: Registration[]) => {
    syncToFirestore('registrations', registrations, newRegistrations, addRegistration, deleteRegistration);
  };

  const handleUpdateCFPSubmissions = (newCFP: SpeakerCFP[]) => {
    syncToFirestore('cfpSubmissions', cfpSubmissions, newCFP, addCFPSubmission, async () => {});
  };

  const handleUpdateVolunteerApplications = (newApps: VolunteerApplication[]) => {
    syncToFirestore('volunteerApplications', volunteerApplications, newApps, addVolunteerApplication, async () => {});
  };

  // ----------------------------------------------------
  // Action handlers
  // ----------------------------------------------------

  // Toggle saving a session block
  const toggleBookmark = (id: string) => {
    setBookmarkedSessionIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Add new Delegate registration
  const handleAddRegistration = async (reg: Registration) => {
    await addRegistration(reg);
  };

  // Add new CFP submission abstract
  const handleAddCFP = async (cfp: SpeakerCFP) => {
    await addCFPSubmission(cfp);
    
    // Auto-promote to live Speakers list so users see real-time registrants
    const speakerId = `spk-${Date.now()}`;
    const newSpeaker: Speaker = {
      id: speakerId,
      name: cfp.name,
      company: cfp.company || 'Independent Expert',
      designation: cfp.jobTitle || 'Speaker',
      sessionTitle: cfp.sessionTitle,
      bio: cfp.bio || 'No biography details provided.',
      photoUrl: cfp.photoUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
      linkedin: cfp.linkedin || 'https://linkedin.com',
      twitter: cfp.twitter || '',
      featured: false
    };
    await addSpeaker(newSpeaker);

    // Auto-schedule session block for the new speaker
    const newSession: Session = {
      id: `sess-${Date.now()}`,
      title: cfp.sessionTitle,
      description: cfp.sessionDescription || 'No description provided.',
      startTime: '03:15 PM',
      endTime: '04:00 PM',
      track: cfp.track || 'Tableau Desktop',
      room: 'Hall C (Next-Gen BI)',
      speakerId: speakerId,
      level: (cfp.level || 'Intermediate') as any
    };
    await addSession(newSession);
  };

  // Add new Volunteer Application
  const handleAddVolunteerApplication = async (app: VolunteerApplication) => {
    await addVolunteerApplication(app);
  };

  // Global smooth navigation scroller helper
  const handleNavigate = (sectionId: string) => {
    setAdminMode(false);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  // Search Results matcher computations
  const matchedSessions = useMemo(() => {
    if (!searchQuery) return [];
    return sessions.filter(s => 
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.track.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, sessions]);

  const matchedSpeakers = useMemo(() => {
    if (!searchQuery) return [];
    return speakers.filter(s =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.bio.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, speakers]);

  return (
    <div className={`min-h-screen relative font-sans transition-colors duration-500 overflow-x-hidden ${darkMode ? 'bg-immersive text-white' : 'bg-slate-50 text-tableau-navy'}`}>
      
      {/* Particle Decor */}
      {darkMode && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="data-dot" style={{ top: '15%', left: '10%' }}></div>
          <div className="data-dot" style={{ top: '40%', left: '85%' }}></div>
          <div className="data-dot" style={{ top: '65%', left: '18%' }}></div>
          <div className="data-dot" style={{ top: '85%', left: '78%' }}></div>
          <div className="data-dot" style={{ top: '25%', left: '92%' }}></div>
          <div className="absolute top-[10%] left-[5%] w-80 h-80 rounded-full bg-tableau-blue/5 blur-[120px]"></div>
          <div className="absolute bottom-[30%] right-[5%] w-[450px] h-[450px] rounded-full bg-accent-orange/5 blur-[140px]"></div>
          <div className="absolute top-[60%] left-[50%] w-96 h-96 rounded-full bg-tableau-blue/3 blur-[130px]"></div>
        </div>
      )}

      {/* 1. Global Navigation Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        adminMode={adminMode}
        setAdminMode={setAdminMode}
        onSearchClick={() => setIsSearchOpen(true)}
        registeredCount={registrations.length}
      />

      {/* Main Container Workspace */}
      <div className="pt-16 sm:pt-20">
        
        {/* Router: If Admin Portal active, intercept layout to show Organizer Dashboard */}
        <AnimatePresence mode="wait">
          {adminMode ? (
            <motion.div
              key="admin-workspace"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <AdminPortal
                darkMode={darkMode}
                speakers={speakers}
                sessions={sessions}
                sponsors={sponsors}
                volunteers={volunteers}
                volunteerApplications={volunteerApplications}
                cfpSubmissions={cfpSubmissions}
                registrations={registrations}
                blogs={blogs}
                onUpdateSpeakers={handleUpdateSpeakers}
                onUpdateSessions={handleUpdateSessions}
                onUpdateSponsors={handleUpdateSponsors}
                onUpdateVolunteers={handleUpdateVolunteers}
                onUpdateVolunteerApplications={handleUpdateVolunteerApplications}
                onUpdateCFPSubmissions={handleUpdateCFPSubmissions}
                onUpdateRegistrations={handleUpdateRegistrations}
                onUpdateBlogs={handleUpdateBlogs}
              />
            </motion.div>
          ) : (
            // Standard User Website View Layout
            <motion.div
              key="website-workspace"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-0"
            >
              {/* Hero Centering with Canvas Particle network background */}
              <Hero darkMode={darkMode} onNavigate={handleNavigate} />
              
              {/* Animated Counters Bento Grid */}
              <Stats darkMode={darkMode} />
              
              {/* Mission Statement and Values */}
              <About darkMode={darkMode} />
              
              {/* Learning paths tracks */}
              <Tracks darkMode={darkMode} />
              
              {/* Dynamic breakable Breakout Agenda timeline */}
              <Agenda
                darkMode={darkMode}
                sessions={sessions}
                speakers={speakers}
                bookmarkedSessionIds={bookmarkedSessionIds}
                toggleBookmark={toggleBookmark}
              />
              
              {/* Keynotes speakers list */}
              <Speakers 
                darkMode={darkMode} 
                speakers={speakers} 
                sessions={sessions} 
                cfpSubmissions={cfpSubmissions}
              />
              
              {/* Volunteer squad vertical timeline & apply form */}
              <Volunteers
                darkMode={darkMode}
                volunteers={volunteers}
                onAddApplication={handleAddVolunteerApplication}
                volunteerApplications={volunteerApplications}
              />

              {/* Call for Speakers CFP milestones & abstract submit form */}
              <CFPSection
                darkMode={darkMode}
                onAddCFP={handleAddCFP}
                faqs={FAQS_DATA}
              />

              {/* Interactive Conference Passes Pricing & Registration Wizard */}
              <Attend
                darkMode={darkMode}
                onAddRegistration={handleAddRegistration}
                onAddCFP={handleAddCFP}
                onAddVolunteerApplication={handleAddVolunteerApplication}
              />

              {/* Real Google Map coordinator & floor specs layout */}
              <VenueSection darkMode={darkMode} />

              {/* Bevy Meetups Local Community Programs */}
              <CommunitySection darkMode={darkMode} />

              {/* Technical Workbooks & Datasets Downloads Hub */}
              <ResourcesSection 
                darkMode={darkMode} 
                resourcesList={RESOURCES_DATA} 
                communityMedia={communityMedia}
                onAddMedia={addCommunityMedia}
                onLikeMedia={async (id, likes) => {
                  await updateCommunityMedia(id, { likes });
                }}
              />

              {/* Speakers and volunteers publications articles */}
              <BlogSection darkMode={darkMode} blogs={blogs} />

              {/* Responsive Masonry Photo moments */}
              <Gallery 
                darkMode={darkMode} 
                communityMedia={communityMedia}
                onAddMedia={addCommunityMedia}
                onLikeMedia={async (id, likes) => {
                  await updateCommunityMedia(id, { likes });
                }}
              />

              {/* Star reviews Carousel and feedback compiler */}
              <Testimonials darkMode={darkMode} />

              {/* Email capture subscribe form */}
              <Newsletter darkMode={darkMode} onSubscribe={addNewsletterSubscription} />
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Elegant Footer directory */}
      <Footer darkMode={darkMode} onNavigate={handleNavigate} onOpenSitemap={() => setIsSitemapOpen(true)} />

      {/* Interactive Sitemap Modal */}
      <SitemapModal
        isOpen={isSitemapOpen}
        onClose={() => setIsSitemapOpen(false)}
        darkMode={darkMode}
        onNavigate={handleNavigate}
      />

      {/* 2. Full-Screen Search Modal Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-55 flex items-start justify-center p-4 bg-black/85 backdrop-blur-md pt-24">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className={`max-w-2xl w-full rounded-2xl border shadow-2xl overflow-hidden text-left ${
                darkMode ? 'bg-tableau-navy border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
              }`}
            >
              
              {/* Search bar Header */}
              <div className="p-4 border-b border-gray-150 dark:border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 flex-1">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search session topics, speaker bio, tracks..."
                    className="w-full text-sm focus:outline-none bg-transparent"
                  />
                </div>
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable results panel */}
              <div className="max-h-[60vh] overflow-y-auto p-5 space-y-6">
                {!searchQuery ? (
                  <p className="text-xs text-gray-400 text-center font-mono py-8">
                    Type keywords above to begin live searching...
                  </p>
                ) : (
                  <>
                    {/* Matching Breakout sessions */}
                    <div>
                      <h4 className="text-[10px] font-mono text-tableau-blue font-bold tracking-wider uppercase mb-3">
                        Matching breakout sessions ({matchedSessions.length})
                      </h4>
                      {matchedSessions.length === 0 ? (
                        <p className="text-xs text-gray-400">No session matching "{searchQuery}"</p>
                      ) : (
                        <div className="space-y-3">
                          {matchedSessions.map(sess => (
                            <button
                              key={sess.id}
                              onClick={() => {
                                setIsSearchOpen(false);
                                setSearchQuery('');
                                handleNavigate('agenda');
                              }}
                              className={`w-full p-3 rounded-xl border text-left flex justify-between items-center transition-all cursor-pointer ${
                                darkMode ? 'bg-white/3 border-white/5 hover:border-white/15' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                              }`}
                            >
                              <div>
                                <h5 className="text-xs font-sans font-bold">{sess.title}</h5>
                                <p className="text-[10px] text-gray-400 font-mono mt-0.5">
                                  Track: {sess.track} • Room: {sess.room}
                                </p>
                              </div>
                              <ArrowRight className="w-4 h-4 text-tableau-blue flex-shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Matching Presenters */}
                    <div>
                      <h4 className="text-[10px] font-mono text-accent-orange font-bold tracking-wider uppercase mb-3">
                        Matching keynotes speakers ({matchedSpeakers.length})
                      </h4>
                      {matchedSpeakers.length === 0 ? (
                        <p className="text-xs text-gray-400">No speaker matching "{searchQuery}"</p>
                      ) : (
                        <div className="space-y-3">
                          {matchedSpeakers.map(spk => (
                            <button
                              key={spk.id}
                              onClick={() => {
                                setIsSearchOpen(false);
                                setSearchQuery('');
                                handleNavigate('speakers');
                              }}
                              className={`w-full p-3 rounded-xl border text-left flex justify-between items-center transition-all cursor-pointer ${
                                darkMode ? 'bg-white/3 border-white/5 hover:border-white/15' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                              }`}
                            >
                              <div>
                                <h5 className="text-xs font-sans font-bold">{spk.name}</h5>
                                <p className="text-[10px] text-gray-400 font-mono mt-0.5">
                                  {spk.designation} at <strong className="text-tableau-blue">{spk.company}</strong>
                                </p>
                              </div>
                              <ArrowRight className="w-4 h-4 text-accent-orange flex-shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
