/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Download, FileText, Check, Database, Award, 
  Mail, BookOpen, Upload, Play, Heart, Film, Image as ImageIcon, 
  Plus, Sparkles, User, HelpCircle, X, Camera
} from 'lucide-react';
import { CommunityMedia } from '../types';

interface ResourcesProps {
  darkMode: boolean;
  resourcesList: Array<{ title: string; type: string; size: string; link: string; category: string }>;
  communityMedia: CommunityMedia[];
  onAddMedia: (media: CommunityMedia) => Promise<void>;
  onLikeMedia: (id: string, newLikes: number) => Promise<void>;
}

export default function ResourcesSection({ 
  darkMode, 
  resourcesList, 
  communityMedia, 
  onAddMedia, 
  onLikeMedia 
}: ResourcesProps) {
  // Navigation Sub-menu Tabs: 'downloads' or 'gallery'
  const [activeTab, setActiveTab] = useState<'downloads' | 'gallery'>('downloads');

  // Downloads Hub States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [downloadingIndex, setDownloadingIndex] = useState<number | null>(null);

  // Gallery Sub-menu Upload States
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newType, setNewType] = useState<'image' | 'video'>('image');
  const [newUrl, setNewUrl] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [selectedPreview, setSelectedPreview] = useState<CommunityMedia | null>(null);

  const categories = ['All', 'Tableau Workbooks', 'Datasets', 'Learning Paths', 'Certification Resources', 'Community Newsletter'];

  // Filter downloads
  const filteredResources = resourcesList.filter(res => {
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      res.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || res.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDownload = (index: number) => {
    setDownloadingIndex(index);
    setTimeout(() => {
      setDownloadingIndex(null);
    }, 2000);
  };

  const getIcon = (category: string) => {
    switch (category) {
      case 'Tableau Workbooks':
        return BookOpen;
      case 'Datasets':
        return Database;
      case 'Certification Resources':
        return Award;
      case 'Community Newsletter':
        return Mail;
      default:
        return FileText;
    }
  };

  // Video/Image thumbnail helper
  const getMediaThumbnail = (item: CommunityMedia) => {
    if (item.type === 'image') return item.url;
    // Extract YouTube ID if possible
    const ytMatch = item.url.match(/(?:embed\/|v=|vi\/|youtu\.be\/|\/v\/|\/e\/|watch\?v(?:[-&=_a-zA-Z0-9]*))([_a-zA-Z0-9-]{11})/);
    if (ytMatch && ytMatch[1]) {
      return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
    }
    return 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600';
  };

  // Upload validation & submission handler
  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError('');
    setUploadSuccess(false);

    // Validate inputs
    if (!newTitle.trim()) return setUploadError('Title is required.');
    if (newTitle.length > 200) return setUploadError('Title cannot exceed 200 characters.');
    if (!newUrl.trim()) return setUploadError('Media URL is required.');
    if (newUrl.length > 1000) return setUploadError('Media URL cannot exceed 1000 characters.');
    if (!newAuthor.trim()) return setUploadError('Your name is required.');
    if (newAuthor.length > 200) return setUploadError('Your name cannot exceed 200 characters.');
    if (newDescription.length > 1000) return setUploadError('Description cannot exceed 1000 characters.');

    // Validate URL formatting a bit
    if (!newUrl.startsWith('http://') && !newUrl.startsWith('https://')) {
      return setUploadError('Media URL must start with http:// or https://');
    }

    // Convert standard YouTube watch link to embed link if it is a video
    let formattedUrl = newUrl;
    if (newType === 'video') {
      const ytMatch = newUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([_a-zA-Z0-9-]{11})/);
      if (ytMatch && ytMatch[1]) {
        formattedUrl = `https://www.youtube.com/embed/${ytMatch[1]}`;
      } else {
        return setUploadError('Please provide a valid YouTube video URL or embed link.');
      }
    }

    const newMediaItem: CommunityMedia = {
      id: `media-${Date.now()}`,
      title: newTitle.trim(),
      description: newDescription.trim() || undefined,
      type: newType,
      url: formattedUrl,
      uploadedBy: newAuthor.trim(),
      uploadedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      likes: 0
    };

    try {
      await onAddMedia(newMediaItem);
      setUploadSuccess(true);
      // Reset form
      setNewTitle('');
      setNewDescription('');
      setNewUrl('');
      setNewAuthor('');
      setTimeout(() => {
        setIsUploadOpen(false);
        setUploadSuccess(false);
      }, 1500);
    } catch (err) {
      console.error(err);
      setUploadError('Failed to upload. Please try again.');
    }
  };

  const handleLike = async (e: React.MouseEvent, item: CommunityMedia) => {
    e.stopPropagation();
    const isLiked = likedIds.includes(item.id);
    if (isLiked) {
      setLikedIds(prev => prev.filter(id => id !== item.id));
      await onLikeMedia(item.id, Math.max(0, item.likes - 1));
    } else {
      setLikedIds(prev => [...prev, item.id]);
      await onLikeMedia(item.id, item.likes + 1);
    }
  };

  return (
    <section
      id="resources"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-[#0b1625]' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">RESOURCE CENTER</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            DataFam Reference & Engagement Hub
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Access technical files, and view or contribute to our shared community photo and video highlights.
          </p>
        </div>

        {/* SUB-MENU NAVIGATION TABS */}
        <div className="flex justify-center mb-10">
          <div className={`p-1.5 rounded-2xl flex items-center border ${
            darkMode ? 'bg-[#0f2035] border-white/5' : 'bg-gray-100 border-gray-200'
          }`}>
            <button
              onClick={() => setActiveTab('downloads')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'downloads'
                  ? 'bg-tableau-blue text-white shadow-lg'
                  : darkMode
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-tableau-navy'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Technical Downloads</span>
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'gallery'
                  ? 'bg-tableau-blue text-white shadow-lg'
                  : darkMode
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-tableau-navy'
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>Community Media Gallery</span>
            </button>
          </div>
        </div>

        {/* TAB CONTENTS */}
        <AnimatePresence mode="wait">
          {activeTab === 'downloads' ? (
            <motion.div
              key="downloads-hub"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              {/* Search & Category Filter Controls */}
              <div className={`p-5 rounded-2xl border mb-8 flex flex-col md:flex-row gap-4 items-center justify-between ${
                darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-150 shadow-sm'
              }`}>
                {/* Search bar */}
                <div className="relative w-full md:max-w-md">
                  <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search workbooks, datasets, study guides..."
                    className={`w-full text-xs pl-10 pr-4 py-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                      darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-250 text-tableau-navy'
                    }`}
                  />
                </div>

                {/* Category Scroller */}
                <div className="flex gap-2 overflow-x-auto pb-1 w-full md:w-auto scrollbar-thin scrollbar-thumb-gray-300">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-2 rounded-xl text-[10px] font-mono border whitespace-nowrap transition-all ${
                        selectedCategory === cat
                          ? 'bg-tableau-blue border-tableau-blue text-white font-bold'
                          : darkMode
                          ? 'border-white/5 text-gray-400 bg-white/3 hover:border-white/15 hover:bg-white/5'
                          : 'border-gray-200 text-gray-500 bg-white hover:bg-gray-50'
                      }`}
                    >
                      {cat === 'All' ? 'All Resources' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resources Grid List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.length === 0 ? (
                  <div className="p-12 text-center rounded-2xl border border-dashed border-gray-200 dark:border-white/10 col-span-3">
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      No resources found matching your search. Try different filters.
                    </p>
                  </div>
                ) : (
                  filteredResources.map((res, index) => {
                    const ResIcon = getIcon(res.category);
                    const isDownloading = downloadingIndex === index;

                    return (
                      <div
                        key={index}
                        className={`p-5 rounded-2xl border flex flex-col justify-between transition-all ${
                          darkMode
                            ? 'bg-white/5 border-white/5 hover:border-tableau-blue/30 shadow-lg'
                            : 'bg-gray-50 border-gray-150 hover:bg-white hover:border-tableau-blue/20 hover:shadow-md'
                        }`}
                      >
                        <div className="flex gap-4 items-start mb-4">
                          <div className="w-10 h-10 rounded-xl bg-tableau-blue/10 text-tableau-blue flex items-center justify-center flex-shrink-0">
                            <ResIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[8px] font-mono text-gray-400 uppercase tracking-widest">
                              {res.category}
                            </span>
                            <h4 className={`text-xs sm:text-sm font-sans font-extrabold line-clamp-2 mt-0.5 ${
                              darkMode ? 'text-white' : 'text-tableau-navy'
                            }`}>
                              {res.title}
                            </h4>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-150 dark:border-white/5 flex items-center justify-between">
                          <span className="text-[10px] font-mono text-gray-400">
                            Format: {res.type} • {res.size}
                          </span>

                          <button
                            onClick={() => handleDownload(index)}
                            disabled={isDownloading}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold border transition-all ${
                              isDownloading
                                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                                : darkMode
                                ? 'border-white/10 text-gray-300 hover:bg-white/5 hover:border-tableau-blue/40'
                                : 'border-gray-250 text-gray-600 hover:bg-gray-100'
                            }`}
                          >
                            {isDownloading ? (
                              <>
                                <Check className="w-3.5 h-3.5 animate-pulse" />
                                <span>Started!</span>
                              </>
                            ) : (
                              <>
                                <Download className="w-3.5 h-3.5" />
                                <span>Download</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="gallery-submenu"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Top Bar for Upload & Header */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl border border-dashed border-tableau-blue/30 bg-tableau-blue/5">
                <div className="text-center sm:text-left">
                  <h3 className={`text-sm font-extrabold flex items-center justify-center sm:justify-start gap-1.5 ${
                    darkMode ? 'text-white' : 'text-tableau-navy'
                  }`}>
                    <Sparkles className="w-4 h-4 text-accent-orange" />
                    <span>Engage with the Community!</span>
                  </h3>
                  <p className="text-[10px] text-gray-400 mt-1 max-w-md">
                    Got highlights from the keynote, training sessions, or volunteer activities? Share your images or YouTube video links with everyone!
                  </p>
                </div>
                
                <button
                  onClick={() => setIsUploadOpen(!isUploadOpen)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-tableau-blue to-tableau-blue hover:to-accent-orange text-white text-xs font-bold shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {isUploadOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{isUploadOpen ? 'Cancel Upload' : 'Share Photo/Video'}</span>
                </button>
              </div>

              {/* Collapsible Upload Form Wizard */}
              <AnimatePresence>
                {isUploadOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <form 
                      onSubmit={handleUploadSubmit} 
                      className={`p-6 rounded-2xl border ${
                        darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-200'
                      } space-y-4`}
                    >
                      <h4 className={`text-xs font-mono font-bold tracking-wider uppercase ${
                        darkMode ? 'text-tableau-blue' : 'text-tableau-navy'
                      }`}>
                        Share Your Moments
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Title */}
                        <div className="space-y-1.5">
                          <label className={`block text-[10px] font-mono font-bold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            MOMENT TITLE *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Hands-on Training Crowd"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
                            }`}
                          />
                        </div>

                        {/* Shared By */}
                        <div className="space-y-1.5">
                          <label className={`block text-[10px] font-mono font-bold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            YOUR NAME *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Priya Sharma"
                            value={newAuthor}
                            onChange={(e) => setNewAuthor(e.target.value)}
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Type Selector */}
                        <div className="space-y-1.5">
                          <label className={`block text-[10px] font-mono font-bold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            RESOURCE TYPE
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => setNewType('image')}
                              className={`p-2.5 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                                newType === 'image'
                                  ? 'bg-tableau-blue border-tableau-blue text-white'
                                  : darkMode
                                  ? 'border-white/5 bg-white/3 text-gray-400'
                                  : 'border-gray-200 bg-white text-gray-600'
                              }`}
                            >
                              <ImageIcon className="w-3.5 h-3.5" />
                              <span>Photo</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setNewType('video')}
                              className={`p-2.5 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                                newType === 'video'
                                  ? 'bg-tableau-blue border-tableau-blue text-white'
                                  : darkMode
                                  ? 'border-white/5 bg-white/3 text-gray-400'
                                  : 'border-gray-200 bg-white text-gray-600'
                              }`}
                            >
                              <Film className="w-3.5 h-3.5" />
                              <span>Video</span>
                            </button>
                          </div>
                        </div>

                        {/* URL */}
                        <div className="space-y-1.5 md:col-span-2">
                          <label className={`block text-[10px] font-mono font-bold flex items-center justify-between ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            <span>{newType === 'video' ? 'YOUTUBE LINK *' : 'DIRECT IMAGE URL *'}</span>
                            <span className="text-[9px] text-gray-400 normal-case font-normal">
                              {newType === 'video' ? 'e.g. https://youtu.be/...' : 'e.g. Unsplash URL'}
                            </span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder={newType === 'video' ? 'https://www.youtube.com/watch?v=...' : 'https://images.unsplash.com/...'}
                            value={newUrl}
                            onChange={(e) => setNewUrl(e.target.value)}
                            className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                              darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Caption/Description */}
                      <div className="space-y-1.5">
                        <label className={`block text-[10px] font-mono font-bold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          DESCRIPTION & CAPTION
                        </label>
                        <textarea
                          placeholder="e.g. Amazing learning sessions on LOD calculations and parameters."
                          rows={2}
                          value={newDescription}
                          onChange={(e) => setNewDescription(e.target.value)}
                          className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                            darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
                          }`}
                        ></textarea>
                      </div>

                      {/* Error & Success Notification */}
                      {uploadError && (
                        <p className="text-[10px] text-rose-500 font-mono font-bold bg-rose-500/10 p-2.5 rounded-lg border border-rose-500/20">
                          Error: {uploadError}
                        </p>
                      )}
                      {uploadSuccess && (
                        <p className="text-[10px] text-emerald-500 font-mono font-bold bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20 flex items-center gap-1.5">
                          <Check className="w-4 h-4" />
                          <span>Moment published successfully! Live updating...</span>
                        </p>
                      )}

                      <div className="flex justify-end pt-2">
                        <button
                          type="submit"
                          className="px-6 py-2.5 rounded-xl bg-tableau-blue hover:bg-tableau-blue/90 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg cursor-pointer"
                        >
                          <Upload className="w-4 h-4" />
                          <span>Submit Community Media</span>
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Live Media Grid List inside sub-menu */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {communityMedia.map((item) => {
                  const isLiked = likedIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedPreview(item)}
                      className={`group rounded-2xl border overflow-hidden flex flex-col justify-between cursor-pointer transition-all ${
                        darkMode
                          ? 'bg-white/3 border-white/5 hover:border-tableau-blue/30'
                          : 'bg-gray-50 border-gray-150 hover:bg-white hover:border-tableau-blue/20 hover:shadow-md'
                      }`}
                    >
                      {/* Image Preview with overlay icon */}
                      <div className="relative aspect-video overflow-hidden bg-black/10">
                        <img
                          src={getMediaThumbnail(item)}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-550 group-hover:scale-103"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="p-2.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30">
                            {item.type === 'video' ? <Play className="w-5 h-5 fill-current" /> : <Plus className="w-5 h-5" />}
                          </div>
                        </div>
                        
                        {/* Media Type Badge */}
                        <div className="absolute top-2.5 left-2.5">
                          <span className={`inline-flex items-center gap-1 font-mono text-[8px] font-bold px-2 py-0.5 rounded shadow ${
                            item.type === 'video' ? 'bg-accent-orange text-white' : 'bg-tableau-blue text-white'
                          }`}>
                            {item.type === 'video' ? 'VIDEO' : 'IMAGE'}
                          </span>
                        </div>
                      </div>

                      {/* Description and metadata */}
                      <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className={`text-xs font-sans font-extrabold ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
                            {item.title}
                          </h4>
                          {item.description && (
                            <p className="text-[10px] text-gray-400 mt-1 line-clamp-2 font-sans">
                              {item.description}
                            </p>
                          )}
                        </div>

                        {/* Card Footer interaction row */}
                        <div className="flex items-center justify-between pt-3 border-t border-gray-150 dark:border-white/5">
                          <div className="flex items-center gap-1.5">
                            <div className="w-5 h-5 rounded-full bg-tableau-blue/10 flex items-center justify-center text-tableau-blue">
                              <User className="w-3 h-3" />
                            </div>
                            <span className="text-[9px] text-gray-400 font-mono">By {item.uploadedBy}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-[9px] text-gray-400 font-mono">{item.uploadedAt}</span>
                            <button
                              onClick={(e) => handleLike(e, item)}
                              className={`p-1.5 rounded-lg border transition-all ${
                                isLiked
                                  ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                                  : darkMode
                                  ? 'border-white/5 hover:bg-white/5 text-gray-400'
                                  : 'border-gray-250 hover:bg-gray-100 text-gray-500'
                              }`}
                            >
                              <div className="flex items-center gap-1">
                                <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current text-rose-500' : ''}`} />
                                <span className="text-[9px] font-mono">{item.likes}</span>
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Full screen Media Preview Modal */}
      <AnimatePresence>
        {selectedPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <button
              onClick={() => setSelectedPreview(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 text-white hover:bg-white/15 border border-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-w-4xl w-full flex flex-col items-center">
              {selectedPreview.type === 'video' ? (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                  <iframe
                    src={selectedPreview.url}
                    title={selectedPreview.title}
                    className="absolute top-0 left-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              ) : (
                <motion.img
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  src={selectedPreview.url}
                  alt={selectedPreview.title}
                  className="max-w-full max-h-[75vh] rounded-2xl object-contain border border-white/10 shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="mt-4 text-center text-white max-w-2xl px-4">
                <h3 className="text-lg font-bold font-sans">{selectedPreview.title}</h3>
                {selectedPreview.description && <p className="text-xs text-gray-300 mt-1">{selectedPreview.description}</p>}
                
                <div className="flex items-center justify-center gap-4 mt-3">
                  <span className="text-[10px] text-gray-400 font-mono">
                    Shared by <strong className="text-tableau-blue">{selectedPreview.uploadedBy}</strong> on {selectedPreview.uploadedAt}
                  </span>
                  <button
                    onClick={(e) => handleLike(e, selectedPreview)}
                    className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold px-3 py-1 rounded-lg border transition-all ${
                      likedIds.includes(selectedPreview.id)
                        ? 'bg-rose-500 border-rose-500 text-white'
                        : 'bg-white/5 border-white/10 text-rose-400 hover:bg-white/10'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${likedIds.includes(selectedPreview.id) ? 'fill-current' : ''}`} />
                    <span>{selectedPreview.likes} Likes</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
