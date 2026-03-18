'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/shorts/Header';
import { BottomNav } from '@/components/shorts/BottomNav';
import { VideoFeed } from '@/components/shorts/VideoFeed';
import { DiscoverPage } from '@/components/shorts/DiscoverPage';
import { CreatePage } from '@/components/shorts/CreatePage';
import { InboxPage } from '@/components/shorts/InboxPage';
import { ProfilePage } from '@/components/shorts/ProfilePage';
import { ThemeSwitcher } from '@/components/shorts/ThemeSwitcher';
import { useAppStore } from '@/lib/store';
import { applyTheme, getStoredTheme } from '@/lib/theme';
import type { Video } from '@/types';

export default function Home() {
  const { currentTab, currentUserId, theme, setTheme } = useAppStore();
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize theme on mount
  useEffect(() => {
    const storedTheme = getStoredTheme();
    if (storedTheme !== theme) {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await fetch(`/api/videos?userId=${currentUserId}`);
      const data = await response.json();
      setVideos(data.videos || []);
    } catch (error) {
      console.error('Failed to fetch videos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="w-full h-screen bg-vp-bg overflow-hidden theme-dark">
      {/* Theme Switcher (temporary for demo) */}
      <ThemeSwitcher />
      
      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="w-full h-full pt-12 pb-14">
        <AnimatePresence mode="wait">
          {currentTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full"
            >
              {isLoading ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-3 border-vp-text-muted/30 border-t-vp-primary rounded-full animate-spin" />
                    <p className="text-vp-text-muted text-sm">Loading videos...</p>
                  </div>
                </div>
              ) : videos.length > 0 ? (
                <VideoFeed initialVideos={videos} />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <p className="text-vp-text-muted">No videos available</p>
                </div>
              )}
            </motion.div>
          )}

          {currentTab === 'discover' && (
            <motion.div
              key="discover"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-full h-full"
            >
              <DiscoverPage userId={currentUserId || 'user_1'} />
            </motion.div>
          )}

          {currentTab === 'create' && (
            <motion.div
              key="create"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full h-full"
            >
              <CreatePage />
            </motion.div>
          )}

          {currentTab === 'inbox' && (
            <motion.div
              key="inbox"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-full h-full"
            >
              <InboxPage />
            </motion.div>
          )}

          {currentTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-full h-full"
            >
              <ProfilePage userId={currentUserId || 'user_1'} currentUserId={currentUserId || 'user_1'} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </main>
  );
}
