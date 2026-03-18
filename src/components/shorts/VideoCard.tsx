'use client';

import { VideoPlayer } from './VideoPlayer';
import { InteractionSidebar } from './InteractionSidebar';
import { VideoInfo } from './VideoInfo';
import type { Video } from '@/types';

interface VideoCardProps {
  video: Video;
  isActive: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  onMuteToggle: () => void;
  onPlayPause: () => void;
  onLike: () => void;
  onComment: () => void;
  onBookmark: () => void;
  onShare: () => void;
  onFollow: () => void;
}

export function VideoCard({
  video,
  isActive,
  isPlaying,
  isMuted,
  onMuteToggle,
  onPlayPause,
  onLike,
  onComment,
  onBookmark,
  onShare,
  onFollow,
}: VideoCardProps) {
  const handleDoubleTap = () => {
    if (!video.isLiked) {
      onLike();
    }
  };

  return (
    <div className="relative w-full h-full flex-shrink-0 snap-start snap-always">
      {/* Video Player */}
      <VideoPlayer
        src={video.videoUrl}
        isPlaying={isPlaying}
        isMuted={isMuted}
        isActive={isActive}
        onMuteToggle={onMuteToggle}
        onPlayPause={onPlayPause}
        onDoubleTap={handleDoubleTap}
      />

      {/* Video Info (Left Side) */}
      <VideoInfo video={video} />

      {/* Interaction Sidebar (Right Side) */}
      <InteractionSidebar
        video={video}
        onLike={onLike}
        onComment={onComment}
        onBookmark={onBookmark}
        onShare={onShare}
        onFollow={onFollow}
      />
    </div>
  );
}
