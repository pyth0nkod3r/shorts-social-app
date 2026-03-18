'use client';

import { Search } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function Header() {
  const { currentTab, feedType, setFeedType } = useAppStore();
  const isHome = currentTab === 'home';

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-vp-bg/80 to-transparent">
      <div className="flex items-center justify-center h-12 max-w-lg mx-auto px-4">
        {isHome ? (
          <div className="flex items-center gap-4">
            <button
              onClick={() => setFeedType('following')}
              className={cn(
                'relative text-base font-medium transition-colors',
                feedType === 'following' ? 'text-vp-text font-bold' : 'text-vp-text-muted hover:text-vp-text'
              )}
            >
              Following
              {feedType === 'following' && (
                <motion.div
                  layoutId="activeHeader"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-vp-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
            <span className="text-vp-text-muted/50">|</span>
            <button
              onClick={() => setFeedType('foryou')}
              className={cn(
                'relative text-base font-medium transition-colors',
                feedType === 'foryou' ? 'text-vp-text font-bold' : 'text-vp-text-muted hover:text-vp-text'
              )}
            >
              For You
              {feedType === 'foryou' && (
                <motion.div
                  layoutId="activeHeader"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-vp-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          </div>
        ) : currentTab === 'discover' ? (
          <div className="flex items-center gap-3 w-full max-w-md">
            <div className="flex-1 flex items-center bg-vp-surface/50 rounded-lg px-3 py-2 border border-vp-border">
              <Search className="w-4 h-4 text-vp-text-muted mr-2" />
              <input
                type="text"
                placeholder="Search"
                className="flex-1 bg-transparent text-vp-text text-sm outline-none placeholder:text-vp-text-muted"
              />
            </div>
          </div>
        ) : currentTab === 'inbox' ? (
          <h1 className="text-vp-text font-bold text-lg">Inbox</h1>
        ) : currentTab === 'profile' ? (
          <h1 className="text-vp-text font-bold text-lg">Profile</h1>
        ) : currentTab === 'create' ? (
          <h1 className="text-vp-text font-bold text-lg">Create</h1>
        ) : null}
      </div>
    </header>
  );
}
