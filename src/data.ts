/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Speaker, Session, TrackInfo, Sponsor, Volunteer, BlogPost, CommunityMedia } from './types';

export const TRACKS_DATA: TrackInfo[] = [
  {
    id: 'tableau-desktop',
    name: 'Tableau Desktop Masterclass',
    description: 'Advanced calculations, parameter actions, dynamic zones, and dashboard formatting techniques.',
    iconName: 'LayoutGrid',
    difficulty: 'Intermediate to Advanced',
    sessionsCount: 4,
  },
  {
    id: 'tableau-cloud',
    name: 'Tableau Cloud & Server',
    description: 'Enterprise governance, user licensing, cloud administration, and security best practices.',
    iconName: 'Cloud',
    difficulty: 'Intermediate',
    sessionsCount: 3,
  },
  {
    id: 'tableau-prep',
    name: 'Tableau Prep & ETL',
    description: 'Data cleaning, prep flows, automation, and complex join/union logic.',
    iconName: 'Sliders',
    difficulty: 'Beginner',
    sessionsCount: 3,
  },
  {
    id: 'tableau-next',
    name: 'Tableau Next (Pulse & Einstein)',
    description: 'The future of analytics: AI-driven insights, metric tracking, and next-gen semantic layers.',
    iconName: 'Zap',
    difficulty: 'All Levels',
    sessionsCount: 4,
  },
  {
    id: 'ai-gen-ai',
    name: 'AI & Generative AI',
    description: 'Integrating LLMs, GPT-powered dashboard summaries, and AI-assisted SQL generation.',
    iconName: 'Cpu',
    difficulty: 'Intermediate to Advanced',
    sessionsCount: 5,
  },
  {
    id: 'agentforce',
    name: 'Agentforce & Salesforce',
    description: 'Building intelligent AI agents that execute workflows and generate Tableau summaries automatically.',
    iconName: 'Bot',
    difficulty: 'Intermediate',
    sessionsCount: 3,
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering & SQL',
    description: 'Modern data stack pipelines, warehousing, and optimal data modeling for fast dashboard rendering.',
    iconName: 'Database',
    difficulty: 'Advanced',
    sessionsCount: 4,
  },
  {
    id: 'snowflake-databricks',
    name: 'Snowflake & Databricks',
    description: 'Zero-copy cloning, Delta tables, cloud performance tuning, and direct query optimization.',
    iconName: 'Layers',
    difficulty: 'Advanced',
    sessionsCount: 3,
  },
  {
    id: 'python-viz',
    name: 'Python & Viz Design',
    description: 'Extending analytics with TabPy, Seaborn integrations, and UX/UI principles for visual design.',
    iconName: 'Code',
    difficulty: 'All Levels',
    sessionsCount: 4,
  },
  {
    id: 'analytics-leadership',
    name: 'Analytics Leadership & Career',
    description: 'Scaling data culture, setting up a CoE (Center of Excellence), and accelerating data careers.',
    iconName: 'TrendingUp',
    difficulty: 'All Levels',
    sessionsCount: 3,
  },
];

