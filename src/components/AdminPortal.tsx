/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart as RechartsPieChart, Pie, Cell, AreaChart as RechartsAreaChart, Area, Legend 
} from 'recharts';
import { 
  Users, Calendar, Heart, ShieldAlert, CheckCircle, XCircle, 
  Trash2, Plus, Edit2, Search, ArrowRight, DollarSign, Award, 
  Settings, LogOut, Download, PlusCircle, Check, Briefcase, FileText, Image
} from 'lucide-react';
import { Speaker, Session, Sponsor, Volunteer, VolunteerApplication, SpeakerCFP, Registration, BlogPost } from '../types';
import { auth, googleProvider } from '../lib/firebase';
import { signInWithPopup, signOut } from 'firebase/auth';

interface AdminPortalProps {
  darkMode: boolean;
  speakers: Speaker[];
  sessions: Session[];
  sponsors: Sponsor[];
  volunteers: Volunteer[];
  volunteerApplications: VolunteerApplication[];
  cfpSubmissions: SpeakerCFP[];
  registrations: Registration[];
  blogs: BlogPost[];
  onUpdateSpeakers: (s: Speaker[]) => void;
  onUpdateSessions: (s: Session[]) => void;
  onUpdateSponsors: (s: Sponsor[]) => void;
  onUpdateVolunteers: (s: Volunteer[]) => void;
  onUpdateVolunteerApplications: (v: VolunteerApplication[]) => void;
  onUpdateCFPSubmissions: (c: SpeakerCFP[]) => void;
  onUpdateRegistrations: (r: Registration[]) => void;
  onUpdateBlogs: (b: BlogPost[]) => void;
}

