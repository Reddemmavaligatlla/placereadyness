import React from 'react';
import { colors } from '../../tokens/colors';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  padding?: 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  padding = 'md',
  style,
  ...props
}) => {
  const paddingMap = {
    sm: '16px',
    md: '24px',
    lg: '40px',
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: colors.white,
    border: `1px solid ${colors.borderLight}`,
    borderRadius: '12px',
    padding: paddingMap[padding],
    transition: 'border-color 150ms ease-in-out',
    ...style,
  };

  return (
    <div style={cardStyles} {...props}>
      {children}
    </div>
  );
};

export default Card;
