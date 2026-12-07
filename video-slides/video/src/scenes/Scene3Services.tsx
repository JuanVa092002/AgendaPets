import React from 'react';
import { AspectRatioMode } from '../types';
import { BrowserMockup } from '../components/BrowserMockup';
import { ProductScreen } from '../components/ProductScreen';
import { Caption } from '../components/Caption';
import { CursorHighlight } from '../components/CursorHighlight';
import { PriceSummary } from '../components/PriceSummary';

interface SceneProps {
  aspectRatio: AspectRatioMode;
}

export const Scene3Services: React.FC<SceneProps> = ({ aspectRatio }) => {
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
          src="screenshots/paso1_servicios.png"
          alt="Selección de servicios en AgendaPets"
          zoom={true}
          initialScale={1.0}
          targetScale={1.06}
          panY={-20}
        />

        {/* Cursor selecting Baño Básico */}
        <CursorHighlight x={40} y={38} clickFrame={30} label="✓ Baño Básico" />

        {/* Dynamic price badge overlay */}
        <PriceSummary
          items={[
            { name: 'Baño Básico', price: 65000, duration: '45 min' },
            { name: 'Corte de Pelo', price: 45000, duration: '60 min' },
          ]}
          total={110000}
          totalDuration="1 h 45 min"
        />
      </BrowserMockup>

      <Caption
        tag="Precios claros"
        text="Servicios claros. Precio visible."
        aspectRatio={aspectRatio}
      />
    </div>
  );
};
