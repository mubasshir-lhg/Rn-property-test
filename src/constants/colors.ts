export const colors = {
    // Primary colors
    primary: '#1A1A1A',
    primaryLight: '#2D2D2D',
    primaryDark: '#0F0F0F',

    // Background colors
    background: '#FFFFFF',
    backgroundSecondary: '#F0F2F5',
    backgroundTertiary: '#E8EAED',

    // Text colors
    textPrimary: '#1A1A1A',
    textSecondary: '#6C757D',
    textTertiary: '#ADB5BD',
    textInverse: '#FFFFFF',

    // Accent colors
    accent: '#2563EB',
    accentLight: '#3B82F6',
    accentDark: '#1E40AF',

    // Status colors
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',

    // Border colors
    border: '#E5E7EB',
    borderLight: '#F3F4F6',
    borderDark: '#D1D5DB',

    // Shadow colors
    shadow: 'rgba(0, 0, 0, 0.15)',
    shadowDark: 'rgba(0, 0, 0, 0.25)',

    // Favorite/Heart color
    favorite: '#EF4444',
    favoriteInactive: '#9CA3AF',
} as const;

export type ColorKey = keyof typeof colors;
