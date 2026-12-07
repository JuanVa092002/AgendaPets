import React from 'react';
import { THEME } from '../styles/theme';
import { AspectRatioMode } from '../types';

interface BrowserMockupProps {
  children: React.ReactNode;
  aspectRatio: AspectRatioMode;
  path?: string;
  elevation?: number;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  children,
  aspectRatio,
  path = '',
  elevation = 28,
}) => {
  const isVertical = aspectRatio === '9:16';
  const url = `agendapets.web.app${path ? `/${path}` : ''}`;

  return (
    <div
      style={{
        width: '100%',
        maxWidth: isVertical ? '980px' : '1560px',
        height: isVertical ? '82%' : '78%',
        backgroundColor: THEME.colors.white,
        borderRadius: isVertical ? THEME.borderRadius.md : THEME.borderRadius.lg,
        boxShadow: `0 ${elevation}px 60px -15px ${THEME.colors.shadow}, 0 0 0 1px ${THEME.colors.border}`,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Top Window Bar */}
      <div
        style={{
          height: isVertical ? '44px' : '52px',
          backgroundColor: '#FAF8F5',
          borderBottom: `1px solid ${THEME.colors.border}`,
          display: 'flex',
          alignItems: 'center',
          padding: '0 18px',
          gap: '12px',
        }}
      >
        {/* Window control buttons */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#FF5F56' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27C93F' }} />
        </div>

        {/* URL Pill */}
        <div
          style={{
            flex: 1,
            maxWidth: isVertical ? '600px' : '520px',
            margin: '0 auto',
            height: isVertical ? '28px' : '32px',
            backgroundColor: THEME.colors.white,
            borderRadius: THEME.borderRadius.full,
            border: `1px solid ${THEME.colors.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: isVertical ? '13px' : '14px',
            color: THEME.colors.inkMuted,
            fontFamily: THEME.fonts.body,
          }}
        >
          <span style={{ fontSize: '12px', color: THEME.colors.sageDark }}>🔒</span>
          <span>{url}</span>
        </div>
      </div>

      {/* Screen Viewport */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: THEME.colors.white,
        }}
      >
        {children}
      </div>
    </div>
  );
};
