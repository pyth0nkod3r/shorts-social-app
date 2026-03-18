'use client';

import { Home, Search, Plus, MessageCircle, User } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const tabs = [
  { id: 'home' as const, icon: Home, label: 'Home' },
  { id: 'discover' as const, icon: Search, label: 'Discover' },
  { id: 'create' as const, icon: Plus, label: 'Create', special: true },
  { id: 'inbox' as const, icon: MessageCircle, label: 'Inbox' },
  { id: 'profile' as const, icon: User, label: 'Profile' },
];

export function BottomNav() {
  const { currentTab, setCurrentTab } = useAppStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-vp-bg border-t border-vp-border">
      <div className="flex items-center justify-around h-14 max-w-lg mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCurrentTab(tab.id)}
            className={cn(
              'flex flex-col items-center justify-center flex-1 h-full relative',
              'transition-colors duration-200',
              currentTab === tab.id ? 'text-vp-text' : 'text-vp-text-muted'
            )}
          >
            {tab.special ? (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-7 rounded-lg vp-gradient flex items-center justify-center shadow-lg"
              >
                <tab.icon className="w-5 h-5 text-white" />
              </motion.div>
            ) : (
              <>
                <tab.icon className="w-5 h-5" />
                <span className="text-[10px] mt-0.5 font-medium">{tab.label}</span>
                {currentTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-0.5 w-6 h-0.5 bg-vp-primary rounded-full"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
