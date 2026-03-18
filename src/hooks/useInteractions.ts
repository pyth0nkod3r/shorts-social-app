'use client';

import { useState, useCallback } from 'react';
import { useAppStore } from '@/lib/store';

interface UseInteractionsReturn {
  isLiking: boolean;
  isBookmarking: boolean;
  isFollowing: boolean;
  handleLike: (videoId: string) => Promise<boolean>;
  handleBookmark: (videoId: string) => Promise<boolean>;
  handleFollow: (userId: string) => Promise<boolean>;
}

export function useInteractions(): UseInteractionsReturn {
  const [isLiking, setIsLiking] = useState(false);
  const [isBookmarking, setIsBookmarking] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  
  const {
    toggleLike,
    toggleBookmark,
    toggleFollow,
    isLiked,
    isBookmarked,
    isFollowing: checkIsFollowing,
  } = useAppStore();

  const handleLike = useCallback(async (videoId: string): Promise<boolean> => {
    setIsLiking(true);
    try {
      const newState = toggleLike(videoId);
      
      // Simulate API call
      await fetch('/api/videos/' + videoId + '/like', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isLiked: newState }),
      });
      
      return newState;
    } catch (error) {
      // Revert on error
      toggleLike(videoId);
      return isLiked(videoId);
    } finally {
      setIsLiking(false);
    }
  }, [toggleLike, isLiked]);

  const handleBookmark = useCallback(async (videoId: string): Promise<boolean> => {
    setIsBookmarking(true);
    try {
      const newState = toggleBookmark(videoId);
      
      // Simulate API call
      await fetch('/api/videos/' + videoId + '/bookmark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isBookmarked: newState }),
      });
      
      return newState;
    } catch (error) {
      // Revert on error
      toggleBookmark(videoId);
      return isBookmarked(videoId);
    } finally {
      setIsBookmarking(false);
    }
  }, [toggleBookmark, isBookmarked]);

  const handleFollow = useCallback(async (userId: string): Promise<boolean> => {
    setIsFollowing(true);
    try {
      const newState = toggleFollow(userId);
      
      // Simulate API call
      await fetch('/api/follow', {
        method: newState ? 'POST' : 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId }),
      });
      
      return newState;
    } catch (error) {
      // Revert on error
      toggleFollow(userId);
      return checkIsFollowing(userId);
    } finally {
      setIsFollowing(false);
    }
  }, [toggleFollow, checkIsFollowing]);

  return {
    isLiking,
    isBookmarking,
    isFollowing,
    handleLike,
    handleBookmark,
    handleFollow,
  };
}
