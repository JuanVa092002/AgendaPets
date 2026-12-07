import React from 'react';
import { AspectRatioMode } from '../types';
import { BrowserMockup } from '../components/BrowserMockup';
import { ProductScreen } from '../components/ProductScreen';
import { Caption } from '../components/Caption';
import { CursorHighlight } from '../components/CursorHighlight';

interface SceneProps {
  aspectRatio: AspectRatioMode;
}

export const Scene7Appointments: React.FC<SceneProps> = ({ aspectRatio }) => {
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
      <BrowserMockup aspectRatio={aspectRatio} path="citas-usuario.html">
        <ProductScreen
          src="screenshots/mis_citas_usuario.png"
          alt="Panel Mis citas en AgendaPets"
          zoom={true}
          initialScale={1.0}
          targetScale={1.06}
          panY={-15}
        />

        {/* Cursor on "Reprogramar" and "Cancelar" */}
        <CursorHighlight
          x={72}
          y={42}
          clickFrame={35}
          label="Reprogramar o Cancelar"
        />
      </BrowserMockup>

      <Caption
        tag="Autonomía total"
        text="Tu cita, bajo tu control."
        aspectRatio={aspectRatio}
      />
    </div>
  );
};
