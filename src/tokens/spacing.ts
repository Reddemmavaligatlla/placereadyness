/**
 * KodNest Premium Build System - Spacing Tokens
 * Strict scale: 8px, 16px, 24px, 40px, 64px
 */

export const spacing = {
  // Base Scale
  '0': '0',
  '1': '8px',
  '2': '16px',
  '3': '24px',
  '4': '40px',
  '5': '64px',

  // Semantic aliases
  xs: '8px',
  sm: '16px',
  md: '24px',
  lg: '40px',
  xl: '64px',

  // Layout
  workspace: '70%',
  panel: '30%',
} as const;

export type SpacingToken = keyof typeof spacing;

// Layout structure constants
export const layout = {
  topBarHeight: '64px',
  contextHeaderHeight: 'auto',
  proofFooterHeight: 'auto',
  primaryWorkspace: '70%',
  secondaryPanel: '30%',
  maxContentWidth: '1440px',
} as const;
