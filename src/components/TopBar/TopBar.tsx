import React from 'react';
import { colors } from '../../tokens/colors';

export type StatusType = 'not-started' | 'in-progress' | 'shipped';

export interface TopBarProps {
  projectName: string;
  currentStep: number;
  totalSteps: number;
  status: StatusType;
}

const statusLabels: Record<StatusType, string> = {
  'not-started': 'Not Started',
  'in-progress': 'In Progress',
  'shipped': 'Shipped',
};

const statusColors: Record<StatusType, string> = {
  'not-started': colors.textMuted,
  'in-progress': colors.warning,
  'shipped': colors.success,
};

export const TopBar: React.FC<TopBarProps> = ({
  projectName,
  currentStep,
  totalSteps,
  status,
}) => {
  const containerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '64px',
    padding: '0 24px',
    backgroundColor: colors.white,
    borderBottom: `1px solid ${colors.borderLight}`,
    position: 'sticky',
    top: 0,
    zIndex: 100,
  };

  const projectStyles: React.CSSProperties = {
    fontFamily: '"Playfair Display", Georgia, "Times New Roman", serif',
    fontSize: '18px',
    fontWeight: 600,
    color: colors.text,
  };

  const progressStyles: React.CSSProperties = {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14px',
    color: colors.textSecondary,
    letterSpacing: '0.05em',
  };

  const statusStyles: React.CSSProperties = {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '12px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    padding: '6px 12px',
    borderRadius: '4px',
    backgroundColor: `${statusColors[status]}15`,
    color: statusColors[status],
  };

  return (
    <header style={containerStyles}>
      <div style={projectStyles}>{projectName}</div>
      <div style={progressStyles}>
        Step {currentStep} / {totalSteps}
      </div>
      <div style={statusStyles}>{statusLabels[status]}</div>
    </header>
  );
};

export default TopBar;
