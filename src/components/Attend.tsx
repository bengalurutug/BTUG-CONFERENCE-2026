/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, Ticket, Building, MapPin, Bus, Car, GraduationCap, 
  Download, Printer, AlertCircle, Info, Sparkles, Navigation,
  Mic, Heart, Handshake, Users, ArrowRight, Send, CheckCircle2, 
  Award, ClipboardList, Phone, Loader2
} from 'lucide-react';
import { Registration, SpeakerCFP, VolunteerApplication } from '../types';

interface AttendProps {
  darkMode: boolean;
  onAddRegistration: (reg: Registration) => void;
  onAddCFP?: (cfp: SpeakerCFP) => void;
  onAddVolunteerApplication?: (app: VolunteerApplication) => void;
}

type RegisterRole = 'student' | 'speaker' | 'sponsor' | 'delegate';

export default function Attend({ 
  darkMode, 
  onAddRegistration,
  onAddCFP,
  onAddVolunteerApplication 
}: AttendProps) {
  // Form / Flow state
  const [activeRole, setActiveRole] = useState<RegisterRole>('delegate');
  const [ticketChoice, setTicketChoice] = useState<'Standard Pass' | 'VIP Experience' | 'Student Pass'>('Standard Pass');
  
  // Razorpay payment integration states
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  const handleRazorpayPayment = async (amountPaise: number, onPaymentSuccess: (details: any) => void) => {
    setPaymentLoading(true);
    setPaymentError('');

    try {
      // 1. Create order on backend
      const response = await fetch('/api/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: 'INR',
          receipt: `rcpt_reg_${Date.now()}`
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to create order. Please try again.');
      }

      const orderData = await response.json();
      const { order_id, amount, currency } = orderData;

      // 2. Open Razorpay payment modal
      const keyId = (import.meta as any).env.VITE_RAZORPAY_KEY_ID || 'rzp_test_TE1VE03syBcYgU';
      
      const options = {
        key: keyId,
        amount: amount,
        currency: currency,
        name: 'Bengaluru Tableau User Group',
        description: `BTUG Conference 2026 - ${ticketChoice}`,
        order_id: order_id,
        prefill: {
          name: name,
          email: email,
        },
        theme: {
          color: '#e6651a',
        },
        handler: async function (paymentResponse: any) {
          setPaymentLoading(true);
          try {
            const verifyResponse = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
              }),
            });

            if (!verifyResponse.ok) {
              const verifyErr = await verifyResponse.json().catch(() => ({}));
              throw new Error(verifyErr.error || 'Payment verification failed.');
            }

            const verifyResult = await verifyResponse.json();
            if (verifyResult.success) {
              onPaymentSuccess(paymentResponse);
            } else {
              throw new Error('Verification failed.');
            }
          } catch (verifyErr: any) {
            console.error('Payment verification error:', verifyErr);
            setPaymentError(verifyErr.message || 'Payment verification failed.');
          } finally {
            setPaymentLoading(false);
          }
        },
        modal: {
          ondismiss: function () {
            setPaymentLoading(false);
            setPaymentError('Payment cancelled by user.');
          }
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (resp: any) {
        console.error('Payment failed event:', resp.error);
        setPaymentError(`Payment failed: ${resp.error.description || 'Unknown error'}`);
        setPaymentLoading(false);
      });
      rzp.open();

    } catch (err: any) {
      console.error('Order creation error:', err);
      setPaymentError(err.message || 'Failed to initialize payment.');
      setPaymentLoading(false);
    }
  };
  
  // Form fields for Delegate / Student / Sponsor
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  
  // Student specific fields
  const [collegeName, setCollegeName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [course, setCourse] = useState('Data Science');

  // Sponsor specific fields
  const [sponsorCompany, setSponsorCompany] = useState('');
  const [sponsorTier, setSponsorTier] = useState<'Title Sponsor' | 'Platinum' | 'Gold' | 'Silver' | 'Bronze'>('Gold');
  const [sponsorWebsite, setSponsorWebsite] = useState('');
  const [sponsorContactTitle, setSponsorContactTitle] = useState('Marketing Director');

  // Speaker CFP fields
  const [speakerBio, setSpeakerBio] = useState('');
  const [sessionTitle, setSessionTitle] = useState('');
  const [sessionDescription, setSessionDescription] = useState('');
  const [speakerTrack, setSpeakerTrack] = useState('Tableau Desktop');
  const [speakerLevel, setSpeakerLevel] = useState('Intermediate');
  const [speakerLinkedin, setSpeakerLinkedin] = useState('');
  const [speakerTwitter, setSpeakerTwitter] = useState('');
  const [speakerPhotoUrl, setSpeakerPhotoUrl] = useState('');

  // Volunteer fields
  const [volunteerPhone, setVolunteerPhone] = useState('');
  const [volunteerArea, setVolunteerArea] = useState('Track Facilitator');
  const [volunteerExperience, setVolunteerExperience] = useState('');
  const [volunteerMotivation, setVolunteerMotivation] = useState('');

  // Submission Results state
  const [submittedPass, setSubmittedPass] = useState<any>(null);
  const [submittedType, setSubmittedType] = useState<RegisterRole | null>(null);

  // Travel guide active tab
  const [activeTravelTab, setActiveTravelTab] = useState<'metro' | 'airport' | 'parking' | 'hotels' | 'accessibility'>('metro');

  const ticketOptions = [
    {
      type: 'Standard Pass' as const,
      price: 'Free',
      sub: '100% Free Community Pass for all data professionals',
      perks: [
        'Access to all technical sessions',
        'Hands-on lab admission (Bring Laptop)',
        'Professional visual networking slots',
        'Morning & evening refreshments',
        'Digital BTUG participation badge'
      ],
      color: 'border-tableau-blue',
      badgeColor: 'bg-tableau-blue/10 text-tableau-blue',
      actionColor: 'bg-tableau-blue hover:bg-tableau-blue/80'
    },
    {
      type: 'VIP Experience' as const,
      price: 'Free',
      sub: 'Free entry for analytics leaders & community champions',
      perks: [
        'All Standard Pass features included',
        'Reserved keynote seating',
        'Access to Speaker & VIP Networking Lounge',
        'Pre-event Speaker & Organizers meetup',
        'Digital BTUG recognition certificate',
        'Post-event session slide decks & resource pack'
      ],
      color: 'border-accent-orange',
      badgeColor: 'bg-accent-orange/10 text-accent-orange',
      actionColor: 'bg-accent-orange hover:bg-accent-orange/80'
    },
    {
      type: 'Student Pass' as const,
      price: 'Free',
      sub: 'Free admission for active college students & learners',
      perks: [
        'Access to all technical sessions',
        'Hands-on lab workshops admission',
        'Student chapter mentoring & career clinic',
        'Digital BTUG student participation badge',
        'Direct career clinic resume reviews'
      ],
      color: 'border-emerald-500',
      badgeColor: 'bg-emerald-500/10 text-emerald-400',
      actionColor: 'bg-emerald-500 hover:bg-emerald-600'
    }
  ];

  const handleRegisterRole = (e: React.FormEvent) => {
    e.preventDefault();
    const serial = `BTUG-27-${Math.floor(100000 + Math.random() * 900000)}`;
    const dateStr = new Date().toLocaleDateString();

    if (activeRole === 'delegate') {
      if (!name || !email) return;
      const newReg: Registration = {
        id: `reg-${Date.now()}`,
        name,
        email,
        company: company || 'Independent',
        jobTitle: jobTitle || 'Data Analyst',
        ticketType: ticketChoice,
        ticketCode: serial,
        registrationDate: dateStr,
      };
      onAddRegistration(newReg);
      setSubmittedPass(newReg);
      setSubmittedType('delegate');
      
      // Reset Delegate Fields
      setName('');
      setEmail('');
      setCompany('');
      setJobTitle('');
    } 
    else if (activeRole === 'student') {
      if (!name || !email || !collegeName || !studentId) return;
      const newReg: Registration = {
        id: `reg-${Date.now()}`,
        name,
        email,
        company: collegeName,
        jobTitle: `${course} Student (ID: ${studentId})`,
        ticketType: 'Student Pass',
        ticketCode: serial,
        registrationDate: dateStr,
      };
      onAddRegistration(newReg);
      setSubmittedPass(newReg);
      setSubmittedType('student');
      
      // Reset Student Fields
      setName('');
      setEmail('');
      setCollegeName('');
      setStudentId('');
    } 
    else {
      // Free submissions (Sponsor, Speaker, Volunteer)
      if (activeRole === 'sponsor') {
        if (!sponsorCompany || !name || !email) return;
        const newReg: Registration = {
          id: `reg-${Date.now()}`,
          name,
          email,
          company: sponsorCompany,
          jobTitle: `${sponsorContactTitle} (Sponsor Rep)`,
          ticketType: `Sponsor Pass - ${sponsorTier}`,
          ticketCode: serial,
          registrationDate: dateStr,
        };
        onAddRegistration(newReg);
        setSubmittedPass(newReg);
        setSubmittedType('sponsor');
      } 
      else if (activeRole === 'speaker') {
        if (!name || !email || !sessionTitle || !sessionDescription) return;
        const newCFP: SpeakerCFP = {
          id: `cfp-sub-${Date.now()}`,
          name,
          email,
          company: company || 'Independent Expert',
          jobTitle: jobTitle || 'Speaker',
          bio: speakerBio || 'No biography details provided.',
          sessionTitle,
          sessionDescription,
          track: speakerTrack,
          level: speakerLevel,
          status: 'Pending',
          dateSubmitted: dateStr,
          ...(speakerPhotoUrl ? { photoUrl: speakerPhotoUrl } : {}),
          ...(speakerLinkedin ? { linkedin: speakerLinkedin } : {}),
          ...(speakerTwitter ? { twitter: speakerTwitter } : {}),
        };
        if (onAddCFP) {
          onAddCFP(newCFP);
        }
        setSubmittedPass(newCFP);
        setSubmittedType('speaker');
      } 
      else if (activeRole === 'volunteer') {
        if (!name || !email || !volunteerPhone) return;
        const newApp: VolunteerApplication = {
          id: `vol-app-${Date.now()}`,
          name,
          email,
          phone: volunteerPhone,
          experience: volunteerExperience || 'None specified.',
          motivation: volunteerMotivation || 'Passionate about BI.',
          preferredArea: volunteerArea,
          status: 'Pending',
          dateSubmitted: dateStr,
        };
        if (onAddVolunteerApplication) {
          onAddVolunteerApplication(newApp);
        }
        setSubmittedPass(newApp);
        setSubmittedType('volunteer');
      }

      // Reset fields immediately
      setName('');
      setEmail('');
      setCompany('');
      setJobTitle('');
      setCollegeName('');
      setStudentId('');
      setSponsorCompany('');
      setSponsorWebsite('');
      setSpeakerBio('');
      setSessionTitle('');
      setSessionDescription('');
      setSpeakerLinkedin('');
      setSpeakerTwitter('');
      setSpeakerPhotoUrl('');
      setVolunteerPhone('');
      setVolunteerExperience('');
      setVolunteerMotivation('');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="attend"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-transparent' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" /> 100% FREE COMMUNITY INITIATIVE
          </span>
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">BTUG PARTICIPANT HUB</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            Secure Your Free Pass & Access
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs sm:text-sm mt-4 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Bengaluru Tableau User Group is a community-driven learning initiative. <strong>Membership and event participation are completely free.</strong> We do not charge membership fees, tuition, or subscription fees. All meetups, workshops, student chapters, mentoring sessions, and community events are offered without charge.
          </p>
        </div>

        {/* 1. Ticket Tiers Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-stretch">
          {ticketOptions.map((opt) => (
            <motion.div
              key={opt.type}
              whileHover={{ y: -4 }}
              className={`p-6 rounded-3xl border flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                (activeRole === 'delegate' && ticketChoice === opt.type) || (activeRole === 'student' && opt.type === 'Student Pass')
                  ? opt.type === 'VIP Experience'
                    ? 'border-accent-orange bg-accent-orange/10 ring-2 ring-accent-orange/30 glow-blue shadow-lg'
                    : opt.type === 'Student Pass'
                    ? 'border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-500/30 glow-blue shadow-lg'
                    : 'border-tableau-blue bg-tableau-blue/10 ring-2 ring-tableau-blue/30 glow-blue shadow-lg'
                  : darkMode
                  ? 'glass border-white/10 hover:border-white/20'
                  : 'bg-gray-50 border-gray-150 hover:border-gray-250 shadow-sm'
              }`}
            >
              {opt.type === 'VIP Experience' && (
                <div className="absolute top-0 right-0 bg-accent-orange text-white font-mono text-[9px] font-bold px-3 py-1 rounded-bl-xl shadow">
                  RECOMMENDED FOR LEADERS
                </div>
              )}

              <div>
                {/* Header */}
                <div className="mb-4">
                  <span className={`text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full ${opt.badgeColor}`}>
                    {opt.type.toUpperCase()}
                  </span>
                  <h3 className={`text-2xl font-display font-extrabold mt-3 tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                    {opt.price}
                  </h3>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {opt.sub}
                  </p>
                </div>

                {/* Perks list */}
                <ul className="space-y-3 mb-8 pt-4 border-t border-gray-150 dark:border-white/5">
                  {opt.perks.map((perk, i) => (
                    <li key={i} className="flex gap-2.5 items-start text-xs font-sans leading-normal">
                      <Check className="w-4 h-4 text-tableau-blue flex-shrink-0 mt-0.5" />
                      <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Selection trigger */}
              <button
                onClick={() => {
                  if (opt.type === 'Student Pass') {
                    setActiveRole('student');
                  } else {
                    setActiveRole('delegate');
                    setTicketChoice(opt.type);
                  }
                }}
                className={`w-full py-2.5 rounded-xl font-display font-bold text-xs tracking-wide transition-all cursor-pointer ${
                  ((activeRole === 'delegate' && ticketChoice === opt.type) || (activeRole === 'student' && opt.type === 'Student Pass'))
                    ? 'bg-gradient-to-r from-tableau-blue to-accent-orange text-white'
                    : darkMode
                    ? 'border border-white/10 text-gray-300 hover:bg-white/5'
                    : 'border border-gray-250 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {((activeRole === 'delegate' && ticketChoice === opt.type) || (activeRole === 'student' && opt.type === 'Student Pass')) 
                  ? '✓ Selected Pass Tier' 
                  : 'Choose This Pass'}
              </button>
            </motion.div>
          ))}
        </div>

        {/* 2. Interactive Role Selection Bar */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="text-center mb-4">
            <label className={`block text-xs font-mono font-bold tracking-widest uppercase ${darkMode ? 'text-gray-300' : 'text-tableau-navy'}`}>
              SELECT YOUR CONFERENCE PARTICIPANT ROLE
            </label>
          </div>
          
          <div className={`p-1.5 rounded-2xl border flex flex-wrap gap-1 ${
            darkMode ? 'bg-[#0B1F33] border-white/10' : 'bg-gray-100 border-gray-200'
          }`}>
            {[
              { id: 'delegate', label: 'Regular Delegate', icon: Ticket, desc: 'Professional passes' },
              { id: 'student', label: 'Verified Student', icon: GraduationCap, desc: 'Subsidized passes' },
              { id: 'speaker', label: 'Breakout Speaker', icon: Mic, desc: 'Propose talk abstract' },
              { id: 'sponsor', label: 'Sponsor Partner', icon: Handshake, desc: 'Company credentials' },
              { id: 'volunteer', label: 'Crew Volunteer', icon: Heart, desc: 'Join operations squad' },
            ].map((role) => {
              const RoleIcon = role.icon;
              const isSelected = activeRole === role.id;
              return (
                <button
                  key={role.id}
                  onClick={() => {
                    setActiveRole(role.id as RegisterRole);
                    setSubmittedPass(null);
                  }}
                  className={`flex-1 min-w-[140px] py-3 px-3 rounded-xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-tableau-blue text-white shadow-lg font-bold'
                      : darkMode
                      ? 'text-gray-400 hover:text-white hover:bg-white/5'
                      : 'text-gray-600 hover:text-tableau-navy hover:bg-white'
                  }`}
                >
                  <RoleIcon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-tableau-blue'}`} />
                  <span className="text-[11px] font-sans whitespace-nowrap">{role.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Interactive Registration Wizard & Generated Ticket */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Registration Form / Pass display */}
          <div className="lg:col-span-8">
            {submittedPass ? (
              // Generated Admission Ticket Pass (Highly polished design layout)
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-1 max-w-xl mx-auto rounded-3xl bg-gradient-to-br from-tableau-blue to-accent-orange shadow-2xl relative overflow-hidden print:p-0"
              >
                
                {/* Physical Ticket Body container */}
                <div className={`p-6 sm:p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden ${
                  darkMode ? 'bg-tableau-navy' : 'bg-white'
                }`}>
                  
                  {/* Decorative background grids */}
                  <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#5BA4CF_1.5px,transparent_1.5px)] bg-[size:16px_16px]"></div>

                  {/* Top line brand */}
                  <div className="flex justify-between items-start pb-4 border-b border-dashed border-gray-200 dark:border-white/10 mb-6">
                    <div>
                      <span className="bg-gradient-to-r from-tableau-blue to-accent-orange text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded-md">
                        {submittedType === 'speaker' ? 'CFP SPEAKER PROPOSAL' : submittedType === 'volunteer' ? 'VOLUNTEER APPLICATION' : 'OFFICIAL ADMISSION PASS'}
                      </span>
                      <h4 className={`text-base font-display font-black mt-2 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                        BTUG Conference 2026
                      </h4>
                      <p className="text-[9px] font-mono text-gray-400 uppercase tracking-wider mt-0.5">
                        Bengaluru Tableau User Group
                      </p>
                    </div>
                    
                    {/* Circle badge */}
                    <div className="text-right flex flex-col items-end">
                      <span className={`text-xs font-mono font-extrabold px-3 py-1 rounded-lg ${
                        submittedType === 'speaker'
                          ? 'bg-accent-orange/15 text-accent-orange'
                          : submittedType === 'volunteer'
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : submittedType === 'student'
                          ? 'bg-teal-500/15 text-teal-400'
                          : 'bg-tableau-blue/15 text-tableau-blue'
                      }`}>
                        {submittedType === 'speaker' ? 'PRESENTER' : submittedType === 'volunteer' ? 'CREW' : submittedType === 'sponsor' ? 'SPONSOR' : 'DELEGATE'}
                      </span>
                    </div>
                  </div>

                  {/* Core Ticket Content Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 relative z-10">
                    <div>
                      <p className="text-[8px] font-mono text-gray-400 tracking-wider uppercase mb-1">
                        {submittedType === 'sponsor' ? 'PARTNER CONTACT' : 'PARTICIPANT NAME'}
                      </p>
                      <h5 className={`text-sm sm:text-base font-sans font-extrabold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                        {submittedPass.name}
                      </h5>
                      <p className="text-[10px] text-tableau-blue font-semibold mt-0.5">
                        {submittedType === 'speaker' ? submittedPass.jobTitle : submittedPass.jobTitle || 'Crew Squad'}
                      </p>
                      <p className="text-[10px] text-gray-400">
                        {submittedPass.company || 'Bengaluru Community'}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-[8px] font-mono text-gray-400 tracking-wider uppercase mb-1">REGISTRATION STATUS</p>
                      <h5 className={`text-xs font-sans font-bold flex items-center justify-end gap-1 ${
                        submittedType === 'speaker' || submittedType === 'volunteer' ? 'text-amber-500' : 'text-emerald-500'
                      }`}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{submittedType === 'speaker' || submittedType === 'volunteer' ? 'PENDING REVIEW' : 'CONFIRMED PASS'}</span>
                      </h5>
                      <p className="text-[10px] text-gray-400 mt-1">
                        Registered on {submittedPass.dateSubmitted || submittedPass.registrationDate}
                      </p>
                      <p className="text-[10px] text-tableau-blue font-mono font-bold mt-1">
                        {submittedType === 'speaker' ? 'Track: ' + submittedPass.track : submittedType === 'volunteer' ? 'Dept: ' + submittedPass.preferredArea : 'Seat Tier: ' + (submittedPass.ticketType || 'Standard')}
                      </p>
                    </div>
                  </div>

                  {submittedType === 'speaker' && (
                    <div className={`p-3 rounded-xl border mb-6 text-left ${darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150'}`}>
                      <p className="text-[8px] font-mono text-tableau-blue font-bold uppercase mb-1">PROPOSED SESSIONS ABSTRACT</p>
                      <h6 className={`text-xs font-sans font-bold mb-1 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                        "{submittedPass.sessionTitle}"
                      </h6>
                      <p className="text-[10px] text-gray-400 line-clamp-2 leading-relaxed">
                        {submittedPass.sessionDescription}
                      </p>
                    </div>
                  )}

                  {/* Bottom Ticket Barcode / QR Code row */}
                  <div className="pt-6 border-t border-dashed border-gray-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                    {/* Barcode representation */}
                    <div className="flex flex-col items-center sm:items-start gap-1">
                      {/* Barcode lines */}
                      <div className="flex gap-0.5 h-10 w-44 bg-gray-200 dark:bg-black/15 p-1 rounded">
                        {[1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 4, 1, 2, 1].map((w, idx) => (
                          <div
                            key={idx}
                            className={`h-full ${darkMode ? 'bg-white' : 'bg-tableau-navy'}`}
                            style={{ width: `${w * 1.5}px` }}
                          ></div>
                        ))}
                      </div>
                      <span className="text-[9px] font-mono text-gray-400">{submittedPass.ticketCode || `BTUG-REVIEW-${submittedPass.id.slice(-6)}`}</span>
                    </div>

                    {/* Circular QR Code graphic */}
                    <div className="w-16 h-16 rounded-xl bg-white p-1.5 flex items-center justify-center border border-gray-150">
                      {/* Abstract QR grid */}
                      <div className="grid grid-cols-5 gap-0.5 w-full h-full">
                        {Array.from({ length: 25 }).map((_, i) => (
                          <div
                            key={i}
                            className={`rounded-sm ${(i % 3 === 0 || i % 7 === 1 || i < 5 || i > 20 || i % 5 === 0) ? 'bg-tableau-navy' : 'bg-transparent'}`}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Print & Return Actions overlay */}
                <div className="flex gap-2 mt-4 print:hidden">
                  <button
                    onClick={handlePrint}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-tableau-navy hover:bg-tableau-navy/80 text-white text-xs font-mono font-bold border border-white/10 shadow cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Credential PDF</span>
                  </button>
                  <button
                    onClick={() => {
                      setSubmittedPass(null);
                      setSubmittedType(null);
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-mono font-bold border border-white/20 cursor-pointer"
                  >
                    <span>Register Another Guest</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              // Live Interactive Registration Form
              <div className={`p-6 sm:p-8 rounded-3xl border relative ${
                darkMode ? 'glass border-white/10 shadow-lg glow-blue' : 'bg-white border-gray-150 shadow-md'
              }`}>
                
                {/* Header info */}
                <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-gray-150 dark:border-white/5">
                  {activeRole === 'delegate' && <Ticket className="w-5 h-5 text-tableau-blue" />}
                  {activeRole === 'student' && <GraduationCap className="w-5 h-5 text-emerald-500" />}
                  {activeRole === 'speaker' && <Mic className="w-5 h-5 text-accent-orange" />}
                  {activeRole === 'sponsor' && <Handshake className="w-5 h-5 text-purple-400" />}
                  {activeRole === 'volunteer' && <Heart className="w-5 h-5 text-red-400" />}
                  
                  <div>
                    <h3 className={`text-base font-sans font-bold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                      {activeRole === 'delegate' && 'Regular Delegate pass'}
                      {activeRole === 'student' && 'Verified Student Pass'}
                      {activeRole === 'speaker' && 'Speaker Abstract Submissions'}
                      {activeRole === 'sponsor' && 'Corporate Sponsor Partnership'}
                      {activeRole === 'volunteer' && 'Join the Volunteer Squad'}
                    </h3>
                    <p className={`text-[11px] ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {activeRole === 'delegate' && `Secure standard seat and lunch buffet for ${ticketChoice}.`}
                      {activeRole === 'student' && 'Discounted student credentials. Must present active college ID on day of event.'}
                      {activeRole === 'speaker' && 'Pitch your presentation abstract to our Bangalore review board.'}
                      {activeRole === 'sponsor' && 'Choose a budget tier, list company goals, and register representatives.'}
                      {activeRole === 'volunteer' && 'Contribute behind-the-scenes to India\'s prime Tableau conference.'}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleRegisterRole} className="space-y-4">
                  
                  {/* --- RENDER FIELDS DYNAMICALLY --- */}
                  
                  {/* 1. Standard Personal Fields (Shared across all) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {activeRole === 'sponsor' ? 'CONTACT PERSON NAME *' : 'FULL NAME *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={activeRole === 'sponsor' ? 'e.g. Ramesh Kumar' : 'e.g. Anand Kumar'}
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                    <div>
                      <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {activeRole === 'sponsor' ? 'REPRESENTATIVE EMAIL *' : 'EMAIL ADDRESS *'}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. anand@outlook.com"
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                        }`}
                      />
                    </div>
                  </div>

                  {/* 2. Persona Specific Conditional Sub-Panels */}
                  
                  {/* DELEGATE ROLE FIELDS */}
                  {activeRole === 'delegate' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          COMPANY / ORGANIZATION
                        </label>
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="e.g. Infosys / Wipro"
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          JOB TITLE / DESIGNATION
                        </label>
                        <input
                          type="text"
                          value={jobTitle}
                          onChange={(e) => setJobTitle(e.target.value)}
                          placeholder="e.g. Analytics Engineer"
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        />
                      </div>
                    </div>
                  )}

                  {/* STUDENT ROLE FIELDS */}
                  {activeRole === 'student' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="sm:col-span-2">
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            COLLEGE / UNIVERSITY NAME *
                          </label>
                          <input
                            type="text"
                            required
                            value={collegeName}
                            onChange={(e) => setCollegeName(e.target.value)}
                            placeholder="e.g. RV College of Engineering, Bangalore"
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            STUDENT ID / ROLL NO. *
                          </label>
                          <input
                            type="text"
                            required
                            value={studentId}
                            onChange={(e) => setStudentId(e.target.value)}
                            placeholder="e.g. 1RV23CS045"
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          COURSE / SPECIALIZATION
                        </label>
                        <select
                          value={course}
                          onChange={(e) => setCourse(e.target.value)}
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        >
                          <option value="Computer Science / IT">Computer Science / IT Engineering</option>
                          <option value="Data Science & AI">Data Science & AI Specialization</option>
                          <option value="MCA / MSc Computer Applications">MCA / MSc Computer Applications</option>
                          <option value="MBA / Business Analytics">MBA / Business Analytics</option>
                          <option value="Statistics & Mathematics">Statistics & Mathematics</option>
                          <option value="Other Science / Commerce Track">Other Science / Commerce Track</option>
                        </select>
                      </div>
                    </>
                  )}

                  {/* SPONSOR ROLE FIELDS */}
                  {activeRole === 'sponsor' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            SPONSOR COMPANY NAME *
                          </label>
                          <input
                            type="text"
                            required
                            value={sponsorCompany}
                            onChange={(e) => setSponsorCompany(e.target.value)}
                            placeholder="e.g. Snowflake Inc."
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            REPRESENTATIVE TITLE / DESIGNATION
                          </label>
                          <input
                            type="text"
                            value={sponsorContactTitle}
                            onChange={(e) => setSponsorContactTitle(e.target.value)}
                            placeholder="e.g. Sales Director"
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            SPONSOR WEBSITE URL
                          </label>
                          <input
                            type="url"
                            value={sponsorWebsite}
                            onChange={(e) => setSponsorWebsite(e.target.value)}
                            placeholder="https://snowflake.com"
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>

                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            TARGET SPONSORSHIP TIER *
                          </label>
                          <select
                            value={sponsorTier}
                            onChange={(e) => setSponsorTier(e.target.value as any)}
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          >
                            <option value="Title Sponsor">Title Sponsor (INR 5,00,000+)</option>
                            <option value="Platinum">Platinum Partner (INR 3,00,000)</option>
                            <option value="Gold">Gold Partner (INR 1,50,000)</option>
                            <option value="Silver">Silver Partner (INR 75,000)</option>
                            <option value="Bronze">Bronze Partner (INR 40,000)</option>
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  {/* SPEAKER ROLE FIELDS */}
                  {activeRole === 'speaker' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            COMPANY / ORGANIZATION *
                          </label>
                          <input
                            type="text"
                            required
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="e.g. Salesforce India"
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            JOB TITLE / DESIGNATION *
                          </label>
                          <input
                            type="text"
                            required
                            value={jobTitle}
                            onChange={(e) => setJobTitle(e.target.value)}
                            placeholder="e.g. Solutions Architect"
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            TARGET TRACK
                          </label>
                          <select
                            value={speakerTrack}
                            onChange={(e) => setSpeakerTrack(e.target.value)}
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          >
                            <option value="Tableau Desktop">Tableau Desktop</option>
                            <option value="Tableau Next">Tableau Next (Pulse/Einstein)</option>
                            <option value="AI & Generative AI">AI & Generative AI</option>
                            <option value="Data Engineering">Data Engineering</option>
                            <option value="Visualization Design">Visualization Design</option>
                            <option value="Analytics Leadership">Analytics Leadership</option>
                          </select>
                        </div>
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            SKILL LEVEL
                          </label>
                          <select
                            value={speakerLevel}
                            onChange={(e) => setSpeakerLevel(e.target.value)}
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                            <option value="All Levels">All Levels</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          PROPOSED TALK / SESSION TITLE *
                        </label>
                        <input
                          type="text"
                          required
                          value={sessionTitle}
                          onChange={(e) => setSessionTitle(e.target.value)}
                          placeholder="e.g. Supercharging enterprise dashboards with real-time Tableau Pulse tracking"
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        />
                      </div>

                      <div>
                        <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          SESSION OUTLINE / BRIEF ABSTRACT *
                        </label>
                        <textarea
                          required
                          value={sessionDescription}
                          onChange={(e) => setSessionDescription(e.target.value)}
                          placeholder="Detail your proposed slide outline, key attendee takeaways, and live demos..."
                          rows={3}
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        />
                      </div>

                      <div>
                        <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          SHORT SPEAKER BIOGRAPHY
                        </label>
                        <textarea
                          value={speakerBio}
                          onChange={(e) => setSpeakerBio(e.target.value)}
                          placeholder="Introduce yourself, your BI accomplishments, and speaking experience..."
                          rows={2}
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        />
                      </div>

                      {/* Socials & Photo (Optional) */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            LINKEDIN URL (OPTIONAL)
                          </label>
                          <input
                            type="url"
                            value={speakerLinkedin}
                            onChange={(e) => setSpeakerLinkedin(e.target.value)}
                            placeholder="https://linkedin.com/in/username"
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            TWITTER URL (OPTIONAL)
                          </label>
                          <input
                            type="url"
                            value={speakerTwitter}
                            onChange={(e) => setSpeakerTwitter(e.target.value)}
                            placeholder="https://x.com/username"
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            PROFILE PHOTO URL (OPTIONAL)
                          </label>
                          <input
                            type="url"
                            value={speakerPhotoUrl}
                            onChange={(e) => setSpeakerPhotoUrl(e.target.value)}
                            placeholder="https://images.unsplash.com/photo-..."
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* VOLUNTEER ROLE FIELDS */}
                  {activeRole === 'volunteer' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            PHONE NUMBER *
                          </label>
                          <input
                            type="tel"
                            required
                            value={volunteerPhone}
                            onChange={(e) => setVolunteerPhone(e.target.value)}
                            placeholder="e.g. +91 98765 43210"
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                            }`}
                          />
                        </div>
                        <div>
                          <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            PREFERRED OPERATIONS AREA
                          </label>
                          <select
                            value={volunteerArea}
                            onChange={(e) => setVolunteerArea(e.target.value)}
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
                          YOUR PREVIOUS COMMUNITY EXPERIENCE
                        </label>
                        <textarea
                          value={volunteerExperience}
                          onChange={(e) => setVolunteerExperience(e.target.value)}
                          placeholder="Briefly tell us about any event coordination or analytics community work you've done..."
                          rows={2}
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        />
                      </div>

                      <div>
                        <label className={`block text-[10px] font-mono tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          MOTIVATION — WHY DO YOU WANT TO JOIN THE SQUAD?
                        </label>
                        <textarea
                          value={volunteerMotivation}
                          onChange={(e) => setVolunteerMotivation(e.target.value)}
                          placeholder="What inspires you to support BTUG Bengaluru?"
                          rows={2}
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-gray-50 border-gray-250 text-tableau-navy'
                          }`}
                        />
                      </div>
                    </>
                  )}

                  {/* Simulation/Help box */}
                  <div className={`p-4 rounded-xl border flex gap-3 items-center ${
                    darkMode ? 'bg-white/3 border-white/5' : 'bg-amber-50 border-amber-100'
                  }`}>
                    <Info className="w-5 h-5 text-accent-orange flex-shrink-0" />
                    <p className={`text-[10px] sm:text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-amber-800'}`}>
                      <strong>Sandbox Environment:</strong> Submitting this secure form saves real-time metadata to Firestore and instantly creates your validated participant badge!
                    </p>
                  </div>

                  {/* Submission Button */}
                  {paymentError && (
                    <div className="text-[10px] sm:text-xs text-rose-500 font-mono font-bold bg-rose-500/10 p-3 rounded-xl border border-rose-500/20 flex items-center gap-1.5 justify-center mb-3">
                      <span>Error: {paymentError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={paymentLoading}
                    className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-tableau-blue to-[#407fbc] hover:from-tableau-blue hover:to-accent-orange text-white font-display font-bold text-sm tracking-wide cursor-pointer shadow-lg shadow-tableau-blue/20 transition-all duration-300 ${
                      paymentLoading ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {paymentLoading ? (
                      <>
                        <span>Processing Payment...</span>
                        <Loader2 className="w-4 h-4 animate-spin" />
                      </>
                    ) : (
                      <>
                        <span>
                          {activeRole === 'delegate' && `Secure My ${ticketChoice}`}
                          {activeRole === 'student' && 'Register Subsidized Student Pass'}
                          {activeRole === 'speaker' && 'Submit Speaker Presentation Abstract'}
                          {activeRole === 'sponsor' && 'Register Corporate Sponsorship Pass'}
                          {activeRole === 'volunteer' && 'Submit Squad Volunteer Application'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Travel Logistics Guidelines Sidebar */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <h3 className={`text-lg font-sans font-bold mb-4 ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
              Travel & Logistics Guide
            </h3>

            {/* Logistics tab controls */}
            <div className="flex gap-1.5 flex-wrap">
              {[
                { id: 'metro', name: 'Metro' },
                { id: 'airport', name: 'Airport' },
                { id: 'parking', name: 'Parking' },
                { id: 'hotels', name: 'Hotels' },
                { id: 'accessibility', name: 'Access' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTravelTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-lg border text-[10px] font-mono transition-all cursor-pointer ${
                    activeTravelTab === tab.id
                      ? 'bg-tableau-blue/15 border-tableau-blue text-tableau-blue font-bold'
                      : darkMode
                      ? 'border-white/5 text-gray-400 hover:text-white bg-white/5'
                      : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            {/* Dynamic Logistics Details panels */}
            <div className={`p-5 rounded-2xl border text-xs leading-relaxed ${
              darkMode ? 'glass border-white/10 glow-blue shadow-lg' : 'bg-gray-50 border-gray-150'
            }`}>
              {activeTravelTab === 'metro' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Namma Metro Instructions</span>
                  </h4>
                  <p className="mb-2">
                    Taking the Metro is the most efficient travel method in Bengaluru.
                  </p>
                  <p className="font-semibold text-gray-400 dark:text-gray-300">
                    Closest Station:
                  </p>
                  <p className="mb-2">
                    <strong>Cubbon Park Metro Station</strong> (Purple Line), approximately 1.2 km from ITC Gardenia. Auto-rickshaws are readily available outside the station.
                  </p>
                </div>
              )}

              {activeTravelTab === 'airport' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <Bus className="w-3.5 h-3.5" />
                    <span>KIA Terminal Guide</span>
                  </h4>
                  <p className="mb-2">
                    Kempegowda International Airport (BLR) is approximately 36 km from the venue.
                  </p>
                  <p className="font-semibold text-gray-400 dark:text-gray-300">
                    Bus Transport:
                  </p>
                  <p className="mb-2">
                    Board Vayu Vajra KIA-14 buses, dropping off directly at Richmond Circle (300 meters from ITC Gardenia).
                  </p>
                  <p className="font-semibold text-gray-400 dark:text-gray-300">
                    Taxis:
                  </p>
                  <p>
                    App-based cabs (Uber, Ola, BluSmart) run 24/7. Average transit time is 60-90 minutes depending on hour.
                  </p>
                </div>
              )}

              {activeTravelTab === 'parking' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <Car className="w-3.5 h-3.5" />
                    <span>Parking & Valet</span>
                  </h4>
                  <p className="mb-2">
                    Complimentary Valet Parking is provided for all registered BTUG Conference pass holders at the main entrance of ITC Gardenia.
                  </p>
                  <p>
                    Please display your printed BTUG Digital Pass to the security guards at the outer gate to gain express vehicle access.
                  </p>
                </div>
              )}

              {activeTravelTab === 'hotels' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <Building className="w-3.5 h-3.5" />
                    <span>Nearby Lodging & Hotels</span>
                  </h4>
                  <p className="mb-2">
                    We suggest reserving rooms early. Recommended nearby options:
                  </p>
                  <ul className="space-y-1.5 list-disc pl-4 mb-2 font-sans text-[11px]">
                    <li><strong>ITC Gardenia</strong> (Venue, 5-star premium luxury)</li>
                    <li><strong>Ibis Bengaluru City Centre</strong> (Richmond Circle, budget business)</li>
                    <li><strong>JW Marriott Bengaluru</strong> (Vittal Mallya Rd, 5-star premium)</li>
                  </ul>
                </div>
              )}

              {activeTravelTab === 'accessibility' && (
                <div>
                  <h4 className="font-bold text-tableau-blue mb-2 flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Inclusivity & Accessibility</span>
                  </h4>
                  <p className="mb-2">
                    ITC Gardenia is fully wheelchair accessible. All speaker presentation halls feature zero-step entries, tactile path tiles, and dedicated front seating sections.
                  </p>
                  <p>
                    Contact any crew member wearing a "Squad" badge for on-site assistance.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
