import React from 'react';
import { AspectRatioMode } from '../types';
import { BrowserMockup } from '../components/BrowserMockup';
import { ProductScreen } from '../components/ProductScreen';
import { Caption } from '../components/Caption';
import { CursorHighlight } from '../components/CursorHighlight';

interface SceneProps {
  aspectRatio: AspectRatioMode;
}

export const Scene6Confirm: React.FC<SceneProps> = ({ aspectRatio }) => {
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
      <BrowserMockup aspectRatio={aspectRatio} path="reservar.html">
        <ProductScreen
          src="screenshots/cita_confirmada_modal.png"
          alt="Cita confirmada en AgendaPets"
          zoom={true}
          initialScale={1.0}
          targetScale={1.05}
        />

        {/* Cursor on confirmation dialog button */}
        <CursorHighlight
          x={50}
          y={62}
          clickFrame={25}
          label="✓ Confirmada"
        />
      </BrowserMockup>

      <Caption
        tag="Cita asegurada"
        text="Cita registrada."
        aspectRatio={aspectRatio}
      />
    </div>
  );
};
