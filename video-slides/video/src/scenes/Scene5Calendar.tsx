import React from 'react';
import { AspectRatioMode } from '../types';
import { BrowserMockup } from '../components/BrowserMockup';
import { ProductScreen } from '../components/ProductScreen';
import { Caption } from '../components/Caption';
import { CursorHighlight } from '../components/CursorHighlight';

interface SceneProps {
  aspectRatio: AspectRatioMode;
}

export const Scene5Calendar: React.FC<SceneProps> = ({ aspectRatio }) => {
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
      <BrowserMockup aspectRatio={aspectRatio} path="reservar.html?paso=3">
        <ProductScreen
          src="screenshots/paso3_fecha_hora.png"
          alt="Calendario y horarios disponibles"
          zoom={true}
          initialScale={1.0}
          targetScale={1.06}
          panY={-30}
        />

        {/* Cursor selecting available hour slot 10:00 AM */}
        <CursorHighlight
          x={38}
          y={58}
          clickFrame={40}
          label="10:00 AM Libre"
        />
      </BrowserMockup>

      <Caption
        tag="Disponibilidad real"
        text="Elige cuándo. Sin cruces de horario."
        aspectRatio={aspectRatio}
      />
    </div>
  );
};
