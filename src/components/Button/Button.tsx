import React from 'react';
import { colors } from '../../tokens/colors';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  style,
  ...props
}) => {
  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontWeight: 500,
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out',
    border: 'none',
    outline: 'none',
  };

  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: {
      padding: '8px 16px',
      fontSize: '14px',
      height: '36px',
    },
    md: {
      padding: '12px 24px',
      fontSize: '16px',
      height: '44px',
    },
    lg: {
      padding: '16px 32px',
      fontSize: '18px',
      height: '56px',
    },
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: colors.accent,
      color: colors.white,
    },
    secondary: {
      backgroundColor: 'transparent',
      color: colors.accent,
      border: `1px solid ${colors.accent}`,
    },
    ghost: {
      backgroundColor: 'transparent',
      color: colors.text,
    },
  };

  const hoverStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: colors.accentHover,
    },
    secondary: {
      backgroundColor: colors.accent,
      color: colors.white,
    },
    ghost: {
      backgroundColor: colors.backgroundHover,
    },
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      style={{
        ...baseStyles,
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...(isHovered ? hoverStyles[variant] : {}),
        ...style,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
