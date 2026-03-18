'use client';

import { useState, useEffect, useCallback } from 'react';
import type { TikTokVideo } from '@/types';

interface UseFeedReturn {
  videos: TikTokVideo[];
  isLoading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
}

export function useFeed(initialVideos?: TikTokVideo[]): UseFeedReturn {
  const [videos, setVideos] = useState<TikTokVideo[]>(initialVideos || []);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchVideos = useCallback(async (cursor?: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const url = cursor 
        ? `/api/videos?cursor=${cursor}` 
        : '/api/videos';
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch videos');
      }
      
      setVideos(prev => cursor ? [...prev, ...data.videos] : data.videos);
      setHasMore(data.hasMore);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;
    
    const lastVideo = videos[videos.length - 1];
    if (lastVideo) {
      await fetchVideos(lastVideo.id);
    }
  }, [isLoading, hasMore, videos, fetchVideos]);

  const refresh = useCallback(async () => {
    await fetchVideos();
  }, [fetchVideos]);

  useEffect(() => {
    if (!initialVideos || initialVideos.length === 0) {
      fetchVideos();
    }
  }, []);

  return {
    videos,
    isLoading,
    error,
    hasMore,
    loadMore,
    refresh,
  };
}
