'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  Music, 
  FlipHorizontal, 
  Sparkles, 
  Timer, 
  Gauge,
  X,
  ChevronDown,
  Image as ImageIcon,
  Check,
  Video,
  Upload
} from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';

const filters = [
  { id: 'normal', name: 'Normal' },
  { id: 'vibrant', name: 'Vibrant' },
  { id: 'noir', name: 'Noir' },
  { id: 'vintage', name: 'Vintage' },
  { id: 'warm', name: 'Warm' },
  { id: 'cool', name: 'Cool' },
];

const speedOptions = [
  { id: '0.5', label: '0.5x' },
  { id: '1', label: '1x' },
  { id: '2', label: '2x' },
  { id: '3', label: '3x' },
];

export function CreatePage() {
  const { setCurrentTab } = useAppStore();
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('normal');
  const [selectedSpeed, setSelectedSpeed] = useState('1');
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const [duration, setDuration] = useState('60s');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [caption, setCaption] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleClose = () => {
    if (isRecording) {
      // Stop recording
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setIsRecording(false);
      setTimer(0);
    }
    setCurrentTab('home');
  };

  const handleCapture = () => {
    if (isRecording) {
      // Stop recording
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setIsRecording(false);
      // Could show preview modal here
    } else {
      // Start recording
      setIsRecording(true);
      const maxDuration = duration === '15s' ? 15 : duration === '60s' ? 60 : 180;
      timerRef.current = setInterval(() => {
        setTimer(t => {
          if (t >= maxDuration) {
            if (timerRef.current) clearInterval(timerRef.current);
            setIsRecording(false);
            return 0;
          }
          return t + 1;
        });
      }, 1000);
    }
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setShowUploadModal(true);
      // Handle file upload logic here
    }
  };

  const handlePost = () => {
    // Handle posting logic
    setShowUploadModal(false);
    setCaption('');
    setCurrentTab('home');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full bg-vp-bg relative">
      {/* Camera Preview */}
      <div className="absolute inset-0 bg-gradient-to-br from-vp-surface to-vp-bg flex items-center justify-center">
        <div className="text-center text-vp-text-muted">
          <Camera className="w-16 h-16 mx-auto mb-4" />
          <p className="text-lg">Camera Preview</p>
          <p className="text-sm">Tap to start recording</p>
        </div>
      </div>

      {/* Recording Timer */}
      <AnimatePresence>
        {isRecording && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-16 left-1/2 -translate-x-1/2 z-20"
          >
            <div className="flex items-center gap-2 bg-vp-like px-4 py-1.5 rounded-full">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-white font-mono">{formatTime(timer)}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Controls */}
      <div className="absolute top-14 left-0 right-0 flex items-center justify-between px-4 z-10">
        <button onClick={handleClose} className="text-vp-text hover:text-vp-primary transition-colors">
          <X className="w-6 h-6" />
        </button>
        
        <div className="flex items-center gap-4">
          <button className="flex flex-col items-center text-vp-text">
            <Music className="w-6 h-6" />
            <span className="text-xs mt-1">Sounds</span>
          </button>
          <button className="flex flex-col items-center text-vp-text">
            <FlipHorizontal className="w-6 h-6" />
            <span className="text-xs mt-1">Flip</span>
          </button>
          <button className="flex flex-col items-center text-vp-text">
            <Gauge className="w-6 h-6" />
            <span className="text-xs mt-1">Speed</span>
          </button>
          <button className="flex flex-col items-center text-vp-text">
            <Timer className="w-6 h-6" />
            <span className="text-xs mt-1">Timer</span>
          </button>
        </div>

        <button className="text-vp-text">
          <Sparkles className="w-6 h-6" />
        </button>
      </div>

      {/* Speed Options */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-10">
        {speedOptions.map(option => (
          <button
            key={option.id}
            onClick={() => setSelectedSpeed(option.id)}
            className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
              selectedSpeed === option.id
                ? 'bg-vp-primary text-white'
                : 'bg-vp-surface/50 text-vp-text hover:bg-vp-surface/80'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-20 left-0 right-0 z-10">
        <div className="flex items-center justify-center gap-8 px-4">
          {/* Effects */}
          <button 
            onClick={() => setShowFilters(true)}
            className="flex flex-col items-center text-vp-text"
          >
            <div className="w-10 h-10 rounded-full bg-vp-surface/50 flex items-center justify-center mb-1">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xs">Effects</span>
          </button>

          {/* Record Button */}
          <button
            onClick={handleCapture}
            className="relative"
          >
            <motion.div
              animate={{ scale: isRecording ? 1.2 : 1 }}
              className={cn(
                'w-20 h-20 rounded-full border-4 border-vp-text flex items-center justify-center',
                isRecording ? 'bg-vp-like' : 'bg-transparent'
              )}
            >
              {isRecording ? (
                <div className="w-6 h-6 bg-vp-text rounded" />
              ) : (
                <div className="w-16 h-16 rounded-full bg-vp-like" />
              )}
            </motion.div>
          </button>

          {/* Upload */}
          <button 
            onClick={handleUpload}
            className="flex flex-col items-center text-vp-text hover:text-vp-primary transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-vp-surface/50 flex items-center justify-center mb-1">
              <Upload className="w-5 h-5" />
            </div>
            <span className="text-xs">Upload</span>
          </button>
        </div>

        {/* Duration Options */}
        <div className="flex items-center justify-center gap-6 mt-6">
          {['15s', '60s', '3m'].map(d => (
            <button
              key={d}
              onClick={() => setDuration(d)}
              className={cn(
                'text-sm font-medium transition-colors',
                duration === d ? 'text-vp-primary' : 'text-vp-text-muted hover:text-vp-text'
              )}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ translateY: '100%' }}
            animate={{ translateY: 0 }}
            exit={{ translateY: '100%' }}
            className="absolute inset-x-0 bottom-0 bg-vp-surface/95 rounded-t-2xl z-30"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-vp-text font-medium">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <ChevronDown className="w-5 h-5 text-vp-text" />
                </button>
              </div>
              
              <ScrollArea className="w-full">
                <div className="flex gap-3 pb-2">
                  {filters.map(filter => (
                    <button
                      key={filter.id}
                      onClick={() => setSelectedFilter(filter.id)}
                      className="flex-shrink-0"
                    >
                      <div
                        className={cn(
                          'w-20 h-20 rounded-lg mb-1 flex items-center justify-center',
                          selectedFilter === filter.id
                            ? 'ring-2 ring-vp-primary'
                            : ''
                        )}
                        style={{
                          background: filter.id === 'normal' ? 'var(--vp-surface)' :
                            filter.id === 'vibrant' ? 'linear-gradient(135deg, #ff6b6b, #feca57)' :
                            filter.id === 'noir' ? 'linear-gradient(135deg, #2d3436, #636e72)' :
                            filter.id === 'vintage' ? 'linear-gradient(135deg, #b8860b, #daa520)' :
                            filter.id === 'warm' ? 'linear-gradient(135deg, #ff9a56, #ff6b6b)' :
                            'linear-gradient(135deg, #74b9ff, #0984e3)'
                        }}
                      >
                        <Camera className="w-8 h-8 text-white" />
                      </div>
                      <span className="text-vp-text text-xs">{filter.name}</span>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-vp-bg/95 z-40 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-vp-border">
              <button onClick={() => setShowUploadModal(false)} className="text-vp-text">
                <X className="w-6 h-6" />
              </button>
              <h2 className="text-vp-text font-medium">New Post</h2>
              <button 
                onClick={handlePost}
                className="text-vp-primary font-medium hover:text-vp-primary-hover"
              >
                Post
              </button>
            </div>

            <div className="flex-1 p-4">
              <div className="aspect-[9/12] bg-vp-surface rounded-lg flex items-center justify-center mb-4">
                <Video className="w-16 h-16 text-vp-text-muted" />
              </div>

              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Write a caption..."
                className="w-full bg-vp-surface border border-vp-border rounded-lg p-3 text-vp-text placeholder:text-vp-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-vp-primary"
                rows={3}
              />

              <div className="mt-4 space-y-3">
                <button className="flex items-center gap-3 w-full p-3 rounded-lg bg-vp-surface hover:bg-vp-surface/80">
                  <Music className="w-5 h-5 text-vp-text" />
                  <span className="text-vp-text">Add Sound</span>
                </button>
                <button className="flex items-center gap-3 w-full p-3 rounded-lg bg-vp-surface hover:bg-vp-surface/80">
                  <Sparkles className="w-5 h-5 text-vp-text" />
                  <span className="text-vp-text">Add Effects</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
