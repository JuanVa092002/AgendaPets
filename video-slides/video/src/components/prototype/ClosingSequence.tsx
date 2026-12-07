import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { DS } from '../../design-system';
import { useLayout } from '../../layout';
import { AspectRatioMode } from '../../types';
import { mix, progress } from './film';
import { BookingShell, SurfaceStage } from './ProductSurface';

/**
 * E11 — Firma visual.
 * La interfaz se reduce debajo del logo. El centro óptico vuelve a E1.
 */
export const ClosingSequence: React.FC<{ aspectRatio: AspectRatioMode }> = ({
  aspectRatio,
}) => {
  const frame = useCurrentFrame();
  const { isVertical } = useLayout(aspectRatio);

  const reduce = progress(frame, 18, 88);
  const settle = progress(frame, 88, 130);

  const surfaceScale = mix(reduce, 1, isVertical ? 0.78 : 0.7);
  const surfaceOpacity = mix(reduce, 1, mix(settle, 0.35, 0.22));

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: isVertical ? 28 : 22,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 2,
        }}
      >
        <Img
          src={staticFile('assets/logo.png')}
          alt="AgendaPets"
          style={{
            height: isVertical ? 72 : 64,
            width: 'auto',
          }}
        />
        <div
          style={{
            fontFamily: DS.font.display,
            fontWeight: 700,
            fontSize: isVertical ? 22 : 24,
            color: DS.color.ink,
            letterSpacing: '-0.02em',
          }}
        >
          AgendaPets
        </div>
      </div>

      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          opacity: surfaceOpacity,
          transform: `scale(${surfaceScale})`,
          transformOrigin: 'center top',
        }}
      >
        <SurfaceStage
          aspectRatio={aspectRatio}
          width={isVertical ? '100%' : '78%'}
        >
          <BookingShell
            aspectRatio={aspectRatio}
            bathSelected
            cutSelected
            continueReady
            confirmState
          />
        </SurfaceStage>
      </div>
    </div>
  );
};
