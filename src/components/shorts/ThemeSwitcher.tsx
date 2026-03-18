'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { themes } from '@/lib/theme';
import { cn } from '@/lib/utils';
import type { ThemeName } from '@/types';

export function ThemeSwitcher() {
  const { theme, setTheme } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-14 right-3 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-8 h-8 rounded-full vp-glass flex items-center justify-center text-vp-text"
      >
        <Palette className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-10 right-0 bg-vp-surface border border-vp-border rounded-lg p-2 min-w-40"
          >
            {themes.map((t) => (
              <button
                key={t.name}
                onClick={() => {
                  setTheme(t.name as ThemeName);
                  setIsOpen(false);
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                  theme === t.name
                    ? 'bg-vp-primary/20 text-vp-text'
                    : 'hover:bg-vp-surface/80 text-vp-text-muted'
                )}
              >
                <div
                  className="w-5 h-5 rounded-full border-2 border-vp-border"
                  style={{
                    background: t.name === 'dark'
                      ? 'linear-gradient(135deg, #1a1a1a, #000)'
                      : t.name === 'light'
                      ? 'linear-gradient(135deg, #fff, #f0f0f0)'
                      : 'linear-gradient(135deg, #7c3aed, #ec4899)',
                  }}
                />
                <span className="flex-1 text-left text-sm">{t.label}</span>
                {theme === t.name && (
                  <Check className="w-4 h-4 text-vp-primary" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
