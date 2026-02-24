import React, { useState } from 'react';
import { colors } from '../../tokens/colors';
import { Button } from '../Button';

export interface PromptBoxProps {
  prompt: string;
  onCopy?: () => void;
  onBuildInLovable?: () => void;
  onItWorked?: () => void;
  onError?: () => void;
  onAddScreenshot?: () => void;
}

export const PromptBox: React.FC<PromptBoxProps> = ({
  prompt,
  onCopy,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
}) => {
  const [copied, setCopied] = useState(false);

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: '"Playfair Display", Georgia, "Times New Roman", serif',
    fontSize: '18px',
    fontWeight: 600,
    color: colors.text,
    marginBottom: '4px',
  };

  const subtitleStyles: React.CSSProperties = {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '13px',
    color: colors.textSecondary,
    marginBottom: '8px',
  };

  const boxStyles: React.CSSProperties = {
    backgroundColor: colors.backgroundHover,
    border: `1px solid ${colors.borderLight}`,
    borderRadius: '8px',
    padding: '16px',
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '13px',
    lineHeight: 1.7,
    color: colors.text,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  };

  const buttonGroupStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '8px',
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={containerStyles}>
      <h4 style={titleStyles}>Prompt for builders</h4>
      <p style={subtitleStyles}>Share this when asking another system to reproduce this layout.</p>
      <div style={boxStyles}>{prompt}</div>
      <div style={buttonGroupStyles}>
        <Button variant="primary" size="sm" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </Button>
        {onBuildInLovable && (
          <Button variant="secondary" size="sm" onClick={onBuildInLovable}>
            Build in Lovable
          </Button>
        )}
        {onItWorked && (
          <Button variant="secondary" size="sm" onClick={onItWorked}>
            It Worked
          </Button>
        )}
        {onError && (
          <Button variant="secondary" size="sm" onClick={onError}>
            Error
          </Button>
        )}
        {onAddScreenshot && (
          <Button variant="secondary" size="sm" onClick={onAddScreenshot} style={{ gridColumn: 'span 2' }}>
            Add Screenshot
          </Button>
        )}
      </div>
    </div>
  );
};

export default PromptBox;
