// GlucoLife Design System — Colors, Typography, Spacing
// Ported from the web app's oklch-based Tailwind tokens

export const Colors = {
  light: {
    background: '#F5F3EF',       // warm cream
    foreground: '#1E1B2E',       // deep navy
    card: '#FFFFFF',
    cardForeground: '#1E1B2E',
    primary: '#1A9E8C',          // calming teal
    primaryForeground: '#FFFFFF',
    secondary: '#EDE9DF',
    secondaryForeground: '#3D3852',
    muted: '#E8E4DA',
    mutedForeground: '#6B6580',
    accent: '#E8842E',           // energetic orange
    accentForeground: '#FFFFFF',
    destructive: '#C4391D',
    border: '#DDD8CC',
    input: '#E8E4DA',
    ring: '#1A9E8C',
    // Semantic colors
    success: '#22A861',
    successLight: '#ECFDF5',
    warning: '#D4A828',
    warningLight: '#FFFBEB',
    // Health-specific
    xpOrange: '#E8842E',
    streakOrange: '#EB9030',
    glucoseRed: '#EF4444',
    glucoseRedLight: '#FEF2F2',
    emerald: '#10B981',
    emeraldLight: '#ECFDF5',
    amber: '#F59E0B',
    amberLight: '#FFFBEB',
    // Gradient
    gradientStart: '#5B3DC8',
    gradientEnd: '#7C5CE7',
    // Leaderboard
    gold: '#D97706',
    goldBg: '#FEF3C7',
    silver: '#64748B',
    silverBg: '#F1F5F9',
    bronze: '#EA580C',
    bronzeBg: '#FFF7ED',
  },
  dark: {
    background: '#0F0D1A',
    foreground: '#F0EDE5',
    card: '#1A1726',
    cardForeground: '#F0EDE5',
    primary: '#2EC4B6',
    primaryForeground: '#0F0D1A',
    secondary: '#252236',
    secondaryForeground: '#F0EDE5',
    muted: '#252236',
    mutedForeground: '#A09BB0',
    accent: '#E8842E',
    accentForeground: '#0F0D1A',
    destructive: '#B33A1D',
    border: '#302C40',
    input: '#252236',
    ring: '#2EC4B6',
    success: '#22A861',
    successLight: '#0D2818',
    warning: '#D4A828',
    warningLight: '#2D2006',
    xpOrange: '#E8842E',
    streakOrange: '#EB9030',
    glucoseRed: '#EF4444',
    glucoseRedLight: '#2D1010',
    emerald: '#10B981',
    emeraldLight: '#0D2818',
    amber: '#F59E0B',
    amberLight: '#2D2006',
    gradientStart: '#5B3DC8',
    gradientEnd: '#7C5CE7',
    gold: '#D97706',
    goldBg: '#2D2006',
    silver: '#94A3B8',
    silverBg: '#1E293B',
    bronze: '#EA580C',
    bronzeBg: '#2D1A06',
  },
};

export const Typography = {
  family: {
    regular: 'System',
    medium: 'System',
    semibold: 'System',
    bold: 'System',
  },
  size: {
    xs: 11,
    sm: 13,
    base: 15,
    lg: 17,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.65,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
};