export const SPEAKERS_DATA: Speaker[] = [
  {
    id: 'spk-1',
    name: 'Priya Sharma',
    company: 'Salesforce & Tableau',
    designation: 'Principal Solutions Architect & Visionary',
    sessionTitle: 'Opening Keynote: The Dawn of Agentic Analytics & Tableau Pulse',
    bio: 'Priya is a leading authority on Tableau cloud transitions and AI integration. With 12+ years of enterprise data strategy experience, she guides Fortune 500 teams in transforming static reports into agentic workflows.',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    linkedin: 'https://linkedin.com',
    featured: true,
  },
  {
    id: 'spk-2',
    name: 'Amit Patel',
    company: 'DataFam Community & BTUG Co-Lead',
    designation: 'Tableau Visionary & Analytics Director',
    sessionTitle: 'Masterclass: Crafting Immersive UI/UX directly in Tableau Desktop',
    bio: 'Amit has been crowned a Tableau Visionary three times and is deeply passionate about dashboard user-experience. He specializes in designing custom layouts that mimic native web apps.',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
    linkedin: 'https://linkedin.com',
    featured: true,
  },
  {
    id: 'spk-3',
    name: 'Dr. Rohan Deshmukh',
    company: 'Bengaluru AI Research',
    designation: 'Chief AI Research Scientist',
    sessionTitle: 'Generative AI: Injecting LLMs and Vector Search inside Tableau Workbooks',
    bio: 'Dr. Rohan holds a Ph.D. in Machine Learning and conducts cutting-edge research in natural language processing. He advises startups and community groups on modern agentic architectures.',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    linkedin: 'https://linkedin.com',
    featured: true,
  },
  {
    id: 'spk-4',
    name: 'Sneha Nair',
    company: 'Snowflake',
    designation: 'Lead DevRel & Data Architect',
    sessionTitle: 'Snowflake + Tableau: Optimizing Direct Queries for Billions of Rows',
    bio: 'Sneha coordinates developers globally at Snowflake. She is an expert in zero-copy cloning, material views, and query-caching paradigms that accelerate dashboards to sub-second load times.',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    linkedin: 'https://linkedin.com',
    featured: true,
  },
  {
    id: 'spk-5',
    name: 'Vikram Malhotra',
    company: 'Databricks',
    designation: 'Principal Analytics Engineer',
    sessionTitle: 'Connecting Tableau Prep to Databricks Lakehouse: Clean ETL Pipelines',
    bio: 'Vikram lives and breathes Spark, Delta Lakes, and data prep flows. He loves helping data analysts write Python extensions (TabPy) that drive complex forecasting computations.',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    linkedin: 'https://linkedin.com',
    featured: false,
  },
  {
    id: 'spk-6',
    name: 'Anjali Rao',
    company: 'Cognizant',
    designation: 'VP of Analytics & Insights',
    sessionTitle: 'Scaling a Data Center of Excellence (CoE) in a Multi-national Corporation',
    bio: 'Anjali directs a team of 400+ data professionals. She advocates for data literacy, active community engagement, and data democratization models across global delivery structures.',
    photoUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400',
    linkedin: 'https://linkedin.com',
    featured: false,
  },
  {
    id: 'spk-7',
    name: 'Karthik Kumar',
    company: 'Intellect Data Labs',
    designation: 'Founder & CEO',
    sessionTitle: 'Agentforce Blueprint: Driving Dynamic Actions from Dashboard Triggers',
    bio: 'Karthik has engineered predictive tools for over a decade. His latest focus is Salesforce Agentforce, connecting analytics dashboards to direct autonomous trigger engines.',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    linkedin: 'https://linkedin.com',
    featured: false,
  },
  {
    id: 'spk-8',
    name: 'Meera Iyer',
    company: 'Independent Viz Consultant',
    designation: 'Tableau Design Champion',
    sessionTitle: 'Figma to Tableau: Creating High-Fidelity Wireframes and Dashboards',
    bio: 'Meera is a visualization designer known for award-winning Tableau Public visualizations. She translates complex datasets into beautiful, narrative-driven scrollytelling web content.',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    linkedin: 'https://linkedin.com',
    featured: false,
  }
];

