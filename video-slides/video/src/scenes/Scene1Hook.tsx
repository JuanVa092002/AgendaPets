import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';
import { AspectRatioMode } from '../types';
import { Caption } from '../components/Caption';

interface SceneProps {
  aspectRatio: AspectRatioMode;
}

export const Scene1Hook: React.FC<SceneProps> = ({ aspectRatio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isVertical = aspectRatio === '9:16';

  // Message 1 (Customer asking for grooming)
  const msg1 = spring({ frame: frame - 10, fps, config: { damping: 14 } });
  // Message 2 (Time passing / unreplied indicator)
  const msg2 = spring({ frame: frame - 45, fps, config: { damping: 14 } });
  // Pulse for "waiting..." dots
  const dotPulse = Math.sin(frame / 6);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}
    >
      {/* Background visual metaphor: Busy Grooming Salon Silhouette / Water Droplets */}
      <div
        style={{
          width: isVertical ? '90%' : '640px',
          backgroundColor: THEME.colors.white,
          borderRadius: THEME.borderRadius.lg,
          padding: isVertical ? '32px 24px' : '40px 36px',
          boxShadow: '0 24px 60px -15px rgba(43, 43, 43, 0.15), 0 0 0 1px rgba(43, 43, 43, 0.06)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: `1px solid ${THEME.colors.border}`, paddingBottom: '14px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '50%', backgroundColor: THEME.colors.sand, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>
            ✂️
          </div>
          <div>
            <strong style={{ fontSize: '16px', color: THEME.colors.ink, display: 'block' }}>Peluquería Canina</strong>
            <span style={{ fontSize: '13px', color: THEME.colors.inkMuted }}>Ocupado atendiendo mascotas...</span>
          </div>
        </div>

        {/* Bubble 1: Pet Parent */}
        <div
          style={{
            alignSelf: 'flex-end',
            backgroundColor: THEME.colors.sage,
            color: THEME.colors.white,
            padding: '14px 20px',
            borderRadius: '20px 20px 4px 20px',
            maxWidth: '85%',
            fontSize: isVertical ? '15px' : '16px',
            lineHeight: 1.4,
            transform: `scale(${msg1}) translateY(${interpolate(msg1, [0, 1], [20, 0])}px)`,
            opacity: interpolate(msg1, [0, 1], [0, 1]),
            boxShadow: '0 4px 14px rgba(124, 154, 74, 0.25)',
          }}
        >
          ¡Hola! ¿Tienen turno libre hoy para baño y corte de mi perro? 🐶
          <span style={{ fontSize: '11px', opacity: 0.8, display: 'block', textAlign: 'right', marginTop: '4px' }}>10:14 AM ✓✓</span>
        </div>

        {/* Bubble 2: Pending / Unanswered Tension */}
        {frame > 45 && (
          <div
            style={{
              alignSelf: 'flex-start',
              backgroundColor: '#F7F4EE',
              color: THEME.colors.inkMuted,
              padding: '14px 20px',
              borderRadius: '20px 20px 20px 4px',
              maxWidth: '85%',
              fontSize: isVertical ? '14px' : '15px',
              fontStyle: 'italic',
              transform: `scale(${msg2}) translateY(${interpolate(msg2, [0, 1], [20, 0])}px)`,
              opacity: interpolate(msg2, [0, 1], [0, 1]),
              border: `1px dashed ${THEME.colors.border}`,
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span>⏳ Manos ocupadas con la tijera y el secador...</span>
            <span style={{ opacity: dotPulse > 0 ? 1 : 0.3 }}>•••</span>
          </div>
        )}
      </div>

      <Caption
        tag="El problema actual"
        text="¿Todavía esperas respuesta para reservar?"
        aspectRatio={aspectRatio}
      />
    </div>
  );
};
