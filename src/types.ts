/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Speaker {
  id: string;
  name: string;
  company: string;
  designation: string;
  sessionTitle: string;
  bio: string;
  photoUrl: string;
  linkedin: string;
  featured: boolean;
  twitter?: string;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  startTime: string; // e.g., "09:30 AM"
  endTime: string; // e.g., "10:15 AM"
  track: string; // Tableau Desktop, AI, Gen AI, etc.
  room: string; // "Hall A", "Hall B", etc.
  speakerId: string; // references Speaker.id
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels' | 'Intermediate to Advanced';
  isKeynote?: boolean;
}

export interface TrackInfo {
  id: string;
  name: string;
  description: string;
  iconName: string; // Name of Lucide icon
  difficulty: 'All Levels' | 'Intermediate to Advanced' | 'Advanced' | 'Beginner' | 'Intermediate';
  sessionsCount: number;
}

export interface Sponsor {
  id: string;
  name: string;
  logoUrl: string;
  tier: 'Title Sponsor' | 'Platinum' | 'Gold' | 'Silver' | 'Bronze' | 'Community Partner' | 'Academic Partner' | 'Media Partner';
  website: string;
}

export interface Volunteer {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  quote: string;
  journeyStep?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  imageUrl: string;
}

export interface Registration {
  id: string;
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  ticketType: string;
  ticketCode: string;
  registrationDate: string;
}

export interface SpeakerCFP {
  id: string;
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  bio: string;
  sessionTitle: string;
  sessionDescription: string;
  track: string;
  level: string;
  status: 'Pending' | 'Approved' | 'Declined';
  dateSubmitted: string;
  photoUrl?: string;
  linkedin?: string;
  twitter?: string;
}

export interface VolunteerApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  motivation: string;
  preferredArea: string;
  status: 'Pending' | 'Approved' | 'Declined';
  dateSubmitted: string;
}

export interface CommunityMedia {
  id: string;
  title: string;
  description?: string;
  type: 'image' | 'video';
  url: string;
  uploadedBy: string;
  uploadedAt: string;
  likes: number;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  subscribedAt: string;
}