export const SESSIONS_DATA: Session[] = [
  {
    id: 'sess-1',
    title: 'Opening Ceremony & Community Kickoff',
    description: 'Welcome notes, community highlights, goals of BTUG Conference 2026, and acknowledgements of sponsors and organizers.',
    startTime: '10:00 AM',
    endTime: '10:30 AM',
    track: 'Community Sessions',
    room: 'Main Arena',
    speakerId: 'spk-2',
    level: 'All Levels',
    isKeynote: true,
  },
  {
    id: 'sess-2',
    title: 'Opening Keynote: The Dawn of Agentic Analytics & Tableau Pulse',
    description: 'How AI Agents, metric layers, and automated alerts are revolutionizing standard data delivery. Explore Tableau Pulse Live demo.',
    startTime: '10:30 AM',
    endTime: '11:25 AM',
    track: 'Tableau Next (Pulse & Einstein)',
    room: 'Main Arena',
    speakerId: 'spk-1',
    level: 'All Levels',
    isKeynote: true,
  },
  {
    id: 'sess-3',
    title: 'Networking & Exhibition Break',
    description: 'Grab a coffee, explore the sponsor booths, meet the exhibitors, and check out the Tableau Public Viz Gallery.',
    startTime: '11:25 AM',
    endTime: '11:45 AM',
    track: 'Community Sessions',
    room: 'Exhibition Hall',
    speakerId: '',
    level: 'All Levels',
  },
  {
    id: 'sess-4',
    title: 'Masterclass: Crafting Immersive UI/UX directly in Tableau Desktop',
    description: 'Learn dynamic zone visibility, beautiful custom grid padding, navigation patterns, and custom buttons inside Tableau without complex coding.',
    startTime: '11:45 AM',
    endTime: '12:30 PM',
    track: 'Tableau Desktop Masterclass',
    room: 'Hall A (Tableau Pro)',
    speakerId: 'spk-2',
    level: 'Intermediate to Advanced',
  },
  {
    id: 'sess-5',
    title: 'Generative AI: Injecting LLMs and Vector Search inside Tableau Workbooks',
    description: 'Learn the architectural blueprint of feeding business dashboards with live semantic vectors, customized text summaries, and conversational search capabilities.',
    startTime: '11:45 AM',
    endTime: '12:30 PM',
    track: 'AI & Generative AI',
    room: 'Hall B (Next-Gen AI)',
    speakerId: 'spk-3',
    level: 'Advanced',
  },
  {
    id: 'sess-6',
    title: 'Snowflake + Tableau: Optimizing Direct Queries for Billions of Rows',
    description: 'Tips and tricks on Snowflake cluster structures, micro-partitioning, materialized views, and optimizing custom SQL schemas in Tableau.',
    startTime: '12:35 PM',
    endTime: '01:20 PM',
    track: 'Snowflake & Databricks',
    room: 'Hall A (Tableau Pro)',
    speakerId: 'spk-4',
    level: 'Advanced',
  },
  {
    id: 'sess-7',
    title: 'Agentforce Blueprint: Driving Dynamic Actions from Dashboard Triggers',
    description: 'Discover how to implement Salesforce Agentforce, connecting user insights to active automation tasks directly from your visual interface.',
    startTime: '12:35 PM',
    endTime: '01:20 PM',
    track: 'Agentforce & Salesforce',
    room: 'Hall B (Next-Gen AI)',
    speakerId: 'spk-7',
    level: 'Intermediate',
  },
  {
    id: 'sess-8',
    title: 'Grand Lunch and Community Face-off',
    description: 'Buffet lunch. Network with attendees. Join the "Iron Viz Bengaluru" lightning pitch challenge during lunch.',
    startTime: '01:20 PM',
    endTime: '02:20 PM',
    track: 'Community Sessions',
    room: 'Dining Arena & Main Stage',
    speakerId: '',
    level: 'All Levels',
  },
  {
    id: 'sess-9',
    title: 'Connecting Tableau Prep to Databricks Lakehouse: Clean ETL Pipelines',
    description: 'Practical walkthrough of streaming ingestion from Databricks into Tableau Cloud using optimized Tableau Prep pipelines and scheduled flows.',
    startTime: '02:20 PM',
    endTime: '03:05 PM',
    track: 'Data Engineering & SQL',
    room: 'Hall B (Next-Gen AI)',
    speakerId: 'spk-5',
    level: 'Intermediate to Advanced',
  },
  {
    id: 'sess-10',
    title: 'Figma to Tableau: Creating High-Fidelity Wireframes and Dashboards',
    description: 'A design-first session highlighting visual hierarchies, custom layout grids, font structures, color accessibility, and UI standards.',
    startTime: '02:20 PM',
    endTime: '03:05 PM',
    track: 'Python & Viz Design',
    room: 'Hall A (Tableau Pro)',
    speakerId: 'spk-8',
    level: 'All Levels',
  },
  {
    id: 'sess-11',
    title: 'Scaling a Data Center of Excellence (CoE) in a Multi-national Corporation',
    description: 'How to build analytics communities within large-scale operations. Addressing data governance, licensing audits, and data literacy rewards programs.',
    startTime: '03:10 PM',
    endTime: '03:55 PM',
    track: 'Analytics Leadership & Career',
    room: 'Hall A (Tableau Pro)',
    speakerId: 'spk-6',
    level: 'All Levels',
  },
  {
    id: 'sess-12',
    title: 'Interactive Community Panel & Iron Viz Awards',
    description: 'Discussion on the state of Modern Analytics in India. Prize distribution for Iron Viz, community leaders appreciation, and volunteer recognitions.',
    startTime: '03:55 PM',
    endTime: '04:35 PM',
    track: 'Community Sessions',
    room: 'Main Arena',
    speakerId: 'spk-2',
    level: 'All Levels',
  },
  {
    id: 'sess-13',
    title: 'Networking Dinner & Cultural Showcase',
    description: 'Wind down with professional colleagues over delicious local food, ambient music, and drinks.',
    startTime: '04:35 PM',
    endTime: '05:00 PM',
    track: 'Community Sessions',
    room: 'Exhibition Hall & Lawn',
    speakerId: '',
    level: 'All Levels',
  }
];

