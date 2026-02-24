import React from 'react';
import { colors } from '../../tokens/colors';

export interface ContextHeaderProps {
  headline: string;
  subtext: string;
}

export const ContextHeader: React.FC<ContextHeaderProps> = ({
  headline,
  subtext,
}) => {
  const containerStyles: React.CSSProperties = {
    padding: '40px 24px',
    maxWidth: '1440px',
    margin: '0 auto',
  };

  const headlineStyles: React.CSSProperties = {
    fontFamily: '"Playfair Display", Georgia, "Times New Roman", serif',
    fontSize: '40px',
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: '-0.02em',
    color: colors.text,
    marginBottom: '16px',
    maxWidth: '800px',
  };

  const subtextStyles: React.CSSProperties = {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '18px',
    lineHeight: 1.6,
    color: colors.textSecondary,
    maxWidth: '720px',
  };

  return (
    <div style={containerStyles}>
      <h1 style={headlineStyles}>{headline}</h1>
      <p style={subtextStyles}>{subtext}</p>
    </div>
  );
};

export default ContextHeader;
