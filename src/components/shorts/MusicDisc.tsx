'use client';

import { motion } from 'framer-motion';
import { Music } from 'lucide-react';

interface MusicDiscProps {
  coverUrl?: string | null;
  soundName?: string | null;
}

export default function MusicDisc({ coverUrl, soundName }: MusicDiscProps) {
  return (
    <motion.div
      className="relative w-12 h-12 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700 overflow-hidden"
      animate={{ rotate: 360 }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {/* Disc pattern */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-700 to-gray-800">
          {/* Vinyl grooves */}
          <div className="absolute inset-2 rounded-full border border-gray-600/50" />
          <div className="absolute inset-4 rounded-full border border-gray-600/50" />
          <div className="absolute inset-6 rounded-full border border-gray-600/50" />
        </div>
      </div>
      
      {/* Center hole */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-3 h-3 rounded-full bg-gray-900 border border-gray-700" />
      </div>
      
      {/* Cover image overlay */}
      {coverUrl && (
        <div className="absolute inset-2 rounded-full overflow-hidden">
          <img
            src={coverUrl}
            alt={soundName || 'Sound cover'}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      {/* Music icon if no cover */}
      {!coverUrl && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Music className="w-4 h-4 text-gray-500" />
        </div>
      )}
    </motion.div>
  );
}