export const SPONSORS_DATA: Sponsor[] = [
  // Title
  {
    id: 'spon-1',
    name: 'Salesforce',
    logoUrl: 'https://images.unsplash.com/photo-1614680376593-902f74fa0d41?auto=format&fit=crop&q=80&w=200', // Salesforce placeholder
    tier: 'Title Sponsor',
    website: 'https://salesforce.com',
  },
  // Platinum
  {
    id: 'spon-2',
    name: 'Snowflake',
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200', // Snowflake placeholder
    tier: 'Platinum',
    website: 'https://snowflake.com',
  },
  {
    id: 'spon-3',
    name: 'Databricks',
    logoUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=200', // Databricks placeholder
    tier: 'Platinum',
    website: 'https://databricks.com',
  },
  // Gold
  {
    id: 'spon-4',
    name: 'Cognizant',
    logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=200',
    tier: 'Gold',
    website: 'https://cognizant.com',
  },
  {
    id: 'spon-5',
    name: 'Intellect Data Labs',
    logoUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=200',
    tier: 'Gold',
    website: 'https://intellect.com',
  },
  // Silver
  {
    id: 'spon-6',
    name: 'Biztory',
    logoUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=200',
    tier: 'Silver',
    website: 'https://biztory.com',
  },
  {
    id: 'spon-7',
    name: 'The Information Lab',
    logoUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=200',
    tier: 'Silver',
    website: 'https://theinformationlab.com',
  },
  // Bronze
  {
    id: 'spon-8',
    name: 'Vizalytics',
    logoUrl: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=200',
    tier: 'Bronze',
    website: 'https://vizalytics.com',
  },
  // Community & Academic & Media
  {
    id: 'spon-9',
    name: 'Bengaluru Tableau User Group',
    logoUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=200',
    tier: 'Community Partner',
    website: 'https://tableau.com',
  },
  {
    id: 'spon-10',
    name: 'RV College of Engineering',
    logoUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=200',
    tier: 'Academic Partner',
    website: 'https://rvce.edu.in',
  },
  {
    id: 'spon-11',
    name: 'Analytics India Magazine',
    logoUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=200',
    tier: 'Media Partner',
    website: 'https://analyticsindiamag.com',
  }
];

