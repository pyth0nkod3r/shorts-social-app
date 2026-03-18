import { create } from 'zustand';
import type { AppState, ThemeName } from '@/types';
import { applyTheme, getStoredTheme } from '@/lib/theme';

export const useAppStore = create<AppState>((set, get) => ({
  currentTab: 'home',
  setCurrentTab: (tab) => set({ currentTab: tab }),
  currentUserId: 'user_1', // Default user for demo
  setCurrentUserId: (id) => set({ currentUserId: id }),
  isCommentsOpen: false,
  setIsCommentsOpen: (open) => set({ isCommentsOpen: open }),
  currentVideoId: null,
  setCurrentVideoId: (id) => set({ currentVideoId: id }),
  isMuted: false,
  setIsMuted: (muted) => set({ isMuted: muted }),
  theme: 'dark' as ThemeName,
  setTheme: (theme) => {
    applyTheme(theme);
    set({ theme });
  },
  feedType: 'foryou',
  setFeedType: (type) => set({ feedType: type }),
}));

// Initialize theme on client side
if (typeof window !== 'undefined') {
  const storedTheme = getStoredTheme();
  applyTheme(storedTheme);
  useAppStore.setState({ theme: storedTheme });
}
