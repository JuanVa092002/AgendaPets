import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';

interface PriceSummaryProps {
  items: Array<{ name: string; price: number; duration: string }>;
  total: number;
  totalDuration: string;
}

export const PriceSummary: React.FC<PriceSummaryProps> = ({
  items,
  total,
  totalDuration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entry = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14 },
  });

  const formattedTotal = '$ ' + total.toLocaleString('es-CO');

  return (
    <div
      style={{
        position: 'absolute',
        top: '24px',
        right: '24px',
        zIndex: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(10px)',
        borderRadius: THEME.borderRadius.md,
        padding: '16px 20px',
        boxShadow: '0 16px 36px -8px rgba(43, 43, 43, 0.2), 0 0 0 1px rgba(43, 43, 43, 0.08)',
        minWidth: '260px',
        transform: `scale(${entry}) translateY(${interpolate(entry, [0, 1], [-20, 0])}px)`,
        opacity: interpolate(entry, [0, 1], [0, 1]),
      }}
    >
      <div
        style={{
          fontSize: '11px',
          fontWeight: 700,
          color: THEME.colors.sageDark,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: '8px',
        }}
      >
        Resumen de selección
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
        {items.map((item, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '13px',
              color: THEME.colors.ink,
            }}
          >
            <span>{item.name}</span>
            <span style={{ fontWeight: 600 }}>$ {item.price.toLocaleString('es-CO')}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          borderTop: `1px dashed ${THEME.colors.border}`,
          paddingTop: '10px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
        }}
      >
        <div>
          <span style={{ fontSize: '12px', color: THEME.colors.inkMuted, display: 'block' }}>
            Total · {totalDuration}
          </span>
          <strong style={{ fontSize: '18px', color: THEME.colors.sageDark, fontFamily: THEME.fonts.heading }}>
            {formattedTotal}
          </strong>
        </div>
        <span
          style={{
            backgroundColor: THEME.colors.sageLight,
            color: THEME.colors.sageDark,
            padding: '2px 8px',
            borderRadius: '6px',
            fontSize: '11px',
            fontWeight: 700,
          }}
        >
          COP
        </span>
      </div>
    </div>
  );
};
