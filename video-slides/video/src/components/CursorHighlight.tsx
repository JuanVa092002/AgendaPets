import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from '../styles/theme';

interface CursorHighlightProps {
  x: number;
  y: number;
  clickFrame?: number;
  label?: string;
}

export const CursorHighlight: React.FC<CursorHighlightProps> = ({
  x,
  y,
  clickFrame = 25,
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const progress = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  const isClicked = frame >= clickFrame;
  const clickAnimation = isClicked ? Math.sin((frame - clickFrame) / 3) : 0;
  const scale = isClicked ? 1 + clickAnimation * 0.15 : progress;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        zIndex: 20,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
      }}
    >
      {/* Click ripple circle */}
      {isClicked && frame < clickFrame + 25 && (
        <div
          style={{
            position: 'absolute',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            border: `3px solid ${THEME.colors.sage}`,
            opacity: interpolate(frame, [clickFrame, clickFrame + 25], [1, 0]),
            transform: `scale(${interpolate(frame, [clickFrame, clickFrame + 25], [0.8, 1.8])})`,
          }}
        />
      )}

      {/* SVG Mouse Pointer */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        style={{
          filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.35))',
        }}
      >
        <path
          d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.91c.45 0 .67-.54.35-.85L5.5 3.21z"
          fill={THEME.colors.sage}
          stroke={THEME.colors.white}
          strokeWidth="1.8"
        />
      </svg>

      {label && (
        <div
          style={{
            backgroundColor: THEME.colors.ink,
            color: THEME.colors.white,
            fontSize: '12px',
            fontWeight: 600,
            padding: '3px 10px',
            borderRadius: '12px',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
