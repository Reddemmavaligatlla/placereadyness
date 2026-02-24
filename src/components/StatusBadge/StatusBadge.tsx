import React from 'react';
import { colors } from '../../tokens/colors';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error';

export interface StatusBadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, { bg: string; color: string }> = {
  default: { bg: `${colors.textMuted}15`, color: colors.textMuted },
  success: { bg: colors.successLight, color: colors.success },
  warning: { bg: colors.warningLight, color: colors.warning },
  error: { bg: colors.errorLight, color: colors.error },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  children,
  variant = 'default',
}) => {
  const styles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '12px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    padding: '6px 12px',
    borderRadius: '4px',
    backgroundColor: variantStyles[variant].bg,
    color: variantStyles[variant].color,
  };

  return <span style={styles}>{children}</span>;
};

export default StatusBadge;
