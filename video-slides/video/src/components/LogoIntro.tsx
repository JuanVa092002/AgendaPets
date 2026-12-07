import React from 'react';
import {
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { THEME } from '../styles/theme';
import { AspectRatioMode } from '../types';

interface LogoIntroProps {
  aspectRatio: AspectRatioMode;
}

export const LogoIntro: React.FC<LogoIntroProps> = ({ aspectRatio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isVertical = aspectRatio === '9:16';

  // Smooth entrance
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const textOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textTranslateY = interpolate(frame, [15, 35], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Microanimation badge entrance
  const badgeScale = spring({
    frame: frame - 25,
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        maxWidth: isVertical ? '90%' : '960px',
        margin: '0 auto',
      }}
    >
      {/* Category Pill Badge */}
      <div
        style={{
          transform: `scale(${Math.max(0, badgeScale)})`,
          opacity: interpolate(frame, [20, 35], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: THEME.colors.sageLight,
          color: THEME.colors.sageDark,
          padding: isVertical ? '8px 18px' : '10px 24px',
          borderRadius: THEME.borderRadius.full,
          fontSize: isVertical ? '22px' : '18px',
          fontWeight: 700,
          fontFamily: THEME.fonts.body,
          marginBottom: isVertical ? '32px' : '24px',
          boxShadow: '0 4px 16px rgba(124, 154, 74, 0.15)',
          border: `1px solid rgba(124, 154, 74, 0.25)`,
        }}
      >
        <span>📅</span>
        <span>PLATAFORMA WEB OFICIAL DE RESERVAS</span>
        <span>🐾</span>
      </div>

      {/* Main Logo */}
      <div
        style={{
          transform: `scale(${logoScale})`,
          marginBottom: isVertical ? '32px' : '24px',
          position: 'relative',
        }}
      >
        <img
          src={staticFile('assets/logo.png')}
          alt="AgendaPets Logo"
          style={{
            height: isVertical ? '140px' : '120px',
            width: 'auto',
            objectFit: 'contain',
            filter: 'drop-shadow(0 12px 28px rgba(43, 43, 43, 0.12))',
          }}
        />
      </div>

      {/* Immediate Category Definition */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${textTranslateY}px)`,
          fontFamily: THEME.fonts.heading,
          fontSize: isVertical ? '42px' : '44px',
          fontWeight: 800,
          color: THEME.colors.ink,
          lineHeight: 1.25,
          marginBottom: isVertical ? '20px' : '16px',
        }}
      >
        AgendaPets es la plataforma de reservas para peluquerías de mascotas.
      </div>

      {/* Subtitle / Promise */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${textTranslateY}px)`,
          fontFamily: THEME.fonts.body,
          fontSize: isVertical ? '26px' : '22px',
          fontWeight: 500,
          color: THEME.colors.inkMuted,
          lineHeight: 1.4,
          maxWidth: '750px',
        }}
      >
        Una forma más simple de organizar el cuidado de tu mascota y el negocio de grooming.
      </div>
    </div>
  );
};
