import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { DS } from '../../design-system';
import { useLayout } from '../../layout';
import { AspectRatioMode } from '../../types';
import { mix, progress } from './film';
import { BookingShell, SurfaceStage } from './ProductSurface';

/**
 * E1 — Fricción humana y entrada de la marca.
 * Una necesidad entra. La marca acompaña. La interfaz se convierte en sujeto.
 */
export const OpeningSequence: React.FC<{ aspectRatio: AspectRatioMode }> = ({
  aspectRatio,
}) => {
  const frame = useCurrentFrame();
  const { isVertical } = useLayout(aspectRatio);

  const needIn = progress(frame, 8, 28);
  const brandIn = progress(frame, 18, 42);
  const surfaceIn = progress(frame, 58, 98);
  const brandRecede = progress(frame, 62, 108);
  const needDock = progress(frame, 70, 102);
  const row2 = progress(frame, 96, 122);

  const brandScale = mix(brandRecede, 1, 0.9);
  const brandOpacity = mix(brandRecede, mix(brandIn, 0, 1), 0.92);
  const needOpacity = mix(needDock, mix(needIn, 0, 1), 0);
  const needHeight = mix(needDock, 88, 0);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: isVertical ? 'flex-start' : 'center',
        paddingTop: isVertical ? 28 : 0,
        gap: isVertical ? 18 : 14,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          opacity: brandOpacity,
          transform: `scale(${brandScale})`,
          transformOrigin: 'center center',
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile('assets/logo.png')}
          alt="AgendaPets"
          style={{
            height: isVertical ? 64 : 56,
            width: 'auto',
          }}
        />
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: DS.color.brandDark,
            fontFamily: DS.font.ui,
          }}
        >
          Reservas para peluquerías
        </div>
      </div>

      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          maxHeight: needHeight,
          opacity: needOpacity,
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: isVertical ? '78%' : 400,
            maxWidth: 420,
            padding: '14px 16px',
            borderRadius: DS.radius.md,
            backgroundColor: DS.color.surfaceRaised,
            border: DS.border.hairline,
            boxShadow: DS.shadow.rest,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: DS.color.inkMuted,
              fontFamily: DS.font.ui,
              marginBottom: 4,
            }}
          >
            Solicitud
          </div>
          <div
            style={{
              fontFamily: DS.font.ui,
              fontSize: isVertical ? 15 : 16,
              fontWeight: 500,
              color: DS.color.ink,
            }}
          >
            ¿Tienen un cupo esta tarde?
          </div>
        </div>
      </div>

      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          opacity: mix(surfaceIn, 0, 1),
          transform: `translateY(${mix(surfaceIn, 24, 0)}px)`,
        }}
      >
        <SurfaceStage aspectRatio={aspectRatio} width="100%">
          <BookingShell
            aspectRatio={aspectRatio}
            bathSelected={false}
            cutSelected={false}
            continueReady={false}
            rowOpacity={[mix(surfaceIn, 0, 1), mix(row2, 0, 1)]}
          />
        </SurfaceStage>
      </div>
    </div>
  );
};
