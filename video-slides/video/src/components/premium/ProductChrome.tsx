import React from 'react';
import { Img, staticFile } from 'remotion';
import { DS } from '../../design-system';
import { DEMO } from '../../demo-data';
import { useLayout } from '../../layout';
import { AspectRatioMode } from '../../types';
import { IconLock } from '../icons';

interface ProductChromeProps {
  aspectRatio: AspectRatioMode;
  path: string;
  children: React.ReactNode;
  width?: string | number;
  height?: string | number;
}

export const ProductChrome: React.FC<ProductChromeProps> = ({
  aspectRatio,
  path,
  children,
  width = '100%',
  height = '100%',
}) => {
  const { isVertical, chromeUrl } = useLayout(aspectRatio);
  const url = `${DEMO.url}${path.startsWith('/') ? path : `/${path}`}`;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: DS.color.surfaceRaised,
        borderRadius: isVertical ? DS.radius.md : DS.radius.lg,
        boxShadow: DS.shadow.rest,
        border: DS.border.hairline,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          height: isVertical ? 40 : 44,
          backgroundColor: DS.color.brandMist,
          borderBottom: DS.border.hairline,
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          gap: 10,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', gap: 6 }}>
          {['#D7D1C6', '#D7D1C6', '#D7D1C6'].map((c, i) => (
            <div
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: 99,
                backgroundColor: c,
              }}
            />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            height: 26,
            maxWidth: isVertical ? 720 : 560,
            margin: '0 auto',
            backgroundColor: DS.color.surfaceRaised,
            borderRadius: DS.radius.full,
            border: DS.border.hairline,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            fontSize: chromeUrl,
            color: DS.color.inkMuted,
            fontFamily: DS.font.ui,
          }}
        >
          <IconLock />
          <span>{url}</span>
        </div>
      </div>
      <div
        style={{
          flex: 1,
          minHeight: 0,
          position: 'relative',
          backgroundColor: DS.color.surface,
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const ProductHeader: React.FC<{ compact?: boolean }> = ({
  compact,
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: compact ? '10px 16px' : '14px 20px',
      borderBottom: DS.border.hairline,
      backgroundColor: DS.color.surfaceRaised,
    }}
  >
    <Img
      src={staticFile('assets/logo.png')}
      alt=""
      style={{ height: compact ? 28 : 34, width: 'auto' }}
    />
    <div
      style={{
        fontFamily: DS.font.display,
        fontWeight: 700,
        fontSize: compact ? 14 : 16,
        color: DS.color.ink,
      }}
    >
      AgendaPets
    </div>
    <div
      style={{
        marginLeft: 'auto',
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: DS.color.brandDark,
        backgroundColor: DS.color.brandSoft,
        padding: '4px 10px',
        borderRadius: DS.radius.full,
      }}
    >
      Reserva
    </div>
  </div>
);

export const Stepper: React.FC<{
  steps: string[];
  active: number;
}> = ({ steps, active }) => (
  <div
    style={{
      display: 'flex',
      gap: 8,
      padding: '10px 16px',
      borderBottom: DS.border.hairline,
      backgroundColor: DS.color.brandMist,
    }}
  >
    {steps.map((label, i) => {
      const on = i === active;
      const done = i < active;
      return (
        <div
          key={label}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            opacity: i > active ? 0.45 : 1,
          }}
        >
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 99,
              backgroundColor: on || done ? DS.color.brand : DS.color.occupied,
              color: on || done ? '#fff' : DS.color.occupiedText,
              fontSize: 11,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: DS.font.ui,
              flexShrink: 0,
            }}
          >
            {i + 1}
          </div>
          <span
            style={{
              fontSize: 12,
              fontWeight: on ? 700 : 500,
              color: on ? DS.color.ink : DS.color.inkSecondary,
              fontFamily: DS.font.ui,
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </span>
        </div>
      );
    })}
  </div>
);
