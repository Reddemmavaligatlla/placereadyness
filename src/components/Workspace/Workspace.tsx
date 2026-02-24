import React from 'react';
import { colors } from '../../tokens/colors';

export interface WorkspaceProps {
  children: React.ReactNode;
}

export const PrimaryWorkspace: React.FC<WorkspaceProps> = ({ children }) => {
  const styles: React.CSSProperties = {
    flex: '0 0 70%',
    padding: '24px',
    minHeight: 'calc(100vh - 64px - 200px)',
  };

  return <main style={styles}>{children}</main>;
};

export const SecondaryPanel: React.FC<WorkspaceProps> = ({ children }) => {
  const styles: React.CSSProperties = {
    flex: '0 0 30%',
    padding: '24px',
    backgroundColor: colors.backgroundHover,
    borderLeft: `1px solid ${colors.borderLight}`,
    minHeight: 'calc(100vh - 64px - 200px)',
  };

  return <aside style={styles}>{children}</aside>;
};

export const WorkspaceContainer: React.FC<WorkspaceProps> = ({ children }) => {
  const styles: React.CSSProperties = {
    display: 'flex',
    maxWidth: '1440px',
    margin: '0 auto',
  };

  return <div style={styles}>{children}</div>;
};

export default WorkspaceContainer;
