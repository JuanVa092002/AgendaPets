import React from 'react';
import { useCurrentFrame } from 'remotion';
import { AspectRatioMode } from '../../types';
import { mix, progress } from './film';
import { AdminShell, SurfaceStage } from './ProductSurface';

/**
 * E8 — Control operativo.
 * Beat 1 catálogo · Beat 2 edición · Beat 3 guardado.
 * Precio y duración no cambian: el estado sí.
 */
export const AdminSequence: React.FC<{ aspectRatio: AspectRatioMode }> = ({
  aspectRatio,
}) => {
  const frame = useCurrentFrame();

  const catalogIn = progress(frame, 0, 22);
  const focused = frame >= 88;
  const editing = frame >= 88 && frame < 168;
  const saved = frame >= 168;
  const editorOpacity = mix(progress(frame, 88, 112), 0, 1);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: mix(catalogIn, 0, 1),
        transform: `translateY(${mix(catalogIn, 16, 0)}px)`,
      }}
    >
      <SurfaceStage aspectRatio={aspectRatio} width="100%">
        <AdminShell
          aspectRatio={aspectRatio}
          focused={focused}
          editing={editing}
          saved={saved}
          editorOpacity={editorOpacity}
        />
      </SurfaceStage>
    </div>
  );
};