export default function AdminPortal({
  darkMode,
  speakers,
  sessions,
  sponsors,
  volunteers,
  volunteerApplications,
  cfpSubmissions,
  registrations,
  blogs,
  onUpdateSpeakers,
  onUpdateSessions,
  onUpdateSponsors,
  onUpdateVolunteers,
  onUpdateVolunteerApplications,
  onUpdateCFPSubmissions,
  onUpdateRegistrations,
  onUpdateBlogs
}: AdminPortalProps) {
  
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Listen to Google Auth to auto-authenticate in Admin Portal
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user && user.email === 'bengalurutug@gmail.com' && user.emailVerified) {
        setIsAuthenticated(true);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      setErrorMsg('');
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      if (user && user.email === 'bengalurutug@gmail.com') {
        setIsAuthenticated(true);
      } else {
        setErrorMsg('Access denied. You must log in using bengalurutug@gmail.com to write to Firestore.');
        await signOut(auth);
      }
    } catch (err: any) {
      setErrorMsg(`Google Sign-In failed: ${err.message}`);
    }
  };

  // Active admin tab
  const [activeTab, setActiveTab] = useState<'analytics' | 'registrations' | 'speakers' | 'sessions' | 'volunteers' | 'cfp' | 'sponsors' | 'blogs'>('analytics');

  // Search parameters
  const [delegateSearch, setDelegateSearch] = useState('');

  // Form modals / creation states
  const [isAddingDelegate, setIsAddingDelegate] = useState(false);
  const [newDelName, setNewDelName] = useState('');
  const [newDelEmail, setNewDelEmail] = useState('');
  const [newDelCompany, setNewDelCompany] = useState('');
  const [newDelJob, setNewDelJob] = useState('');
  const [newDelType, setNewDelType] = useState<'Standard Pass' | 'VIP Experience' | 'Student Pass'>('Standard Pass');

  // Speaker Create/Edit Form
  const [isAddingSpeaker, setIsAddingSpeaker] = useState(false);
  const [spkName, setSpkName] = useState('');
  const [spkCompany, setSpkCompany] = useState('');
  const [spkDesignation, setSpkDesignation] = useState('');
  const [spkBio, setSpkBio] = useState('');
  const [spkSession, setSpkSession] = useState('');
  const [spkPhoto, setSpkPhoto] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400');

  // Session Form
  const [isAddingSession, setIsAddingSession] = useState(false);
  const [sessTitle, setSessTitle] = useState('');
  const [sessDesc, setSessDesc] = useState('');
  const [sessStart, setSessStart] = useState('11:00 AM');
  const [sessEnd, setSessEnd] = useState('11:45 AM');
  const [sessTrack, setSessTrack] = useState('Tableau Desktop Masterclass');
  const [sessRoom, setSessRoom] = useState('Hall A (Tableau Pro)');
  const [sessSpkId, setSessSpkId] = useState('');
  const [sessLevel, setSessLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'>('Intermediate');

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.toLowerCase() === 'admin') {
      setIsAuthenticated(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Invalid code. Hint: Type "admin" to unlock.');
    }
  };

  // Logout
  const handleLogout = async () => {
    setIsAuthenticated(false);
    setPasscode('');
    await signOut(auth);
  };

  // Recharts Analytics computations
  const ticketStats = useMemo(() => {
    const counts = { Standard: 0, VIP: 0, Student: 0 };
    registrations.forEach(r => {
      if (r.ticketType === 'Standard Pass') counts.Standard++;
      else if (r.ticketType === 'VIP Experience') counts.VIP++;
      else if (r.ticketType === 'Student Pass') counts.Student++;
    });
    return [
      { name: 'Standard Pass (₹1,499)', count: counts.Standard, fill: '#5BA4CF' },
      { name: 'VIP Pass (₹3,999)', count: counts.VIP, fill: '#E97627' },
      { name: 'Student Pass (₹499)', count: counts.Student, fill: '#10B981' }
    ];
  }, [registrations]);

  const revenueSum = useMemo(() => {
    let sum = 0;
    registrations.forEach(r => {
      if (r.ticketType === 'Standard Pass') sum += 1499;
      else if (r.ticketType === 'VIP Experience') sum += 3999;
      else if (r.ticketType === 'Student Pass') sum += 499;
    });
    return sum.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  }, [registrations]);

  const tracksStats = useMemo(() => {
    const counts: { [key: string]: number } = {};
    sessions.forEach(s => {
      if (s.track) {
        counts[s.track] = (counts[s.track] || 0) + 1;
      }
    });
    return Object.keys(counts).map(k => ({
      name: k.length > 20 ? k.substring(0, 18) + '...' : k,
      value: counts[k]
    }));
  }, [sessions]);

  // Actions
  const handleAddDelegateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDelName || !newDelEmail) return;

    const serial = `BTUG-27-${Math.floor(100000 + Math.random() * 900000)}`;
    const newReg: Registration = {
      id: `reg-${Date.now()}`,
      name: newDelName,
      email: newDelEmail,
      company: newDelCompany || 'Independent / Student',
      jobTitle: newDelJob || 'Data Specialist',
      ticketType: newDelType,
      ticketCode: serial,
      registrationDate: new Date().toLocaleDateString(),
    };

    onUpdateRegistrations([newReg, ...registrations]);
    setIsAddingDelegate(false);
    setNewDelName('');
    setNewDelEmail('');
    setNewDelCompany('');
    setNewDelJob('');
  };

  const handleDeleteDelegate = (id: string) => {
    onUpdateRegistrations(registrations.filter(r => r.id !== id));
  };

  // CFP Approval Flow: Promotes to Speaker and creates corresponding Session!
  const handleApproveCFP = (cfp: SpeakerCFP) => {
    // 1. Create speaker
    const newSpeakerId = `spk-${Date.now()}`;
    const newSpeaker: Speaker = {
      id: newSpeakerId,
      name: cfp.name,
      company: cfp.company,
      designation: cfp.jobTitle,
      bio: cfp.bio,
      sessionTitle: cfp.sessionTitle,
      photoUrl: cfp.photoUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
      linkedin: cfp.linkedin || 'https://linkedin.com',
      twitter: cfp.twitter || '',
      featured: false,
    };

    // 2. Create session
    const newSession: Session = {
      id: `sess-${Date.now()}`,
      title: cfp.sessionTitle,
      description: cfp.sessionDescription,
      startTime: '03:00 PM', // Default slot for CFP
      endTime: '03:45 PM',
      track: cfp.track,
      room: 'Hall B (Next-Gen AI)', // Default breakout room
      speakerId: newSpeakerId,
      level: cfp.level as any,
    };

    onUpdateSpeakers([...speakers, newSpeaker]);
    onUpdateSessions([...sessions, newSession]);

    // 3. Update CFP Status
    onUpdateCFPSubmissions(
      cfpSubmissions.map(c => c.id === cfp.id ? { ...c, status: 'Approved' } : c)
    );
  };

  const handleDeclineCFP = (id: string) => {
    onUpdateCFPSubmissions(
      cfpSubmissions.map(c => c.id === id ? { ...c, status: 'Declined' } : c)
    );
  };

  // Volunteer approval flow
  const handleApproveVolunteer = (app: VolunteerApplication) => {
    const newVol: Volunteer = {
      id: `vol-${Date.now()}`,
      name: app.name,
      role: app.preferredArea,
      photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
      quote: app.motivation || 'Excited to coordinate tracks and represent local analytics branches.',
      journeyStep: 'Assigned: ' + app.preferredArea
    };

    onUpdateVolunteers([...volunteers, newVol]);
    onUpdateVolunteerApplications(
      volunteerApplications.map(a => a.id === app.id ? { ...a, status: 'Approved' } : a)
    );
  };

  const handleDeclineVolunteer = (id: string) => {
    onUpdateVolunteerApplications(
      volunteerApplications.map(a => a.id === id ? { ...a, status: 'Declined' } : a)
    );
  };

  // Speaker creation
  const handleAddSpeakerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!spkName) return;

    const nSpk: Speaker = {
      id: `spk-${Date.now()}`,
      name: spkName,
      company: spkCompany,
      designation: spkDesignation,
      bio: spkBio,
      sessionTitle: spkSession,
      photoUrl: spkPhoto,
      linkedin: 'https://linkedin.com',
      featured: false
    };

    onUpdateSpeakers([...speakers, nSpk]);
    setIsAddingSpeaker(false);
    setSpkName('');
    setSpkCompany('');
    setSpkDesignation('');
    setSpkBio('');
    setSpkSession('');
  };

  const handleDeleteSpeaker = (id: string) => {
    onUpdateSpeakers(speakers.filter(s => s.id !== id));
  };

  // Session creation
  const handleAddSessionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessTitle) return;

    const nSess: Session = {
      id: `sess-${Date.now()}`,
      title: sessTitle,
      description: sessDesc,
      startTime: sessStart,
      endTime: sessEnd,
      track: sessTrack,
      room: sessRoom,
      speakerId: sessSpkId,
      level: sessLevel
    };

    onUpdateSessions([...sessions, nSess]);
    setIsAddingSession(false);
    setSessTitle('');
    setSessDesc('');
    setSessSpkId('');
  };

  const handleDeleteSession = (id: string) => {
    onUpdateSessions(sessions.filter(s => s.id !== id));
  };

  // Filter delegates list
  const filteredDelegates = registrations.filter(r => 
    r.name.toLowerCase().includes(delegateSearch.toLowerCase()) || 
    r.email.toLowerCase().includes(delegateSearch.toLowerCase()) ||
    r.company.toLowerCase().includes(delegateSearch.toLowerCase())
  );

  const PIE_COLORS = ['#5BA4CF', '#E97627', '#10B981', '#F59E0B', '#3B82F6', '#8B5CF6', '#EC4899', '#374151'];

  return (
    <section
      id="admin-portal"
      className={`py-20 relative transition-colors duration-300 min-h-screen ${
        darkMode ? 'bg-tableau-navy' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Passcode Lock Screen layout */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto text-center py-12">
            <div className="w-16 h-16 rounded-3xl bg-tableau-blue/10 text-tableau-blue flex items-center justify-center mx-auto mb-6">
              <Settings className="w-8 h-8 animate-spin-slow" />
            </div>

            <h2 className={`text-2xl font-display font-extrabold mb-2 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              BTUG Organizer Portal
            </h2>
            <p className="text-xs text-gray-400 mb-8 leading-relaxed">
              Unlock live attendee registration graphs, CFP approvals, and volunteer schedules.
            </p>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-[10px] font-mono tracking-wider mb-2 text-gray-400">
                  ENTER PORTAL PASSCODE
                </label>
                <input
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Type passcode..."
                  className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue text-center ${
                    darkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                  }`}
                />
              </div>

              {errorMsg && (
                <p className="text-xs text-red-500 font-mono text-center font-bold">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl bg-gradient-to-r from-tableau-blue to-accent-orange text-white font-display font-bold text-xs tracking-wider cursor-pointer shadow-lg shadow-tableau-blue/10"
              >
                <span>Unlock Analytics & Controls</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center my-4">
                <div className="flex-1 border-t border-gray-200 dark:border-white/10"></div>
                <span className="px-3 text-[10px] font-mono text-gray-400 uppercase tracking-widest">OR SECURE AUTH</span>
                <div className="flex-1 border-t border-gray-200 dark:border-white/10"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl border font-display font-bold text-xs tracking-wider cursor-pointer transition-all ${
                  darkMode ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-white border-gray-200 text-tableau-navy hover:bg-gray-50'
                }`}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                </svg>
                <span>Sign in with Google</span>
              </button>
            </form>

            <div className={`p-4 rounded-xl border mt-6 text-xs leading-relaxed ${
              darkMode ? 'bg-white/3 border-white/5 text-gray-400' : 'bg-gray-50 border-gray-200 text-gray-500'
            }`}>
              💡 <strong>Developer Sandbox Notice:</strong> Enter passcode <strong className="text-tableau-blue">admin</strong> or sign in with Google using an authorized account.
            </div>
          </div>
        ) : (
          
          /* Unlocked Admin Dashboard Main Workspace */
          <div>
            
            {/* Unlocked Dashboard Top Row Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-150 dark:border-white/5 pb-6 mb-8 text-left">
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[9px] font-mono text-emerald-400 font-bold tracking-widest uppercase">
                    SYSTEM SECURE • BTUG ADMIN LIVE
                  </span>
                </div>
                <h2 className={`text-2xl font-display font-black tracking-tight mt-1 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                  Operational Dashboard
                </h2>
              </div>

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-500/30 text-red-400 bg-red-500/5 hover:bg-red-500/10 text-xs font-mono font-bold transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout Portal</span>
              </button>
            </div>

            {/* Layout Split: Left Navigation bar / Right view screen */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column Navigation controls */}
              <div className="lg:col-span-3 space-y-2 text-left">
                {[
                  { id: 'analytics', name: 'Analytics & Graphs', icon: Settings },
                  { id: 'registrations', name: 'Guest Registry', icon: Users, badge: registrations.length },
                  { id: 'cfp', name: 'Speaker CFPs', icon: Award, badge: cfpSubmissions.filter(c => c.status === 'Pending').length },
                  { id: 'volunteers', name: 'Volunteer Squad', icon: Heart, badge: volunteerApplications.filter(v => v.status === 'Pending').length },
                  { id: 'speakers', name: 'Speakers list', icon: Users },
                  { id: 'sessions', name: 'breakout Sessions', icon: Calendar },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isActive
                          ? 'bg-tableau-blue border-tableau-blue text-white font-bold shadow-md'
                          : darkMode
                          ? 'border-white/5 text-gray-300 bg-white/3 hover:bg-white/5'
                          : 'border-gray-150 text-gray-600 bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <TabIcon className="w-4 h-4 flex-shrink-0" />
                        <span className="text-xs font-sans font-semibold">{tab.name}</span>
                      </div>
                      
                      {tab.badge !== undefined && tab.badge > 0 && (
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          isActive ? 'bg-white text-tableau-blue' : 'bg-accent-orange text-white'
                        }`}>
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right Column Main Dashboard View Screen */}
              <div className="lg:col-span-9">
                
                {/* 1. Analytics and Charts panel */}
                {activeTab === 'analytics' && (
                  <div className="space-y-8 text-left">
                    
                    {/* Top Stat widgets row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'Total Registrations', value: registrations.length, icon: Users, color: 'text-tableau-blue' },
                        { label: 'Estimated Revenue', value: revenueSum, icon: DollarSign, color: 'text-emerald-400' },
                        { label: 'Approved Speakers', value: speakers.length, icon: Award, color: 'text-accent-orange' },
                        { label: 'Pending CFP abstracts', value: cfpSubmissions.filter(c => c.status === 'Pending').length, icon: ShieldAlert, color: 'text-yellow-400' }
                      ].map((card, idx) => {
                        const CardIcon = card.icon;
                        return (
                          <div key={idx} className={`p-4 rounded-2xl border ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150'}`}>
                            <div className="flex justify-between items-start">
                              <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wide">{card.label}</span>
                              <CardIcon className={`w-4 h-4 ${card.color}`} />
                            </div>
                            <h4 className={`text-base sm:text-lg font-sans font-black mt-2 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                              {card.value}
                            </h4>
                          </div>
                        );
                      })}
                    </div>

                    {/* Recharts Graphical Visualizers */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      
                      {/* Chart 1: Ticket Tiers distribution (BarChart) */}
                      <div className={`p-5 rounded-2xl border md:col-span-7 flex flex-col justify-between ${
                        darkMode ? 'bg-white/3 border-white/5' : 'bg-gray-50 border-gray-150'
                      }`}>
                        <div>
                          <h4 className={`text-xs font-mono font-bold tracking-wider uppercase mb-4 ${darkMode ? 'text-gray-300' : 'text-tableau-navy'}`}>
                            TICKET SALES BY TIER
                          </h4>
                        </div>
                        <div className="h-64">
                          <ResponsiveContainer width="100%" height="100%">
                            <RechartsBarChart data={ticketStats}>
                              <XAxis dataKey="name" stroke="#9ca3af" fontSize={9} tickLine={false} />
                              <YAxis stroke="#9ca3af" fontSize={9} tickLine={false} allowDecimals={false} />
                              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ fontSize: 10, background: '#0B1F33', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                                {ticketStats.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                              </Bar>
                            </RechartsBarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Chart 2: Breakout tracks ratio (PieChart) */}
                      <div className={`p-5 rounded-2xl border md:col-span-5 flex flex-col justify-between ${
                        darkMode ? 'bg-white/3 border-white/5' : 'bg-gray-50 border-gray-150'
                      }`}>
                        <div>
                          <h4 className={`text-xs font-mono font-bold tracking-wider uppercase mb-4 ${darkMode ? 'text-gray-300' : 'text-tableau-navy'}`}>
                            breakout session tracks ratio
                          </h4>
                        </div>
                        <div className="h-64 relative flex items-center justify-center">
                          <ResponsiveContainer width="100%" height="100%">
                            <RechartsPieChart>
                              <Pie
                                data={tracksStats}
                                cx="50%"
                                cy="50%"
                                innerRadius={45}
                                outerRadius={65}
                                paddingAngle={3}
                                dataKey="value"
                              >
                                {tracksStats.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                ))}
                              </Pie>
                              <Tooltip contentStyle={{ fontSize: 9, background: '#0B1F33', border: 'none', borderRadius: '4px' }} />
                            </RechartsPieChart>
                          </ResponsiveContainer>
                          {/* Inner labels */}
                          <div className="absolute text-center">
                            <span className="text-xl font-black text-white">{sessions.length}</span>
                            <span className="text-[8px] block font-mono text-gray-400">TOTAL BLOCK</span>
                          </div>
                        </div>
                      </div>

                    </div>

                  </div>
                )}

                {/* 2. Attendee Guest Registry control list */}
                {activeTab === 'registrations' && (
                  <div className="space-y-4 text-left">
                    
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      {/* Search bar */}
                      <div className="relative w-full sm:max-w-xs">
                        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={delegateSearch}
                          onChange={(e) => setDelegateSearch(e.target.value)}
                          placeholder="Search name, company, email..."
                          className={`w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        />
                      </div>

                      {/* Add Delegate Trigger */}
                      <button
                        onClick={() => setIsAddingDelegate(!isAddingDelegate)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-tableau-blue text-white text-xs font-sans font-bold cursor-pointer"
                      >
                        <PlusCircle className="w-4 h-4" />
                        <span>Register Manual Guest</span>
                      </button>
                    </div>

                    {/* Expandable Manual Guest Addition form */}
                    {isAddingDelegate && (
                      <motion.form
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleAddDelegateSubmit}
                        className={`p-5 rounded-2xl border space-y-4 ${
                          darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150'
                        }`}
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[9px] font-mono text-gray-400 mb-1">GUEST FULL NAME</label>
                            <input
                              type="text"
                              required
                              value={newDelName}
                              onChange={(e) => setNewDelName(e.target.value)}
                              placeholder="e.g. Anand Sharma"
                              className={`w-full text-xs p-2.5 rounded-xl border focus:outline-none ${
                                darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                              }`}
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-mono text-gray-400 mb-1">EMAIL ADDRESS</label>
                            <input
                              type="email"
                              required
                              value={newDelEmail}
                              onChange={(e) => setNewDelEmail(e.target.value)}
                              placeholder="e.g. anand@domain.com"
                              className={`w-full text-xs p-2.5 rounded-xl border focus:outline-none ${
                                darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                              }`}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[9px] font-mono text-gray-400 mb-1">COMPANY / ORG</label>
                            <input
                              type="text"
                              value={newDelCompany}
                              onChange={(e) => setNewDelCompany(e.target.value)}
                              placeholder="e.g. Accenture India"
                              className={`w-full text-xs p-2.5 rounded-xl border focus:outline-none ${
                                darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                              }`}
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-mono text-gray-400 mb-1">JOB DESIGNATION</label>
                            <input
                              type="text"
                              value={newDelJob}
                              onChange={(e) => setNewDelJob(e.target.value)}
                              placeholder="e.g. Analytics Lead"
                              className={`w-full text-xs p-2.5 rounded-xl border focus:outline-none ${
                                darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                              }`}
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-mono text-gray-400 mb-1">PASS TYPE SELECTION</label>
                            <select
                              value={newDelType}
                              onChange={(e) => setNewDelType(e.target.value as any)}
                              className={`w-full text-xs p-2.5 rounded-xl border focus:outline-none ${
                                darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                              }`}
                            >
                              <option value="Standard Pass">Standard Pass</option>
                              <option value="VIP Experience">VIP Experience</option>
                              <option value="Student Pass">Student Pass</option>
                            </select>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-sans font-bold text-xs rounded-xl cursor-pointer"
                        >
                          ✓ Save Delegate Pass
                        </button>
                      </motion.form>
                    )}

                    {/* Table of Guests */}
                    <div className="overflow-x-auto rounded-xl border border-gray-250 dark:border-white/5">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className={`border-b ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-100 border-gray-200'}`}>
                            <th className="p-4 font-mono font-bold">NAME</th>
                            <th className="p-4 font-mono font-bold">EMAIL</th>
                            <th className="p-4 font-mono font-bold">COMPANY</th>
                            <th className="p-4 font-mono font-bold">PASS TYPE</th>
                            <th className="p-4 font-mono font-bold">SERIAL CODE</th>
                            <th className="p-4 font-mono font-bold">ACTIONS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredDelegates.map((guest) => (
                            <tr key={guest.id} className="border-b border-gray-150 dark:border-white/5">
                              <td className="p-4 font-sans font-bold">{guest.name}</td>
                              <td className="p-4 font-sans text-gray-400">{guest.email}</td>
                              <td className="p-4 font-sans text-gray-400">{guest.company}</td>
                              <td className="p-4 font-sans">
                                <span className={`text-[9px] font-mono px-2 py-0.5 rounded font-bold ${
                                  guest.ticketType === 'VIP Experience' ? 'bg-accent-orange/10 text-accent-orange' : 'bg-tableau-blue/10 text-tableau-blue'
                                }`}>
                                  {guest.ticketType}
                                </span>
                              </td>
                              <td className="p-4 font-mono text-gray-400">{guest.ticketCode}</td>
                              <td className="p-4">
                                <button
                                  onClick={() => handleDeleteDelegate(guest.id)}
                                  className="text-red-400 hover:text-red-500 p-1 rounded hover:bg-red-500/10 cursor-pointer"
                                  title="Delete registration"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                  </div>
                )}

                {/* 3. CFP Abstract Submissions Review Board */}
                {activeTab === 'cfp' && (
                  <div className="space-y-4 text-left">
                    <h3 className={`text-base font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                      Proposed Breakout Presenters Abstracts ({cfpSubmissions.length})
                    </h3>
                    <p className="text-[11px] text-gray-400 mb-4 leading-relaxed">
                      Grading board. Approving an abstract automatically provisions an official Speaker item AND schedules a time-slot breakout on the active Agenda schedule!
                    </p>

                    <div className="space-y-4">
                      {cfpSubmissions.map((sub) => (
                        <div
                          key={sub.id}
                          className={`p-5 rounded-2xl border flex flex-col justify-between ${
                            darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150'
                          }`}
                        >
                          <div className="flex justify-between items-start pb-3 border-b border-gray-150 dark:border-white/5 mb-4">
                            <div>
                              <span className="text-[8px] font-mono text-gray-400">PRESENTER SUMMARY</span>
                              <h4 className={`text-sm font-sans font-extrabold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                                {sub.name}
                              </h4>
                              <p className="text-[10px] text-gray-400">
                                {sub.jobTitle} at <strong className="text-tableau-blue">{sub.company}</strong> ({sub.email})
                              </p>
                            </div>

                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                              sub.status === 'Approved' ? 'bg-emerald-500/15 text-emerald-400' : sub.status === 'Declined' ? 'bg-red-500/15 text-red-400' : 'bg-yellow-500/15 text-yellow-400'
                            }`}>
                              {sub.status}
                            </span>
                          </div>

                          <div className="space-y-2 text-xs font-sans mb-4">
                            <p><strong>Proposed Session Title:</strong> {sub.sessionTitle}</p>
                            <p className="text-gray-400"><strong>Abstract Description:</strong> {sub.sessionDescription}</p>
                            <div className="flex gap-2">
                              <span className="bg-tableau-blue/10 text-tableau-blue text-[9px] px-2 py-0.5 rounded-full font-mono">
                                Track: {sub.track}
                              </span>
                              <span className="bg-gray-200 text-gray-600 dark:bg-white/5 dark:text-gray-300 text-[9px] px-2 py-0.5 rounded-full font-mono">
                                Skill Level: {sub.level}
                              </span>
                            </div>
                          </div>

                          {sub.status === 'Pending' && (
                            <div className="flex gap-2 pt-3 border-t border-gray-150 dark:border-white/5">
                              <button
                                onClick={() => handleApproveCFP(sub)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-mono font-bold rounded-lg cursor-pointer"
                              >
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span>Approve Presentation</span>
                              </button>
                              <button
                                onClick={() => handleDeclineCFP(sub.id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-[10px] font-mono font-bold rounded-lg cursor-pointer"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Decline Abstract</span>
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                  </div>
                )}

                {/* 4. Volunteer Squad Application reviewer */}
                {activeTab === 'volunteers' && (
                  <div className="space-y-4 text-left">
                    <h3 className={`text-base font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                      Pending Volunteer Squad Applicants ({volunteerApplications.length})
                    </h3>
                    <p className="text-[11px] text-gray-400 mb-4 leading-relaxed">
                      Accepting an applicant converts them into official BTUG Volunteers, enabling active testaments and live gallery tracking!
                    </p>

                    <div className="space-y-4">
                      {volunteerApplications.map((app) => (
                        <div
                          key={app.id}
                          className={`p-5 rounded-2xl border flex flex-col justify-between ${
                            darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150'
                          }`}
                        >
                          <div className="flex justify-between items-start pb-3 border-b border-gray-150 dark:border-white/5 mb-4">
                            <div>
                              <h4 className={`text-sm font-sans font-extrabold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                                {app.name} ({app.email})
                              </h4>
                              <p className="text-[10px] text-gray-400 font-mono">
                                Target Area: <strong className="text-tableau-blue">{app.preferredArea}</strong> • Phone: {app.phone}
                              </p>
                            </div>

                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                              app.status === 'Approved' ? 'bg-emerald-500/15 text-emerald-400' : app.status === 'Declined' ? 'bg-red-500/15 text-red-400' : 'bg-yellow-500/15 text-yellow-400'
                            }`}>
                              {app.status}
                            </span>
                          </div>

                          <div className="space-y-2 text-xs font-sans mb-4">
                            <p className="text-gray-400"><strong>Motivation / Skills:</strong> {app.motivation || 'None provided'}</p>
                          </div>

                          {app.status === 'Pending' && (
                            <div className="flex gap-2 pt-3 border-t border-gray-150 dark:border-white/5">
                              <button
                                onClick={() => handleApproveVolunteer(app)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-[10px] font-mono font-bold rounded-lg cursor-pointer"
                              >
                                <CheckCircle className="w-3.5 h-3.5" />
                                <span>Approve Application</span>
                              </button>
                              <button
                                onClick={() => handleDeclineVolunteer(app.id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-[10px] font-mono font-bold rounded-lg cursor-pointer"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Decline Applicant</span>
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                  </div>
                )}

                {/* 5. Speakers registry CRUD panel */}
                {activeTab === 'speakers' && (
                  <div className="space-y-4 text-left">
                    
                    <div className="flex justify-between items-center mb-4">
                      <h3 className={`text-base font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                        All Conference Speakers ({speakers.length})
                      </h3>
                      <button
                        onClick={() => setIsAddingSpeaker(!isAddingSpeaker)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-tableau-blue text-white text-xs font-bold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Speaker</span>
                      </button>
                    </div>

                    {isAddingSpeaker && (
                      <form onSubmit={handleAddSpeakerSubmit} className={`p-4 rounded-xl border space-y-3 mb-6 ${
                        darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150'
                      }`}>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">SPEAKER NAME</label>
                            <input
                              type="text"
                              required
                              value={spkName}
                              onChange={(e) => setSpkName(e.target.value)}
                              placeholder="Name..."
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">COMPANY / ORG</label>
                            <input
                              type="text"
                              required
                              value={spkCompany}
                              onChange={(e) => setSpkCompany(e.target.value)}
                              placeholder="Company..."
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">DESIGNATION</label>
                            <input
                              type="text"
                              value={spkDesignation}
                              onChange={(e) => setSpkDesignation(e.target.value)}
                              placeholder="e.g. Solutions Lead..."
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">SESSION KEYNOTE TITLE</label>
                            <input
                              type="text"
                              value={spkSession}
                              onChange={(e) => setSpkSession(e.target.value)}
                              placeholder="Session topic..."
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[9px] font-mono text-gray-400">SPEAKER BIOGRAPHY</label>
                          <textarea
                            value={spkBio}
                            onChange={(e) => setSpkBio(e.target.value)}
                            placeholder="Biography content..."
                            rows={2}
                            className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                          />
                        </div>

                        <button
                          type="submit"
                          className="px-3 py-1.5 bg-emerald-500 text-white font-mono font-bold text-[10px] rounded cursor-pointer"
                        >
                          Save New Presenter
                        </button>
                      </form>
                    )}

                    {/* Table listing */}
                    <div className="overflow-x-auto rounded-xl border border-gray-250 dark:border-white/5">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className={`border-b ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-100 border-gray-200'}`}>
                            <th className="p-3 font-mono font-bold">NAME</th>
                            <th className="p-3 font-mono font-bold">COMPANY</th>
                            <th className="p-3 font-mono font-bold">DESIGNATION</th>
                            <th className="p-3 font-mono font-bold">SESSION TITLE</th>
                            <th className="p-3 font-mono font-bold">ACTIONS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {speakers.map((s) => (
                            <tr key={s.id} className="border-b border-gray-150 dark:border-white/5">
                              <td className="p-3 font-sans font-bold">{s.name}</td>
                              <td className="p-3 font-sans text-gray-400">{s.company}</td>
                              <td className="p-3 font-sans text-gray-400">{s.designation}</td>
                              <td className="p-3 font-sans text-gray-400 truncate max-w-[200px]">{s.sessionTitle}</td>
                              <td className="p-3">
                                <button
                                  onClick={() => handleDeleteSpeaker(s.id)}
                                  className="text-red-400 hover:text-red-500 p-1 cursor-pointer"
                                  title="Remove speaker"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                  </div>
                )}

                {/* 6. Breakout Sessions Scheduler CRUD */}
                {activeTab === 'sessions' && (
                  <div className="space-y-4 text-left">
                    
                    <div className="flex justify-between items-center mb-4">
                      <h3 className={`text-base font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                        Breakout Sessions List ({sessions.length})
                      </h3>
                      <button
                        onClick={() => setIsAddingSession(!isAddingSession)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-tableau-blue text-white text-xs font-bold cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Schedule Breakout</span>
                      </button>
                    </div>

                    {isAddingSession && (
                      <form onSubmit={handleAddSessionSubmit} className={`p-4 rounded-xl border space-y-3 mb-6 ${
                        darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150'
                      }`}>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">SESSION BLOCK TITLE</label>
                            <input
                              type="text"
                              required
                              value={sessTitle}
                              onChange={(e) => setSessTitle(e.target.value)}
                              placeholder="Title..."
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">ASSIGNED SPEAKER ID</label>
                            <select
                              value={sessSpkId}
                              onChange={(e) => setSessSpkId(e.target.value)}
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            >
                              <option value="">No Speaker Assigned (Break)</option>
                              {speakers.map(s => (
                                <option key={s.id} value={s.id}>{s.name} ({s.company})</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-3">
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">START TIME</label>
                            <input
                              type="text"
                              value={sessStart}
                              onChange={(e) => setSessStart(e.target.value)}
                              placeholder="09:00 AM"
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">END TIME</label>
                            <input
                              type="text"
                              value={sessEnd}
                              onChange={(e) => setSessEnd(e.target.value)}
                              placeholder="09:45 AM"
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">TRACK</label>
                            <input
                              type="text"
                              value={sessTrack}
                              onChange={(e) => setSessTrack(e.target.value)}
                              placeholder="Track name..."
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-mono text-gray-400">LOCATION ROOM</label>
                            <input
                              type="text"
                              value={sessRoom}
                              onChange={(e) => setSessRoom(e.target.value)}
                              placeholder="Hall A..."
                              className="w-full text-xs p-2 rounded border focus:outline-none bg-black/10 dark:text-white"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="px-3 py-1.5 bg-emerald-500 text-white font-mono font-bold text-[10px] rounded cursor-pointer"
                        >
                          Save Agenda block
                        </button>
                      </form>
                    )}

                    {/* Table display */}
                    <div className="overflow-x-auto rounded-xl border border-gray-250 dark:border-white/5">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className={`border-b ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-100 border-gray-200'}`}>
                            <th className="p-3 font-mono font-bold">START</th>
                            <th className="p-3 font-mono font-bold">END</th>
                            <th className="p-3 font-mono font-bold">TITLE</th>
                            <th className="p-3 font-mono font-bold">TRACK</th>
                            <th className="p-3 font-mono font-bold">ROOM</th>
                            <th className="p-3 font-mono font-bold">ACTIONS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {sessions.map((sess) => (
                            <tr key={sess.id} className="border-b border-gray-150 dark:border-white/5">
                              <td className="p-3 font-sans font-bold">{sess.startTime}</td>
                              <td className="p-3 font-sans text-gray-400">{sess.endTime}</td>
                              <td className="p-3 font-sans font-semibold">{sess.title}</td>
                              <td className="p-3 font-sans text-gray-400">{sess.track}</td>
                              <td className="p-3 font-sans text-tableau-blue font-bold">{sess.room}</td>
                              <td className="p-3">
                                <button
                                  onClick={() => handleDeleteSession(sess.id)}
                                  className="text-red-400 hover:text-red-500 p-1 cursor-pointer"
                                  title="Remove session"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                  </div>
                )}

              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
