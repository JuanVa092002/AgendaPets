import React from 'react';
import { DS } from '../design-system';
import { useLayout } from '../layout';
import { AspectRatioMode } from '../types';

interface BrandFrameProps {
  children: React.ReactNode;
  aspectRatio: AspectRatioMode;
}

export const BrandFrame: React.FC<BrandFrameProps> = ({
  children,
  aspectRatio,
}) => {
  const { isVertical, contentPadBottom, contentPadX, contentPadTop } =
    useLayout(aspectRatio);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: DS.color.bg,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: DS.font.ui,
        color: DS.color.ink,
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&family=Montserrat:wght@500;600;700&display=swap');`}</style>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(1200px 700px at 12% -10%, rgba(231,238,220,0.9), transparent 55%), radial-gradient(900px 640px at 100% 110%, rgba(235,228,214,0.85), transparent 50%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          backgroundColor: DS.color.brand,
          opacity: 0.55,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          height: '100%',
          padding: isVertical
            ? `${contentPadTop}px ${contentPadX}px ${contentPadBottom}px`
            : `${contentPadTop}px ${contentPadX}px ${contentPadBottom}px`,
          boxSizing: 'border-box',
        }}
      >
        {children}
      </div>
    </div>
  );
};
