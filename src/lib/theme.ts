export type ThemeName = 'dark' | 'light' | 'vibrant';

export interface ThemeConfig {
  name: ThemeName;
  label: string;
  description: string;
}

export const themes: ThemeConfig[] = [
  {
    name: 'dark',
    label: 'Dark',
    description: 'A sleek dark theme perfect for video content',
  },
  {
    name: 'light',
    label: 'Light',
    description: 'A clean, bright theme for daytime use',
  },
  {
    name: 'vibrant',
    label: 'Vibrant',
    description: 'A colorful, energetic theme with bold accents',
  },
];

export function applyTheme(theme: ThemeName) {
  const root = document.documentElement;
  
  // Remove all theme classes
  root.classList.remove('theme-dark', 'theme-light', 'theme-vibrant');
  
  // Add the new theme class
  root.classList.add(`theme-${theme}`);
  
  // Store preference
  localStorage.setItem('vp-theme', theme);
}

export function getStoredTheme(): ThemeName {
  if (typeof window === 'undefined') return 'dark';
  return (localStorage.getItem('vp-theme') as ThemeName) || 'dark';
}
