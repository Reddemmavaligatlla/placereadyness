/**
 * KodNest Premium Build System - Color Tokens
 * Strict 4-color system for calm, intentional design
 */

export const colors = {
  // Background - Off-white, warm
  background: '#F7F6F3',
  backgroundHover: '#EFEDE8',
  backgroundActive: '#E8E6E0',

  // Primary Text - Near black
  text: '#111111',
  textSecondary: '#4A4A4A',
  textMuted: '#6B6B6B',

  // Accent - Deep red
  accent: '#8B0000',
  accentHover: '#6B0000',
  accentActive: '#4A0000',

  // Status Colors (muted)
  success: '#4A7C59',
  successLight: '#E8F5EC',
  warning: '#B8860B',
  warningLight: '#FDF6E3',
  error: '#8B0000',
  errorLight: '#FDF2F2',

  // Utility
  border: '#D4D2CC',
  borderLight: '#E8E6E0',
  white: '#FFFFFF',
} as const;

export type ColorToken = keyof typeof colors;
