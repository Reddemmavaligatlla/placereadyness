import React from 'react';
import { colors } from '../../tokens/colors';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  style,
  ...props
}) => {
  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    width: '100%',
  };

  const labelStyles: React.CSSProperties = {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14px',
    fontWeight: 500,
    color: colors.text,
  };

  const inputStyles: React.CSSProperties = {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '16px',
    padding: '12px 16px',
    borderRadius: '8px',
    border: `1px solid ${error ? colors.error : colors.border}`,
    backgroundColor: colors.white,
    color: colors.text,
    transition: 'border-color 150ms ease-in-out, box-shadow 150ms ease-in-out',
    outline: 'none',
    width: '100%',
  };

  const helperStyles: React.CSSProperties = {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14px',
    color: error ? colors.error : colors.textMuted,
  };

  const [isFocused, setIsFocused] = React.useState(false);

  return (
    <div style={containerStyles}>
      {label && <label style={labelStyles}>{label}</label>}
      <input
        style={{
          ...inputStyles,
          ...(isFocused && !error
            ? { borderColor: colors.accent, boxShadow: `0 0 0 2px ${colors.accent}20` }
            : {}),
          ...style,
        }}
        onFocus={(e) => {
          setIsFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          props.onBlur?.(e);
        }}
        {...props}
      />
      {(helperText || error) && (
        <span style={helperStyles}>{error || helperText}</span>
      )}
    </div>
  );
};

export default Input;
