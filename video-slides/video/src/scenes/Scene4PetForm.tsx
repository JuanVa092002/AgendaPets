import React from 'react';
import { AspectRatioMode } from '../types';
import { BrowserMockup } from '../components/BrowserMockup';
import { ProductScreen } from '../components/ProductScreen';
import { Caption } from '../components/Caption';
import { CursorHighlight } from '../components/CursorHighlight';

interface SceneProps {
  aspectRatio: AspectRatioMode;
}

export const Scene4PetForm: React.FC<SceneProps> = ({ aspectRatio }) => {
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
      <BrowserMockup aspectRatio={aspectRatio} path="reservar.html?paso=2">
        <ProductScreen
          src="screenshots/paso2_mascota.png"
          alt="Registro de datos de la mascota"
          zoom={true}
          initialScale={1.0}
          targetScale={1.05}
          panY={-15}
        />

        {/* Cursor pointing to care notes */}
        <CursorHighlight
          x={50}
          y={65}
          clickFrame={35}
          label="Nota: Le asusta el secador"
        />
      </BrowserMockup>

      <Caption
        tag="Cuidado personalizado"
        text="Cada mascota tiene sus propias necesidades."
        aspectRatio={aspectRatio}
      />
    </div>
  );
};
