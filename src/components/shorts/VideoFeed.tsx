'use client';

import { useState, useRef, useCallback, useMemo } from 'react';
import { VideoCard } from './VideoCard';
import { CommentsDrawer } from './CommentsDrawer';
import { useAppStore } from '@/lib/store';
import type { Video } from '@/types';

interface VideoFeedProps {
  initialVideos: Video[];
}

function VideoFeedContent({ initialVideos }: VideoFeedProps) {
  const [videos, setVideos] = useState<Video[]>(initialVideos);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playingIndex, setPlayingIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { 
    isMuted, 
    setIsMuted, 
    isCommentsOpen, 
    setIsCommentsOpen, 
    currentVideoId,
    setCurrentVideoId,
    currentUserId,
    feedType,
  } = useAppStore();

  // Use useMemo to derive filtered videos from videos and feedType
  const filteredVideos = useMemo(() => {
    if (feedType === 'following') {
      return videos.filter(v => v.isFollowing);
    }
    return videos;
  }, [feedType, videos]);

  const currentVideo = filteredVideos[currentIndex];

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollTop = container.scrollTop;
    const height = container.clientHeight;
    const newIndex = Math.round(scrollTop / height);
    
    if (newIndex !== currentIndex && newIndex >= 0 && newIndex < filteredVideos.length) {
      setCurrentIndex(newIndex);
      setCurrentVideoId(filteredVideos[newIndex]?.id);
    }
  }, [currentIndex, filteredVideos, setCurrentVideoId]);

  const handleLike = useCallback(async (videoId: string) => {
    try {
      const response = await fetch(`/api/videos/${videoId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUserId }),
      });
      const data = await response.json();
      
      setVideos(prev => prev.map(v => {
        if (v.id === videoId) {
          return {
            ...v,
            isLiked: data.liked,
            likeCount: data.liked ? v.likeCount + 1 : v.likeCount - 1,
          };
        }
        return v;
      }));
    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  }, [currentUserId]);

  const handleBookmark = useCallback(async (videoId: string) => {
    try {
      const response = await fetch(`/api/videos/${videoId}/bookmark`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: currentUserId }),
      });
      const data = await response.json();
      
      setVideos(prev => prev.map(v => {
        if (v.id === videoId) {
          return {
            ...v,
            isBookmarked: data.bookmarked,
            bookmarkCount: data.bookmarked ? v.bookmarkCount + 1 : v.bookmarkCount - 1,
          };
        }
        return v;
      }));
    } catch (error) {
      console.error('Failed to toggle bookmark:', error);
    }
  }, [currentUserId]);

  const handleFollow = useCallback(async (userId: string) => {
    try {
      const response = await fetch('/api/follow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          followerId: currentUserId,
          followingId: userId,
        }),
      });
      const data = await response.json();
      
      setVideos(prev => prev.map(v => {
        if (v.userId === userId) {
          return { ...v, isFollowing: data.following };
        }
        return v;
      }));
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    }
  }, [currentUserId]);

  const handleShare = useCallback(async (videoId: string) => {
    setVideos(prev => prev.map(v => {
      if (v.id === videoId) {
        return { ...v, shareCount: v.shareCount + 1 };
      }
      return v;
    }));

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Check out this video!',
          url: window.location.href,
        });
      } catch {
        // Share cancelled
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  }, []);

  const handleMuteToggle = useCallback(() => {
    setIsMuted(!isMuted);
  }, [isMuted, setIsMuted]);

  const handleComment = useCallback(() => {
    setIsCommentsOpen(true);
  }, [setIsCommentsOpen]);

  const handlePlayPause = useCallback((index: number) => {
    if (index === playingIndex) {
      setPlayingIndex(-1);
    } else {
      setPlayingIndex(index);
    }
  }, [playingIndex]);

  if (filteredVideos.length === 0) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center px-8 text-center">
        <p className="text-vp-text text-lg font-medium mb-2">
          {feedType === 'following' ? 'No videos from followed accounts' : 'No videos available'}
        </p>
        <p className="text-vp-text-muted text-sm">
          {feedType === 'following' 
            ? 'Follow some creators to see their videos here!'
            : 'Check back later for new content'}
        </p>
      </div>
    );
  }

  return (
    <>
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="w-full h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
        style={{ scrollBehavior: 'smooth' }}
      >
        {filteredVideos.map((video, index) => (
          <div
            key={video.id}
            className="w-full h-full flex-shrink-0 snap-start snap-always"
          >
            <VideoCard
              video={video}
              isActive={index === currentIndex}
              isPlaying={index === playingIndex}
              isMuted={isMuted}
              onMuteToggle={handleMuteToggle}
              onPlayPause={() => handlePlayPause(index)}
              onLike={() => handleLike(video.id)}
              onComment={handleComment}
              onBookmark={() => handleBookmark(video.id)}
              onShare={() => handleShare(video.id)}
              onFollow={() => handleFollow(video.userId)}
            />
          </div>
        ))}
      </div>

      <CommentsDrawer
        isOpen={isCommentsOpen}
        onClose={() => setIsCommentsOpen(false)}
        videoId={currentVideoId}
        userId={currentUserId}
      />
    </>
  );
}

export function VideoFeed({ initialVideos }: VideoFeedProps) {
  const { feedType } = useAppStore();
  
  // Use key to reset component state when feedType changes
  // This avoids the setState in effect issue
  return (
    <VideoFeedContent 
      key={feedType} 
      initialVideos={initialVideos} 
    />
  );
}
