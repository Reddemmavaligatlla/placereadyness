import React, { useState } from 'react';
import {
  TopBar,
  ContextHeader,
  WorkspaceContainer,
  PrimaryWorkspace,
  SecondaryPanel,
  ProofFooter,
  Card,
  Button,
  Input,
  PromptBox,
  StatusBadge,
  type ChecklistItem,
  type StatusType,
} from '../src';
import { colors } from '../src/tokens/colors';
import { spacing } from '../src/tokens/spacing';

const ColorSwatch: React.FC<{ name: string; hex: string; label: string }> = ({ name, hex, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
    <div
      style={{
        width: '40px',
        height: '40px',
        backgroundColor: hex,
        border: `1px solid ${colors.border}`,
        borderRadius: '4px',
      }}
    />
    <div>
      <div style={{ fontSize: '14px', fontWeight: 500, color: colors.text }}>{name}</div>
      <div style={{ fontSize: '12px', color: colors.textMuted }}>{hex}</div>
      <div style={{ fontSize: '11px', color: colors.textMuted }}>{label}</div>
    </div>
  </div>
);

const SpacingItem: React.FC<{ value: string; description: string }> = ({ value, description }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
    <span style={{ fontSize: '14px', color: colors.text, fontFamily: 'var(--kodnest-font-sans)' }}>{value}</span>
    <span style={{ fontSize: '13px', color: colors.textMuted, textAlign: 'right' }}>{description}</span>
  </div>
);

const DemoApp: React.FC = () => {
  const [status, setStatus] = useState<StatusType>('not-started');
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: '1', label: 'UI Built', checked: false },
    { id: '2', label: 'Logic Working', checked: false },
    { id: '3', label: 'Test Passed', checked: false },
    { id: '4', label: 'Deployed', checked: false },
  ]);

  const handleItemToggle = (id: string, checked: boolean) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked } : item))
    );
  };

  const handleProofSubmit = (id: string, proof: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, proof } : item))
    );
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar
        projectName="KodNest Premium Build System"
        currentStep={1}
        totalSteps={4}
        status={status}
      />

      <ContextHeader
        headline="Define the foundation of your build system."
        subtext="Establish a calm, coherent interface language that keeps every build predictable and production-ready."
      />

      <WorkspaceContainer>
        <PrimaryWorkspace>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <section>
              <h3 style={{ fontFamily: 'var(--kodnest-font-serif)', fontSize: '20px', marginBottom: '8px' }}>
                Layout & Structure
              </h3>
              <p style={{ fontSize: '14px', color: colors.textSecondary, marginBottom: '16px' }}>
                Preview how the top bar, context header, workspace, and proof footer align into a single, reliable frame.
              </p>
            </section>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <Card padding="md">
                <h4 style={{ fontFamily: 'var(--kodnest-font-serif)', fontSize: '16px', marginBottom: '16px' }}>
                  Color system
                </h4>
                <ColorSwatch name="Background" hex={colors.background} label="Off-white" />
                <ColorSwatch name="Primary text" hex={colors.text} label="Near black" />
                <ColorSwatch name="Accent" hex={colors.accent} label="Deep red" />
                <ColorSwatch name="Success" hex={colors.success} label="Muted green" />
                <ColorSwatch name="Warning" hex={colors.warning} label="Muted amber" />
              </Card>

              <Card padding="md">
                <h4 style={{ fontFamily: 'var(--kodnest-font-serif)', fontSize: '16px', marginBottom: '16px' }}>
                  Spacing scale
                </h4>
                <SpacingItem value="8px" description="Tight coupling, subtle separation." />
                <SpacingItem value="16px" description="Default padding and gaps." />
                <SpacingItem value="24px" description="Section breathing room." />
                <SpacingItem value="40px" description="Major structural spacing." />
                <SpacingItem value="64px" description="Page-level whitespace." />
              </Card>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <Card padding="md">
                <h4 style={{ fontFamily: 'var(--kodnest-font-serif)', fontSize: '16px', marginBottom: '16px' }}>
                  Buttons
                </h4>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Button variant="primary">Primary action</Button>
                  <Button variant="secondary">Secondary action</Button>
                  <Button variant="ghost">Tertiary</Button>
                </div>
              </Card>

              <Card padding="md">
                <h4 style={{ fontFamily: 'var(--kodnest-font-serif)', fontSize: '16px', marginBottom: '16px' }}>
                  Inputs
                </h4>
                <Input label="Label" placeholder="Calm, predictable interactions here" />
              </Card>
            </div>
          </div>
        </PrimaryWorkspace>

        <SecondaryPanel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <Card padding="md">
              <h4 style={{ fontFamily: 'var(--kodnest-font-serif)', fontSize: '18px', marginBottom: '8px', marginTop: 0 }}>
                Step context
              </h4>
              <p style={{ fontSize: '14px', color: colors.textSecondary, marginBottom: '16px', lineHeight: 1.6 }}>
                Keep this frame steady. Every future feature will sit inside this layout.
              </p>
              <ul style={{ fontSize: '13px', color: colors.textSecondary, paddingLeft: '16px', lineHeight: 1.8, margin: 0 }}>
                <li>Use only the defined spacing and color tokens.</li>
                <li>Keep headings short, direct, and free of hype.</li>
                <li>Avoid decoration that does not clarify intent.</li>
              </ul>
            </Card>

            <Card padding="md">
              <PromptBox
                prompt={`Implement the KodNest Premium Build System frame:
- Top bar with product name, progress, and status badge.
- Context header with large serif headline and one-line purpose.
- Primary workspace (70%) with calm cards and predictable components.
- Secondary panel (30%) with explanation, prompt box, and action buttons.
- Proof footer with four checkboxes that each collect user proof.`}
                onCopy={() => console.log('Copied!')}
                onBuildInLovable={() => console.log('Build in Lovable')}
                onItWorked={() => console.log('It Worked!')}
                onError={() => console.log('Error reported')}
                onAddScreenshot={() => console.log('Add Screenshot')}
              />
            </Card>
          </div>
        </SecondaryPanel>
      </WorkspaceContainer>

      <div style={{ marginTop: 'auto' }}>
        <ProofFooter
          items={checklist}
          onItemToggle={handleItemToggle}
          onProofSubmit={handleProofSubmit}
        />
      </div>
    </div>
  );
};

export default DemoApp;
