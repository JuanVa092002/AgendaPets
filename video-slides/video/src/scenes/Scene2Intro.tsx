import React from 'react';
import { AspectRatioMode } from '../types';
import { BrowserMockup } from '../components/BrowserMockup';
import { ProductScreen } from '../components/ProductScreen';
import { Caption } from '../components/Caption';
import { CursorHighlight } from '../components/CursorHighlight';

interface SceneProps {
  aspectRatio: AspectRatioMode;
}

export const Scene2Intro: React.FC<SceneProps> = ({ aspectRatio }) => {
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
      <BrowserMockup aspectRatio={aspectRatio} path="">
        <ProductScreen
          src="screenshots/landing_page.png"
          alt="Landing page de AgendaPets"
          zoom={true}
          initialScale={1.0}
          targetScale={1.05}
        />
        {/* Animated cursor pointing to "Reservar ahora" button */}
        <CursorHighlight x={25} y={48} clickFrame={40} label="Reservar ahora" />
      </BrowserMockup>

      <Caption
        tag="Solución directa"
        text="Reserva el cuidado de tu mascota sin llamadas interminables."
        aspectRatio={aspectRatio}
      />
    </div>
  );
};
