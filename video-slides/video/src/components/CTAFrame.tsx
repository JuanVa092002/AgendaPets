import React from 'react';
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { AspectRatioMode } from '../types';

interface CTAFrameProps {
  aspectRatio: AspectRatioMode;
}

export const CTAFrame: React.FC<CTAFrameProps> = ({ aspectRatio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isVertical = aspectRatio === '9:16';

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  const textSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14 },
  });

  const buttonSpring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 14 },
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: isVertical ? '28px' : '22px',
        maxWidth: isVertical ? '90%' : '880px',
      }}
    >
      {/* Brand Logo & Name */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          transform: `scale(${logoSpring})`,
          opacity: interpolate(logoSpring, [0, 1], [0, 1]),
        }}
      >
        <div
          style={{
            width: isVertical ? '96px' : '110px',
            height: isVertical ? '96px' : '110px',
            borderRadius: '28px',
            backgroundColor: THEME.colors.white,
            padding: '16px',
            boxShadow: '0 20px 40px -10px rgba(124, 154, 74, 0.3), 0 0 0 1px rgba(0,0,0,0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Img
            src={staticFile('assets/logo.png')}
            alt="AgendaPets"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>
        <h1
          style={{
            fontFamily: THEME.fonts.heading,
            fontSize: isVertical ? '42px' : '54px',
            fontWeight: 700,
            color: THEME.colors.ink,
            margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          Agenda<span style={{ color: THEME.colors.sage }}>Pets</span>
        </h1>
      </div>

      {/* Brand Promise */}
      <div
        style={{
          transform: `translateY(${interpolate(textSpring, [0, 1], [25, 0])}px)`,
          opacity: interpolate(textSpring, [0, 1], [0, 1]),
        }}
      >
        <p
          style={{
            fontFamily: THEME.fonts.heading,
            fontSize: isVertical ? '24px' : '28px',
            fontWeight: 600,
            color: THEME.colors.ink,
            margin: '0 0 8px 0',
            lineHeight: 1.3,
          }}
        >
          Menos tiempo coordinando citas.
        </p>
        <p
          style={{
            fontFamily: THEME.fonts.heading,
            fontSize: isVertical ? '24px' : '28px',
            fontWeight: 700,
            color: THEME.colors.sageDark,
            margin: 0,
            lineHeight: 1.3,
          }}
        >
          Más tiempo cuidando mascotas.
        </p>
      </div>

      {/* CTA Button & URL badge */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '14px',
          transform: `scale(${buttonSpring})`,
          opacity: interpolate(buttonSpring, [0, 1], [0, 1]),
          marginTop: '8px',
        }}
      >
        <div
          style={{
            backgroundColor: THEME.colors.sage,
            color: THEME.colors.white,
            padding: isVertical ? '16px 36px' : '18px 44px',
            borderRadius: THEME.borderRadius.full,
            fontSize: isVertical ? '18px' : '20px',
            fontWeight: 700,
            fontFamily: THEME.fonts.body,
            boxShadow: '0 12px 28px rgba(124, 154, 74, 0.4)',
            letterSpacing: '0.02em',
          }}
        >
          Organiza tu peluquería con AgendaPets
        </div>

        <span
          style={{
            fontFamily: THEME.fonts.body,
            fontSize: isVertical ? '16px' : '18px',
            color: THEME.colors.inkMuted,
            fontWeight: 500,
            letterSpacing: '0.02em',
          }}
        >
          🌐 <strong>agendapets.web.app</strong>
        </span>
      </div>
    </div>
  );
};
