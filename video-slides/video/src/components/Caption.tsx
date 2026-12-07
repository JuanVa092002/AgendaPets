import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { DS } from '../design-system';
import { AspectRatioMode } from '../types';

/**
 * Texto visual de producto (frase corta). Fuente: timings.ts captionText.
 * density compact reduce altura para no competir con el sujeto (E1).
 */
interface CaptionProps {
  text: string;
  tag?: string;
  aspectRatio: AspectRatioMode;
  density?: 'default' | 'compact';
}

export const Caption: React.FC<CaptionProps> = ({
  text,
  tag,
  aspectRatio,
  density = 'default',
}) => {
  const frame = useCurrentFrame();
  const isVertical = aspectRatio === '9:16';
  const compact = density === 'compact';

  const appear = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isVertical ? 22 : 18,
        left: '50%',
        transform: `translateX(-50%) translateY(${interpolate(appear, [0, 1], [10, 0])}px)`,
        opacity: appear,
        zIndex: 20,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        maxWidth: compact ? (isVertical ? '92%' : '70%') : isVertical ? '90%' : '76%',
        textAlign: 'center',
        pointerEvents: 'none',
      }}
    >
      {tag ? (
        <span
          style={{
            color: DS.color.brandDark,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontFamily: DS.font.ui,
          }}
        >
          {tag}
        </span>
      ) : null}
      <div
        style={{
          backgroundColor: 'rgba(42, 42, 40, 0.86)',
          color: DS.color.surfaceRaised,
          padding: compact
            ? isVertical
              ? '8px 14px'
              : '8px 18px'
            : isVertical
              ? '10px 16px'
              : '10px 22px',
          borderRadius: DS.radius.md,
        }}
      >
        <span
          style={{
            fontFamily: DS.font.ui,
            fontSize: compact
              ? isVertical
                ? 14
                : 15
              : isVertical
                ? 16
                : 17,
            fontWeight: 600,
            lineHeight: 1.35,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
