/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, Eye, X, Heart, Play, Film, Image as ImageIcon, 
  Plus, Upload, Check, Sparkles, User 
} from 'lucide-react';
import { CommunityMedia } from '../types';

interface GalleryProps {
  darkMode: boolean;
  communityMedia: CommunityMedia[];
  onAddMedia: (media: CommunityMedia) => Promise<void>;
  onLikeMedia: (id: string, newLikes: number) => Promise<void>;
}

export default function Gallery({ darkMode, communityMedia, onAddMedia, onLikeMedia }: GalleryProps) {
  const [selectedMedia, setSelectedMedia] = useState<CommunityMedia | null>(null);
  const [filterType, setFilterType] = useState<'All' | 'image' | 'video'>('All');
  const [likedIds, setLikedIds] = useState<string[]>([]);

  // Upload state variables
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newType, setNewType] = useState<'image' | 'video'>('image');
  const [newUrl, setNewUrl] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const filteredMedia = filterType === 'All'
    ? communityMedia
    : communityMedia.filter(item => item.type === filterType);

  const getMediaThumbnail = (item: CommunityMedia) => {
    if (item.type === 'image') return item.url;
    // Extract YouTube ID if possible
    const ytMatch = item.url.match(/(?:embed\/|v=|vi\/|youtu\.be\/|\/v\/|\/e\/|watch\?v(?:[-&=_a-zA-Z0-9]*))([_a-zA-Z0-9-]{11})/);
    if (ytMatch && ytMatch[1]) {
      return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
    }
    // Fallback beautiful conference design thumbnail for videos
    return 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600';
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

  return (
    <section
      id="gallery"
      className={`py-20 relative transition-colors duration-300 ${
        darkMode ? 'bg-tableau-navy/20' : 'bg-gray-100/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-xs font-mono tracking-widest uppercase text-tableau-blue font-bold mb-3">GALLERY</h2>
          <p className={`text-3xl sm:text-4xl font-display font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-tableau-navy'}`}>
            BTUG Event Photo & Video Hub
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-tableau-blue to-accent-orange mx-auto mt-4 rounded-full"></div>
          <p className={`text-xs mt-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Capturing live dashboard insights, presentations, volunteers, and hands-on community moments shared directly by our members.
          </p>
        </div>

        {/* Upload Trigger Area */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl border border-dashed border-tableau-blue/30 bg-tableau-blue/5">
            <div className="text-center sm:text-left">
              <h3 className={`text-xs sm:text-sm font-extrabold flex items-center justify-center sm:justify-start gap-1.5 ${
                darkMode ? 'text-white' : 'text-tableau-navy'
              }`}>
                <Sparkles className="w-4 h-4 text-accent-orange" />
                <span>Have a Moment to Share?</span>
              </h3>
              <p className="text-[10px] text-gray-400 mt-1">
                Help keep the Bengaluru Tableau User Group active! Post your training, keynote, and community snapshots.
              </p>
            </div>
            
            <button
              onClick={() => setIsUploadOpen(!isUploadOpen)}
              className="px-4 py-2.5 rounded-xl bg-tableau-blue hover:bg-accent-orange text-white text-[10px] font-mono font-bold shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
            >
              {isUploadOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{isUploadOpen ? 'Close Form' : 'Upload Image / Video'}</span>
            </button>
          </div>

          {/* Expandable Upload Form */}
          <AnimatePresence>
            {isUploadOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden mt-4"
              >
                <form 
                  onSubmit={handleUploadSubmit} 
                  className={`p-6 rounded-2xl border ${
                    darkMode ? 'bg-white/5 border-white/5' : 'bg-gray-50 border-gray-200'
                  } space-y-4 shadow-lg`}
                >
                  <h4 className={`text-[10px] font-mono font-bold tracking-wider uppercase ${
                    darkMode ? 'text-tableau-blue' : 'text-tableau-navy'
                  }`}>
                    Share Event Highlight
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
                        placeholder="e.g. Iron Viz Trophy Presentation"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
                        }`}
                      />
                    </div>

                    {/* Author Name */}
                    <div className="space-y-1.5">
                      <label className={`block text-[10px] font-mono font-bold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anand Kumar"
                        value={newAuthor}
                        onChange={(e) => setNewAuthor(e.target.value)}
                        className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                          darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Type Selection */}
                    <div className="space-y-1.5">
                      <label className={`block text-[10px] font-mono font-bold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        CONTENT TYPE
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
                          {newType === 'video' ? 'e.g. YouTube watch URL' : 'e.g. Direct image link'}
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
                      placeholder="Share some context about this moment with the community..."
                      rows={2}
                      value={newDescription}
                      onChange={(e) => setNewDescription(e.target.value)}
                      className={`w-full text-xs p-3 rounded-xl border focus:outline-none focus:ring-1 focus:ring-tableau-blue ${
                        darkMode ? 'bg-[#0f2035] border-white/10 text-white' : 'bg-white border-gray-200 text-tableau-navy'
                      }`}
                    ></textarea>
                  </div>

                  {/* Status Reports */}
                  {uploadError && (
                    <p className="text-[10px] text-rose-500 font-mono font-bold bg-rose-500/10 p-2.5 rounded-lg border border-rose-500/20">
                      Error: {uploadError}
                    </p>
                  )}
                  {uploadSuccess && (
                    <p className="text-[10px] text-emerald-500 font-mono font-bold bg-emerald-500/10 p-2.5 rounded-lg border border-emerald-500/20 flex items-center gap-1.5">
                      <Check className="w-4 h-4" />
                      <span>Highlight shared successfully! Updating gallery feed...</span>
                    </p>
                  )}

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-tableau-blue hover:bg-tableau-blue/90 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                      <span>Share Moment</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Gallery Filter buttons */}
        <div className="flex justify-center gap-3 flex-wrap mb-10">
          <button
            onClick={() => setFilterType('All')}
            className={`px-4 py-2 rounded-xl text-[10px] font-mono border transition-all inline-flex items-center gap-1.5 ${
              filterType === 'All'
                ? 'bg-tableau-blue border-tableau-blue text-white font-bold shadow-lg'
                : darkMode
                ? 'border-white/5 text-gray-300 bg-white/3 hover:border-white/15'
                : 'border-gray-200 text-gray-500 bg-white hover:bg-gray-50'
            }`}
          >
            All Moments
          </button>
          <button
            onClick={() => setFilterType('image')}
            className={`px-4 py-2 rounded-xl text-[10px] font-mono border transition-all inline-flex items-center gap-1.5 ${
              filterType === 'image'
                ? 'bg-tableau-blue border-tableau-blue text-white font-bold shadow-lg'
                : darkMode
                ? 'border-white/5 text-gray-300 bg-white/3 hover:border-white/15'
                : 'border-gray-200 text-gray-500 bg-white hover:bg-gray-50'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Photos
          </button>
          <button
            onClick={() => setFilterType('video')}
            className={`px-4 py-2 rounded-xl text-[10px] font-mono border transition-all inline-flex items-center gap-1.5 ${
              filterType === 'video'
                ? 'bg-tableau-blue border-tableau-blue text-white font-bold shadow-lg'
                : darkMode
                ? 'border-white/5 text-gray-300 bg-white/3 hover:border-white/15'
                : 'border-gray-200 text-gray-500 bg-white hover:bg-gray-50'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            Videos
          </button>
        </div>

        {/* Gallery Columns Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredMedia.map((item) => {
            const isLiked = likedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="break-inside-avoid rounded-2xl overflow-hidden relative group border border-gray-200 dark:border-white/5 shadow-md cursor-pointer bg-black/5"
                onClick={() => setSelectedMedia(item)}
              >
                <img
                  src={getMediaThumbnail(item)}
                  alt={item.title}
                  className="w-full object-cover transition-transform duration-550 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                
                {/* Media Type Badge */}
                <div className="absolute top-3 left-3 z-10">
                  <span className={`inline-flex items-center gap-1 font-mono text-[8px] font-bold px-2 py-0.5 rounded shadow ${
                    item.type === 'video' ? 'bg-accent-orange text-white' : 'bg-tableau-blue text-white'
                  }`}>
                    {item.type === 'video' ? <Play className="w-2.5 h-2.5 fill-current" /> : null}
                    {item.type === 'video' ? 'VIDEO' : 'IMAGE'}
                  </span>
                </div>

                {/* Cover overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
                  <div className="text-right">
                    <button
                      onClick={(e) => handleLike(e, item)}
                      className={`p-2 rounded-xl border transition-all ${
                        isLiked 
                          ? 'bg-rose-500 border-rose-500 text-white' 
                          : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                  <div className="text-left">
                    <p className="text-white text-xs font-bold font-sans">{item.title}</p>
                    {item.description && <p className="text-[10px] text-gray-300 font-sans line-clamp-1 mt-0.5">{item.description}</p>}
                    
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/10">
                      <span className="text-[9px] text-gray-300 font-mono">By {item.uploadedBy}</span>
                      <div className="flex items-center gap-1 text-[9px] text-rose-400 font-mono">
                        <Heart className="w-3 h-3 fill-current" />
                        <span>{item.likes}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Full screen Media Preview Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 text-white hover:bg-white/15 border border-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-w-4xl w-full flex flex-col items-center">
              {selectedMedia.type === 'video' ? (
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                  <iframe
                    src={selectedMedia.url}
                    title={selectedMedia.title}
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
                  src={selectedMedia.url}
                  alt={selectedMedia.title}
                  className="max-w-full max-h-[75vh] rounded-2xl object-contain border border-white/10 shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="mt-4 text-center text-white max-w-2xl px-4">
                <h3 className="text-lg font-bold font-sans">{selectedMedia.title}</h3>
                {selectedMedia.description && <p className="text-xs text-gray-300 mt-1">{selectedMedia.description}</p>}
                
                <div className="flex items-center justify-center gap-4 mt-3">
                  <span className="text-[10px] text-gray-400 font-mono">
                    Shared by <strong className="text-tableau-blue">{selectedMedia.uploadedBy}</strong> on {selectedMedia.uploadedAt}
                  </span>
                  <button
                    onClick={(e) => handleLike(e, selectedMedia)}
                    className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold px-3 py-1 rounded-lg border transition-all ${
                      likedIds.includes(selectedMedia.id)
                        ? 'bg-rose-500 border-rose-500 text-white'
                        : 'bg-white/5 border-white/10 text-rose-400 hover:bg-white/10'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${likedIds.includes(selectedMedia.id) ? 'fill-current' : ''}`} />
                    <span>{selectedMedia.likes} Likes</span>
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
