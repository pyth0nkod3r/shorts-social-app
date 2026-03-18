'use client';

import { Heart, MessageCircle, Bookmark, Share2, Plus, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Video } from '@/types';

interface InteractionSidebarProps {
  video: Video;
  onLike: () => void;
  onComment: () => void;
  onBookmark: () => void;
  onShare: () => void;
  onFollow: () => void;
}

function formatCount(count: number): string {
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1) + 'M';
  }
  if (count >= 1000) {
    return (count / 1000).toFixed(1) + 'K';
  }
  return count.toString();
}

export function InteractionSidebar({
  video,
  onLike,
  onComment,
  onBookmark,
  onShare,
  onFollow,
}: InteractionSidebarProps) {
  const { user } = video;

  return (
    <div className="absolute right-2 bottom-24 flex flex-col items-center gap-4 z-20">
      {/* Profile Avatar with Follow Button */}
      <div className="relative">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-full overflow-hidden border-2 border-vp-primary cursor-pointer"
        >
          {user.avatar ? (
            <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full vp-gradient flex items-center justify-center text-white font-bold text-lg">
              {user.displayName[0]}
            </div>
          )}
        </motion.div>
        
        {/* Follow/Following Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onFollow}
          className={cn(
            'absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center',
            video.isFollowing 
              ? 'bg-vp-surface border border-vp-border' 
              : 'bg-vp-primary'
          )}
        >
          {video.isFollowing ? (
            <Check className="w-3 h-3 text-vp-text" />
          ) : (
            <Plus className="w-3 h-3 text-white" />
          )}
        </motion.button>
      </div>

      {/* Like Button */}
      <button onClick={onLike} className="flex flex-col items-center gap-1 group">
        <motion.div
          whileTap={{ scale: 0.8 }}
          className={cn(
            'w-12 h-12 rounded-full flex items-center justify-center transition-colors',
            video.isLiked ? 'bg-vp-like/20' : 'bg-vp-surface/50 group-hover:bg-vp-surface/80'
          )}
        >
          <Heart
            className={cn(
              'w-7 h-7 transition-colors',
              video.isLiked ? 'fill-vp-like text-vp-like' : 'text-vp-text'
            )}
          />
        </motion.div>
        <span className="text-vp-text text-xs font-medium">{formatCount(video.likeCount)}</span>
      </button>

      {/* Comment Button */}
      <button onClick={onComment} className="flex flex-col items-center gap-1 group">
        <motion.div
          whileTap={{ scale: 0.8 }}
          className="w-12 h-12 rounded-full bg-vp-surface/50 flex items-center justify-center group-hover:bg-vp-surface/80 transition-colors"
        >
          <MessageCircle className="w-7 h-7 text-vp-text" />
        </motion.div>
        <span className="text-vp-text text-xs font-medium">{formatCount(video.commentCount)}</span>
      </button>

      {/* Bookmark Button */}
      <button onClick={onBookmark} className="flex flex-col items-center gap-1 group">
        <motion.div
          whileTap={{ scale: 0.8 }}
          className={cn(
            'w-12 h-12 rounded-full flex items-center justify-center transition-colors',
            video.isBookmarked ? 'bg-vp-bookmark/20' : 'bg-vp-surface/50 group-hover:bg-vp-surface/80'
          )}
        >
          <Bookmark
            className={cn(
              'w-7 h-7 transition-colors',
              video.isBookmarked ? 'fill-vp-bookmark text-vp-bookmark' : 'text-vp-text'
            )}
          />
        </motion.div>
        <span className="text-vp-text text-xs font-medium">{formatCount(video.bookmarkCount)}</span>
      </button>

      {/* Share Button */}
      <button onClick={onShare} className="flex flex-col items-center gap-1 group">
        <motion.div
          whileTap={{ scale: 0.8 }}
          className="w-12 h-12 rounded-full bg-vp-surface/50 flex items-center justify-center group-hover:bg-vp-surface/80 transition-colors"
        >
          <Share2 className="w-7 h-7 text-vp-text" />
        </motion.div>
        <span className="text-vp-text text-xs font-medium">{formatCount(video.shareCount)}</span>
      </button>

      {/* Music Disc */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        className="w-10 h-10 rounded-full bg-vp-surface border-2 border-vp-border flex items-center justify-center mt-2"
      >
        <div className="w-4 h-4 rounded-full bg-vp-bg border border-vp-border" />
      </motion.div>
    </div>
  );
}
