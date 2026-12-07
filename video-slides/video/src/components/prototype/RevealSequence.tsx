import React from 'react';
import { useCurrentFrame } from 'remotion';
import { AspectRatioMode } from '../../types';
import { mix, progress } from './film';
import { BookingShell, SurfaceStage } from './ProductSurface';

/**
 * E4 — Reveal de producto.
 * El mismo flujo de E1 se vuelve operable: selección y progresión.
 */
export const RevealSequence: React.FC<{ aspectRatio: AspectRatioMode }> = ({
  aspectRatio,
}) => {
  const frame = useCurrentFrame();

  const structure = progress(frame, 0, 16);
  const bathOn = frame >= 38;
  const cutOn = frame >= 78;
  const continueReady = cutOn;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: mix(structure, 0.96, 1),
      }}
    >
      <SurfaceStage aspectRatio={aspectRatio} width="100%">
        <BookingShell
          aspectRatio={aspectRatio}
          bathSelected={bathOn}
          cutSelected={cutOn}
          continueReady={continueReady}
        />
      </SurfaceStage>
    </div>
  );
};
