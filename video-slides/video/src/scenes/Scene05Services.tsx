import React from 'react';
import { Caption } from '../components/Caption';
import { BookingApp } from '../components/premium/BookingApp';
import { SCENES } from '../timings';
import { AspectRatioMode } from '../types';

interface SceneProps {
  aspectRatio: AspectRatioMode;
  showCaptions?: boolean;
}

export const Scene05Services: React.FC<SceneProps> = ({
  aspectRatio,
  showCaptions = true,
}) => {
  const scene = SCENES.find((s) => s.id === '05-services')!;
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <BookingApp aspectRatio={aspectRatio} phase="services" />
      {showCaptions && (
        <Caption tag="Catálogo" text={scene.captionText} aspectRatio={aspectRatio} />
      )}
    </div>
  );
};