export const VOLUNTEERS_DATA: Volunteer[] = [
  {
    id: 'vol-1',
    name: 'Ketan Patel',
    role: 'Lead Track Facilitator',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
    quote: 'Being part of BTUG volunteer squad opened doors for me that changed my analytics path. From coordinating rooms to speaking with Visionaries, it has been an incredible ride!',
    journeyStep: 'Event Day Coordination'
  },
  {
    id: 'vol-2',
    name: 'Divya Hedge',
    role: 'Sponsor Liaison',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    quote: 'The leadership path in the BTUG community teaches real organizational and networking skills. I got to collaborate directly with Salesforce executives!',
    journeyStep: 'Leadership & Speaker Care'
  },
  {
    id: 'vol-3',
    name: 'Rohan Sen',
    role: 'Technical Ops Lead',
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    quote: 'Setting up the TabPy servers and managing the hands-on labs with over 100+ concurrent users was a massive but rewarding engineering milestone for me.',
    journeyStep: 'Training & Setup'
  },
  {
    id: 'vol-4',
    name: 'Anjali Sharma',
    role: 'Registration Coordinator',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    quote: 'Welcoming 500+ attendees with seamless ticket scanning and custom merchandise bags on conference morning was pure adrenaline!',
    journeyStep: 'Event Day Coordination'
  },
  {
    id: 'vol-5',
    name: 'Vikram Malhotra',
    role: 'Speaker Liaison',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    quote: 'Directly supporting global Tableau Zen Masters and ensuring their presentations run flawlessly on the main stage was an unforgettable experience.',
    journeyStep: 'Leadership & Speaker Care'
  },
  {
    id: 'vol-6',
    name: 'Kavitha Rao',
    role: 'Social Media Anchor',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400',
    quote: 'Broadcasting live keynotes and running the offline interactive community quiz was a fantastic way to connect with both local and global BTUG members.',
    journeyStep: 'Event Day Coordination'
  }
];

export const FAQS_DATA = [
  {
    question: 'When and where is the BTUG Conference 2026 taking place?',
    answer: 'The conference is scheduled for Friday, August 28, 2026, from 10:00 AM to 5:00 PM IST. It will take place at the ITC Gardenia, Bengaluru—conveniently situated in the heart of the city.',
    category: 'General'
  },
  {
    question: 'Is the event hybrid or in-person only?',
    answer: 'The event is strictly in-person to maximize networking, hands-on collaborations, and local community bonding. However, keynotes and featured sessions will be recorded and shared post-event for registered virtual pass holders.',
    category: 'General'
  },
  {
    question: 'How do I submit a presentation topic for Call for Speakers?',
    answer: 'You can submit your abstracts via our Call for Speakers form on this website. Submissions close on August 1, 2026. Selection announcements will be sent out on August 10, 2026.',
    category: 'Speakers'
  },
  {
    question: 'Are there any registration fees for attending?',
    answer: 'We offer a Standard Pass, a VIP Pass (including Speaker Dinner Access), and a subsidized Student Pass for verified college students. Early bird discount pricing is available until July 31, 2026.',
    category: 'Tickets'
  },
  {
    question: 'What are the travel and parking details at the venue?',
    answer: 'Valet parking is complimentary for conference ticket holders at ITC Gardenia. If commuting via Metro, Cubbon Park Metro Station is the closest (approximately 1.2 km away). Travel instructions from Kempegowda International Airport are provided in our Travel section.',
    category: 'Venue'
  },
  {
    question: 'Will there be hands-on labs?',
    answer: 'Yes! We have dedicated Hands-on Labs. Please bring your own laptop with Tableau Desktop and Prep pre-installed. Free trial licenses will be supplied by our volunteers on event morning.',
    category: 'Agenda'
  }
];

