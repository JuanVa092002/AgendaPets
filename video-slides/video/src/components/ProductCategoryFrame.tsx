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

interface ProductCategoryFrameProps {
  aspectRatio: AspectRatioMode;
}

export const ProductCategoryFrame: React.FC<ProductCategoryFrameProps> = ({
  aspectRatio,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isVertical = aspectRatio === '9:16';

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const step1Spring = spring({
    frame: frame - 20,
    fps,
    config: { damping: 12, stiffness: 90 },
  });
  const step2Spring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 12, stiffness: 90 },
  });
  const step3Spring = spring({
    frame: frame - 60,
    fps,
    config: { damping: 12, stiffness: 90 },
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        width: '100%',
        maxWidth: isVertical ? '95%' : '1100px',
        margin: '0 auto',
      }}
    >
      {/* Brand Badge */}
      <div
        style={{
          transform: `scale(${logoSpring})`,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: isVertical ? '24px' : '20px',
        }}
      >
        <img
          src={staticFile('assets/logo.png')}
          alt="AgendaPets Logo"
          style={{
            height: isVertical ? '70px' : '65px',
            width: 'auto',
          }}
        />
      </div>

      {/* Main Headline */}
      <div
        style={{
          fontFamily: THEME.fonts.heading,
          fontSize: isVertical ? '34px' : '38px',
          fontWeight: 800,
          color: THEME.colors.ink,
          lineHeight: 1.25,
          marginBottom: isVertical ? '36px' : '32px',
          maxWidth: '850px',
        }}
      >
        De la coordinación manual a una experiencia clara y organizada.
      </div>

      {/* Transformation Flow: Preguntar -> Elegir -> Reservar */}
      <div
        style={{
          display: 'flex',
          flexDirection: isVertical ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: isVertical ? '16px' : '20px',
          width: '100%',
        }}
      >
        {/* Step 1: Pasado */}
        <div
          style={{
            transform: `scale(${Math.max(0, step1Spring)})`,
            backgroundColor: '#F7F5F0',
            border: '1.5px dashed rgba(43, 43, 43, 0.2)',
            padding: isVertical ? '18px 24px' : '20px 28px',
            borderRadius: THEME.borderRadius.md,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            minWidth: isVertical ? '85%' : '240px',
            opacity: 0.75,
          }}
        >
          <span style={{ fontSize: '24px' }}>💬</span>
          <span
            style={{
              fontSize: '13px',
              fontWeight: 700,
              color: '#888888',
              letterSpacing: '1px',
            }}
          >
            ANTES
          </span>
          <span
            style={{
              fontFamily: THEME.fonts.heading,
              fontSize: isVertical ? '20px' : '18px',
              fontWeight: 700,
              color: '#666666',
              textDecoration: 'line-through',
            }}
          >
            Preguntar por chat
          </span>
        </div>

        {/* Transition Arrow */}
        <div
          style={{
            fontSize: '24px',
            color: THEME.colors.sage,
            fontWeight: 900,
            transform: isVertical ? 'rotate(90deg)' : 'none',
          }}
        >
          ➔
        </div>

        {/* Step 2: Elegir */}
        <div
          style={{
            transform: `scale(${Math.max(0, step2Spring)})`,
            backgroundColor: THEME.colors.white,
            border: `2px solid ${THEME.colors.sageLight}`,
            boxShadow: '0 8px 24px rgba(124, 154, 74, 0.12)',
            padding: isVertical ? '18px 24px' : '20px 28px',
            borderRadius: THEME.borderRadius.md,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            minWidth: isVertical ? '85%' : '240px',
          }}
        >
          <span style={{ fontSize: '24px' }}>✨</span>
          <span
            style={{
              fontSize: '13px',
              fontWeight: 700,
              color: THEME.colors.sageDark,
              letterSpacing: '1px',
            }}
          >
            PASO 1
          </span>
          <span
            style={{
              fontFamily: THEME.fonts.heading,
              fontSize: isVertical ? '20px' : '18px',
              fontWeight: 700,
              color: THEME.colors.ink,
            }}
          >
            Elegir servicios
          </span>
          <span
            style={{
              fontSize: '13px',
              color: THEME.colors.inkMuted,
            }}
          >
            Precios visibles en COP
          </span>
        </div>

        {/* Transition Arrow */}
        <div
          style={{
            fontSize: '24px',
            color: THEME.colors.sage,
            fontWeight: 900,
            transform: isVertical ? 'rotate(90deg)' : 'none',
          }}
        >
          ➔
        </div>

        {/* Step 3: Reservar */}
        <div
          style={{
            transform: `scale(${Math.max(0, step3Spring)})`,
            backgroundColor: THEME.colors.sage,
            color: THEME.colors.white,
            boxShadow: '0 12px 32px rgba(124, 154, 74, 0.3)',
            padding: isVertical ? '18px 24px' : '20px 28px',
            borderRadius: THEME.borderRadius.md,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            minWidth: isVertical ? '85%' : '240px',
          }}
        >
          <span style={{ fontSize: '24px' }}>📅</span>
          <span
            style={{
              fontSize: '13px',
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.85)',
              letterSpacing: '1px',
            }}
          >
            PASO 2
          </span>
          <span
            style={{
              fontFamily: THEME.fonts.heading,
              fontSize: isVertical ? '20px' : '18px',
              fontWeight: 700,
              color: THEME.colors.white,
            }}
          >
            Reservar turno libre
          </span>
          <span
            style={{
              fontSize: '13px',
              color: 'rgba(255, 255, 255, 0.9)',
            }}
          >
            Sin cruces de horario
          </span>
        </div>
      </div>
    </div>
  );
};
