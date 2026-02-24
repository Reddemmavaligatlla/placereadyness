import React, { useState } from 'react';
import { colors } from '../../tokens/colors';

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
  proof?: string;
}

export interface ProofFooterProps {
  items: ChecklistItem[];
  onItemToggle: (id: string, checked: boolean) => void;
  onProofSubmit: (id: string, proof: string) => void;
}

export const ProofFooter: React.FC<ProofFooterProps> = ({
  items,
  onItemToggle,
  onProofSubmit,
}) => {
  const [proofInputs, setProofInputs] = useState<Record<string, string>>({});

  const containerStyles: React.CSSProperties = {
    backgroundColor: colors.white,
    borderTop: `1px solid ${colors.borderLight}`,
    padding: '24px',
    position: 'sticky',
    bottom: 0,
    zIndex: 100,
  };

  const innerStyles: React.CSSProperties = {
    maxWidth: '1440px',
    margin: '0 auto',
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: '"Playfair Display", Georgia, "Times New Roman", serif',
    fontSize: '20px',
    fontWeight: 600,
    color: colors.text,
    marginBottom: '16px',
  };

  const listStyles: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '24px',
    listStyle: 'none',
    padding: 0,
    margin: 0,
  };

  const itemStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: '1 1 200px',
  };

  const checkboxContainerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  };

  const checkboxStyles: React.CSSProperties = {
    width: '20px',
    height: '20px',
    border: `2px solid ${colors.border}`,
    borderRadius: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 150ms ease-in-out',
  };

  const labelStyles: React.CSSProperties = {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '16px',
    color: colors.text,
    cursor: 'pointer',
  };

  const inputStyles: React.CSSProperties = {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: '14px',
    padding: '8px 12px',
    borderRadius: '4px',
    border: `1px solid ${colors.border}`,
    backgroundColor: colors.background,
    color: colors.text,
    outline: 'none',
    width: '100%',
  };

  const handleCheckboxClick = (item: ChecklistItem) => {
    onItemToggle(item.id, !item.checked);
  };

  const handleProofChange = (id: string, value: string) => {
    setProofInputs((prev) => ({ ...prev, [id]: value }));
  };

  const handleProofBlur = (id: string) => {
    const proof = proofInputs[id];
    if (proof && proof.trim()) {
      onProofSubmit(id, proof.trim());
    }
  };

  return (
    <footer style={containerStyles}>
      <div style={innerStyles}>
        <h3 style={titleStyles}>Proof Checklist</h3>
        <ul style={listStyles}>
          {items.map((item) => (
            <li key={item.id} style={itemStyles}>
              <div
                style={checkboxContainerStyles}
                onClick={() => handleCheckboxClick(item)}
              >
                <span
                  style={{
                    ...checkboxStyles,
                    backgroundColor: item.checked ? colors.accent : colors.white,
                    borderColor: item.checked ? colors.accent : colors.border,
                  }}
                >
                  {item.checked && (
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M2 6L5 9L10 3"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span style={labelStyles}>{item.label}</span>
              </div>
              {item.checked && (
                <input
                  type="text"
                  placeholder="Add proof (URL, commit, etc.)"
                  value={proofInputs[item.id] || item.proof || ''}
                  onChange={(e) => handleProofChange(item.id, e.target.value)}
                  onBlur={() => handleProofBlur(item.id)}
                  style={inputStyles}
                />
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default ProofFooter;
