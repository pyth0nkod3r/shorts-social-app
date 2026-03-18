'use client';

import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';
import type { Video } from '@/types';

interface VideoInfoProps {
  video: Video;
  onHashtagClick?: (tag: string) => void;
  onSoundClick?: () => void;
}

export function VideoInfo({ video, onHashtagClick, onSoundClick }: VideoInfoProps) {
  const { user } = video;

  // Parse hashtags from caption
  const parseCaption = (caption: string | null) => {
    if (!caption) return null;
    
    const parts = caption.split(/(#\w+)/g);
    return parts.map((part, index) => {
      if (part.startsWith('#')) {
        return (
          <button
            key={index}
            onClick={() => onHashtagClick?.(part.slice(1))}
            className="text-vp-text font-medium hover:underline"
          >
            {part}
          </button>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="absolute left-3 right-16 bottom-24 z-20">
      {/* Username */}
      <div className="flex items-center gap-1.5 mb-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="font-bold text-vp-text text-base hover:underline"
        >
          @{user.username}
        </motion.button>
        {user.verified && (
          <BadgeCheck className="w-4 h-4 text-vp-secondary fill-vp-secondary" />
        )}
      </div>

      {/* Caption */}
      <div className="mb-3">
        <p className="text-vp-text text-sm leading-relaxed line-clamp-2">
          {parseCaption(video.caption)}
        </p>
      </div>

      {/* Sound/Music */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        onClick={onSoundClick}
        className="flex items-center gap-2 group"
      >
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 rounded-full bg-vp-surface border border-vp-border flex items-center justify-center"
          >
            <div className="w-3 h-3 rounded-full bg-vp-bg border border-vp-border" />
          </motion.div>
        </div>
        <div className="flex-1 overflow-hidden">
          <motion.div
            animate={{ x: [0, -50, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="whitespace-nowrap"
          >
            <span className="text-vp-text text-xs">
              🎵 {video.soundName || 'Original Sound'}
            </span>
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
}
