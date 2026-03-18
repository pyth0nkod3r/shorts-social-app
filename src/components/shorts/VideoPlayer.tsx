'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  isPlaying: boolean;
  isMuted: boolean;
  isActive: boolean;
  onMuteToggle: () => void;
  onPlayPause: () => void;
  onDoubleTap?: () => void;
}

export function VideoPlayer({
  src,
  isPlaying,
  isMuted,
  isActive,
  onMuteToggle,
  onPlayPause,
  onDoubleTap,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [lastTap, setLastTap] = useState(0);
  const [showHeart, setShowHeart] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Handle video play/pause
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive && isPlaying) {
      video.play().catch(() => {
        // Autoplay prevented
      });
    } else {
      video.pause();
    }
  }, [isActive, isPlaying]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleError = () => setHasError(true);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    const now = Date.now();
    const timeDiff = now - lastTap;

    if (timeDiff < 300 && timeDiff > 0) {
      // Double tap - like
      setShowHeart(true);
      onDoubleTap?.();
      setTimeout(() => setShowHeart(false), 800);
    } else {
      // Single tap - play/pause
      onPlayPause();
    }

    setLastTap(now);
  };

  return (
    <div className="relative w-full h-full bg-vp-bg">
      <video
        ref={videoRef}
        src={src}
        className="w-full h-full object-cover"
        loop
        playsInline
        muted={isMuted}
        onTimeUpdate={handleTimeUpdate}
        onError={handleError}
        onClick={handleClick}
      />

      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-vp-surface">
          <div className="text-center text-vp-text-muted">
            <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-sm">Video unavailable</p>
          </div>
        </div>
      )}

      {/* Initial Play Button */}
      {!isPlaying && !hasError && (
        <div 
          className="absolute inset-0 flex items-center justify-center cursor-pointer"
          onClick={handleClick}
        >
          <motion.div
            initial={{ opacity: 0.8, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 rounded-full bg-vp-primary/80 flex items-center justify-center"
          >
            <Play className="w-10 h-10 text-white ml-1" />
          </motion.div>
        </div>
      )}

      {/* Double Tap Heart */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1.2 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <motion.svg
              viewBox="0 0 24 24"
              className="w-32 h-32 text-vp-like fill-vp-like"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.4 }}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </motion.svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mute Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onMuteToggle();
        }}
        className="absolute top-16 right-3 z-30"
      >
        <motion.div
          whileTap={{ scale: 0.9 }}
          className="w-8 h-8 rounded-full bg-vp-bg/50 backdrop-blur-sm flex items-center justify-center"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 text-vp-text" />
          ) : (
            <Volume2 className="w-4 h-4 text-vp-text" />
          )}
        </motion.div>
      </button>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-vp-text-muted/20">
        <motion.div
          className="h-full bg-vp-primary"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