export const RESOURCES_DATA = [
  {
    title: 'Advanced LOD Calculations Handbook',
    type: 'Tableau Workbook',
    size: '14.2 MB',
    link: '#',
    category: 'Tableau Workbooks'
  },
  {
    title: 'BTUG 2026 Custom Figma Dashboard Template',
    type: 'Design Asset (Figma)',
    size: '5.6 MB',
    link: '#',
    category: 'Datasets'
  },
  {
    title: 'Superstore Bengaluru Metro Expansion Dataset',
    type: 'CSV Dataset',
    size: '1.2 MB',
    link: '#',
    category: 'Datasets'
  },
  {
    title: 'Gen AI + Tableau TabPy Python Script Toolkit',
    type: 'Python Scripts',
    size: '45 KB',
    link: '#',
    category: 'Learning Paths'
  },
  {
    title: 'Tableau Certified Data Analyst Prep Guide',
    type: 'PDF Ebook',
    size: '8.4 MB',
    link: '#',
    category: 'Certification Resources'
  },
  {
    title: 'Monthly BTUG Community Newsletter (June 2026)',
    type: 'Newsletter',
    size: 'Online',
    link: '#',
    category: 'Community Newsletter'
  }
];

export const BLOG_DATA: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'How Tableau Pulse is Changing Data Literacy for Everyone',
    excerpt: 'Deep dive into semantic metric summaries and automated insights delivered straight to Slack and email.',
    content: 'Tableau Pulse represents a monumental shift in how business users digest metrics. Instead of clicking through filters in complex dashboards, users receive natural language summaries and automated AI-driven alerts about metric anomalies...',
    date: 'June 18, 2026',
    author: 'Priya Sharma',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'blog-2',
    title: 'Designing Beautiful Dashboard Frameworks: Figmas Role',
    excerpt: 'Learn the exact wireframing grid structure to translate responsive mockups directly into Tableau nested containers.',
    content: 'Dashboard UI design is often an afterthought, but data visualization without crisp UX fails to drive engagement. By mimicking web layouts, utilizing generous negative space, and pairing modern sans-serif typefaces, we create tools users love...',
    date: 'May 25, 2026',
    author: 'Meera Iyer',
    imageUrl: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=400'
  }
];

export const COMMUNITY_MEDIA_DATA: CommunityMedia[] = [
  {
    id: 'media-1',
    title: 'Opening Ceremony Crowd',
    description: 'The energy in the main auditorium during the opening keynote address was absolutely electric! Over 500+ attendees joined.',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
    uploadedBy: 'BTUG Admin',
    uploadedAt: 'June 25, 2026',
    likes: 24
  },
  {
    id: 'media-2',
    title: 'Tableau Pulse Keynote Overview',
    description: 'Quick walkthrough of the new AI features and automated summaries showcased during our first keynote presentation.',
    type: 'video',
    url: 'https://www.youtube.com/embed/8G_Z9C9U42o',
    uploadedBy: 'Kavitha Rao',
    uploadedAt: 'June 26, 2026',
    likes: 42
  },
  {
    id: 'media-3',
    title: 'Squad Morning Briefing',
    description: 'Our enthusiastic volunteer squad getting briefed for a busy day of sessions, labs, and attendee support.',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=600',
    uploadedBy: 'Rohan Sen',
    uploadedAt: 'June 26, 2026',
    likes: 18
  },
  {
    id: 'media-4',
    title: 'Dashboard Design Workshop',
    description: 'Highlights from the Figma dashboard mockup to nested containers translation session.',
    type: 'video',
    url: 'https://www.youtube.com/embed/fDofR_0XjSg',
    uploadedBy: 'Meera Iyer',
    uploadedAt: 'June 27, 2026',
    likes: 31
  },
  {
    id: 'media-5',
    title: 'Attendee Exchange Huddle',
    description: 'Attendees exchanging ideas, LinkedIn profiles, and dashboard hacks during the morning networking coffee break.',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600',
    uploadedBy: 'Anjali Sharma',
    uploadedAt: 'June 27, 2026',
    likes: 15
  },
  {
    id: 'media-6',
    title: 'Iron Viz Grand Champion Announcement',
    description: 'The high-stakes moment when the champion of the annual Bengaluru Iron Viz was crowned on stage.',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
    uploadedBy: 'BTUG Admin',
    uploadedAt: 'June 28, 2026',
    likes: 56
  }
];

