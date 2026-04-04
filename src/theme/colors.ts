export type ThemeName = 'light' | 'dark';

export type ThemeColors = {
  bg: string;
  card: string;
  text: string;
  textMuted: string;
  primary: string;
  tabBar: string;
  border: string;
  danger: string;
  success: string;
  warning: string;
  overlay: string;
  inputBg: string;
  /** LinearGradient stops (ambient background behind glass UI). */
  bgGradient: readonly [string, string, string];
  /** Frosted card / row fill. */
  glassCard: string;
  /** Hairline borders on glass surfaces. */
  glassBorder: string;
};

export const lightColors: ThemeColors = {
  bg: '#f0f2f8',
  card: '#ffffff',
  text: '#111827',
  textMuted: '#6b7280',
  primary: '#4f46e5',
  tabBar: '#ffffff',
  border: '#e5e7eb',
  danger: '#dc2626',
  success: '#16a34a',
  warning: '#d97706',
  overlay: 'rgba(0,0,0,0.45)',
  inputBg: '#f3f4f6',
  bgGradient: ['#d4dcff', '#eef1ff', '#f5f7fb'],
  glassCard: 'rgba(255,255,255,0.78)',
  glassBorder: 'rgba(255,255,255,0.65)',
};

export const darkColors: ThemeColors = {
  bg: '#0c0e14',
  card: '#161b26',
  text: '#f3f4f6',
  textMuted: '#9ca3af',
  primary: '#818cf8',
  tabBar: '#111827',
  border: '#2d3748',
  danger: '#f87171',
  success: '#4ade80',
  warning: '#fbbf24',
  overlay: 'rgba(0,0,0,0.65)',
  inputBg: '#1f2937',
  bgGradient: ['#05070d', '#141c2e', '#0a0c12'],
  glassCard: 'rgba(255,255,255,0.07)',
  glassBorder: 'rgba(255,255,255,0.14)',
};
